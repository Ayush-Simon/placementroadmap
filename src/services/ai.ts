import { GoogleGenAI } from "@google/genai";
import { RoadmapResponseSchema, type RoadmapStep } from "@/types/roadmap";
import { unstable_cache } from "next/cache";

// 1. Initialize using the new SDK
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  initialDelay: number = 2000
): Promise<T> {
  let lastError: any;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;
      const status = error.status || (error.response && error.response.status);
      
      // If it's a quota exceeded error (429), don't retry as it's likely a daily limit
      if (status === 429) {
        console.warn("Gemini API Quota Exceeded - skipping retries.");
        throw error;
      }

      if (status === 503) {
        const delay = initialDelay * Math.pow(2, i);
        console.warn(`Gemini API ${status} - Retrying in ${delay}ms (Attempt ${i + 1}/${maxRetries})...`);
        await new Promise(resolve => setTimeout(resolve, delay));
        continue;
      }
      
      throw error;
    }
  }
  throw lastError;
}

export async function generateRoadmapContent(params: {
  careerRole: string;
  skillLevel: string;
  targetCompany: string;
  studyHours: number;
  timeline: string;
  prepFocus: string;
  resourcePreference?: string;
}): Promise<RoadmapStep[]> {
  
  const prompt = `
    Generate a highly detailed and up-to-date placement preparation roadmap for a student targeting a career as a ${params.careerRole}.
    
    Student Profile:
    - Career Goal: ${params.careerRole}
    - Current Skill Level: ${params.skillLevel}
    - Target Company: ${params.targetCompany || "General Industry Leaders"}
    - Available Study Hours per Week: ${params.studyHours}
    - Timeline/Duration: ${params.timeline}
    - Preparation Focus: ${params.prepFocus}
    - Resource Preference: ${params.resourcePreference || "Mixed (Free + Paid)"}

    The roadmap should include the latest industry trends, technologies, and skills required for a ${params.careerRole} in 2026.
    Adjust the intensity and depth of the roadmap based on the Timeline (${params.timeline}) and Preparation Focus (${params.prepFocus}).
    
    Resource Guidance:
    - If Resource Preference is "Free Only", provide ONLY free resources (Docs, YouTube, Blogs, Free Courses).
    - If Resource Preference is "Paid Only", prioritize high-quality paid resources (Bootcamps, Specialized Platforms, Paid Certifications).
    - If Resource Preference is "Mixed", provide a healthy balance of both.
    
    Structure the roadmap as a sequence of steps. Each step MUST have:
    - title: A concise name for the step.
    - description: A detailed explanation of what to learn and specific resources/topics to cover.
    - order: The sequential number of the step (starting from 1).
    - techStack: An array of strings representing the specific technologies, libraries, or tools to focus on in this step (e.g., ["React", "Next.js", "Tailwind CSS"]).
    - resources: An array of objects, each containing:
        - title: Name of the resource (e.g., "Official React Documentation", "Complete Web Dev Bootcamp").
        - url: A valid URL to the resource.
        - type: Either "free" or "paid".

    Format the output as a valid JSON array of objects.
    Example:
    [
      {
        "title": "Data Structures Basics",
        "description": "Learn Arrays, Linked Lists, and Stacks. Practice on LeetCode.",
        "order": 1,
        "techStack": ["Java", "C++", "Python"],
        "resources": [
          {
            "title": "GeeksforGeeks DS Guide",
            "url": "https://www.geeksforgeeks.org/data-structures/",
            "type": "free"
          },
          {
            "title": "LeetCode Premium",
            "url": "https://leetcode.com/explore/",
            "type": "paid"
          }
        ]
      }
    ]

    Return ONLY the raw JSON array. Do not include markdown formatting or extra text.
  `;

  try {
    // 2. Use the modern 2.5-flash model and new SDK object structure
    const response = await withRetry(() => 
      ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      })
    );
    
    // 3. Extract text directly from the property
    const text = response.text || "";
    
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    const jsonStr = jsonMatch ? jsonMatch[0] : text;
    
    const rawData = JSON.parse(jsonStr);
    
    const validatedData = RoadmapResponseSchema.safeParse(rawData);
    
    if (!validatedData.success) {
      console.error("AI Response Validation Failed:", validatedData.error.format());
      throw new Error("AI generated an invalid roadmap structure");
    }

    return validatedData.data;
  } catch (error) {
    console.error("Failed to generate or parse roadmap content:", error);
    if (error instanceof SyntaxError) {
      throw new Error("AI response was not valid JSON");
    }
    throw error;
  }
}

async function getTrendingCompaniesInternal(role: string): Promise<string[]> {
  const prompt = `
    Give me a list of 15-20 trending companies and newest startups that are actively hiring for the role of "${role}" in 2026.
    Include a mix of Big Tech (MAANG/FAANG), high-growth unicorns, and promising new startups.
    Return ONLY a JSON array of strings (company names).
    Example: ["Google", "Stripe", "OpenAI", "Anthropic"]
  `;

  try {
    const response = await withRetry(() => 
      ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt
      })
    );
    
    const text = response.text || "";
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    const jsonStr = jsonMatch ? jsonMatch[0] : text;
    
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Failed to fetch trending companies:", error);
    // Return a broad fallback list
    return ["Google", "Microsoft", "Amazon", "Meta", "Apple", "Netflix", "Stripe", "Airbnb", "Uber", "Lyft", "OpenAI", "Anthropic", "SpaceX", "Palantir", "Databricks"];
  }
}

export const getTrendingCompanies = unstable_cache(
  async (role: string) => getTrendingCompaniesInternal(role),
  ["trending-companies"],
  {
    revalidate: 86400, // Cache for 24 hours
    tags: ["trending-companies"],
  }
);