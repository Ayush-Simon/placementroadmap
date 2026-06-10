"use server";

import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { generateRoadmapContent } from "@/services/ai";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { type RoadmapStep } from "@/types/roadmap";

export async function createRoadmap(formData: FormData) {
  const { userId: clerkId } = await auth();
  const user = await currentUser();

  if (!clerkId || !user) {
    throw new Error("Unauthorized");
  }

  const careerRole = formData.get("careerRole") as string;
  const skillLevel = formData.get("skillLevel") as string;
  const targetCompany = formData.get("targetCompany") as string;
  const timeline = formData.get("timeline") as string;
  const prepFocus = formData.get("prepFocus") as string;
  const studyHoursString = formData.get("studyHours") as string;
  const studyHours = parseInt(studyHoursString);

  if (!careerRole) {
    throw new Error("Career role is required");
  }

  if (isNaN(studyHours)) {
    throw new Error("Invalid study hours");
  }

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
  let steps: RoadmapStep[];
  try {
    steps = await generateRoadmapContent({
      careerRole,
      skillLevel,
      targetCompany,
      studyHours,
      timeline,
      prepFocus,
    });
  } catch (error) {
    console.error("Roadmap generation failed:", error);
    throw new Error("Failed to generate your roadmap. Please try again.");
  }

  // Save roadmap and steps in a single nested create operation
  const roadmap = await prisma.roadmap.create({
    data: {
      userId: clerkId,
      targetRole: careerRole,
      targetCompany,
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

  revalidatePath("/dashboard");
  redirect(`/dashboard/roadmap/${roadmap.id}`);
}

export async function toggleStepProgress(stepId: string, roadmapId: string) {
  const { userId: clerkId } = await auth();

  if (!clerkId) {
    throw new Error("Unauthorized");
  }

  const existingProgress = await prisma.progress.findUnique({
    where: { stepId },
  });

  if (existingProgress) {
    const newStatus = existingProgress.status === "COMPLETED" ? "PENDING" : "COMPLETED";
    await prisma.progress.update({
      where: { stepId },
      data: {
        status: newStatus,
        completedAt: newStatus === "COMPLETED" ? new Date() : null,
      },
    });
  } else {
    await prisma.progress.create({
      data: {
        stepId,
        status: "COMPLETED",
        completedAt: new Date(),
      },
    });
  }

  // Update overall roadmap progress
  const allSteps = await prisma.roadmapStep.findMany({
    where: { roadmapId },
    include: { progress: true },
  });

  const completedSteps = allSteps.filter((s) => s.progress?.status === "COMPLETED").length;
  const totalSteps = allSteps.length;
  const newOverallProgress = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;

  await prisma.roadmap.update({
    where: { id: roadmapId },
    data: { progress: newOverallProgress },
  });

  revalidatePath(`/dashboard/roadmap/${roadmapId}`);
  revalidatePath("/dashboard");
}

export async function deleteRoadmap(roadmapId: string) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  // Ensure the roadmap belongs to the user
  const roadmap = await prisma.roadmap.findUnique({
    where: { id: roadmapId },
  });

  if (!roadmap || roadmap.userId !== userId) {
    throw new Error("Roadmap not found or unauthorized");
  }

  await prisma.roadmap.delete({
    where: { id: roadmapId },
  });

  revalidatePath("/dashboard");
}
