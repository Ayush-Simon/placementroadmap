import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { generateRoadmapContent } from "@/services/ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { userId: clerkId } = await auth();
  const user = await currentUser();

  if (!clerkId || !user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { targetRole, dreamCompany } = body;

    if (!targetRole) {
      return NextResponse.json({ error: "Target role is required" }, { status: 400 });
    }

    // Handle both naming conventions (landing page vs internal)
    const skillLevel = body.skillLevel || body.currentLevel || "Intermediate";
    const studyHours = parseInt(body.studyHours) || 10;
    const timeline = body.timeline || body.timeframe || "3-6 Months";
    const prepFocus = body.prepFocus || body.focusArea || "Balanced";
    const resourcePreference = body.resourcePreference || "Mixed (Free + Paid)";

    // Ensure user exists in our DB
    let dbUser = await prisma.user.findUnique({
      where: { id: clerkId },
    });

    if (!dbUser) {
      dbUser = await prisma.user.create({
        data: {
          id: clerkId,
          email: user.emailAddresses[0].emailAddress,
          name: `${user.firstName} ${user.lastName}`,
        },
      });
    }

    // Generate content using AI
    const steps = await generateRoadmapContent({
      careerRole: targetRole,
      skillLevel,
      targetCompany: dreamCompany,
      studyHours,
      timeline,
      prepFocus,
      resourcePreference,
    });

    // Save roadmap and steps in a single nested create operation
    const roadmap = await prisma.roadmap.create({
      data: {
        userId: clerkId,
        targetRole: targetRole,
        targetCompany: dreamCompany,
        skillLevel,
        timeline,
        prepFocus,
        studyHours,
        progress: 0,
        steps: {
          create: steps.map((step) => ({
            title: step.title,
            description: step.description,
            order: step.order,
            techStack: step.techStack,
            resources: step.resources,
            progress: {
              create: {
                status: "PENDING",
              },
            },
          })),
        },
      },
    });

    return NextResponse.json(roadmap);
  } catch (error: any) {
    console.error("Roadmap generation failed:", error);
    
    // Provide more specific error messages if possible
    const errorMessage = error.status === 503 
      ? "AI service is currently overloaded. Please try again in a few minutes."
      : error.message || "Failed to generate roadmap";

    return NextResponse.json(
      { error: errorMessage }, 
      { status: error.status || 500 }
    );
  }
}
