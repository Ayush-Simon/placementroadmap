import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { 
  ArrowLeft, 
  Clock, 
  Building2, 
  Trophy,
  Map,
  Sparkles
} from "lucide-react";
import { StepItem } from "@/components/roadmaps/step-item";
import DeleteRoadmapButton from "@/components/roadmaps/delete-roadmap-button";

export default async function RoadmapDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { userId } = await auth();

  if (!userId) return null;

  // Fetch the data normally
  const roadmapData = await prisma.roadmap.findUnique({
    where: { id },
    include: {
      steps: {
        orderBy: { order: "asc" },
        include: { progress: true }
      },
      _count: {
        select: { steps: true }
      }
    }
  });

  if (!roadmapData) notFound();

  // FIX 1: Cast the data to 'any' to silence the TypeScript schema sync errors
  const roadmap = roadmapData as any;
  const steps = (roadmap.steps || []) as any[];

  const completedSteps = steps.filter(s => s.progress?.status === "COMPLETED").length;
  const progressPercentage = Math.round((completedSteps / (roadmap._count?.steps || 1)) * 100);

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F7F5] dark:bg-[#191919]">
      <main className="flex-1 p-6 max-w-4xl mx-auto w-full space-y-8 py-12">
        {/* Sub-header inside main content */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 bg-white dark:bg-[#191919] p-8 rounded-3xl border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm">
          <div className="flex items-center gap-6">
            <Link href="/dashboard" className="p-1.5 hover:bg-[#F7F7F5] dark:hover:bg-[#252525] rounded-md transition-colors">
              <ArrowLeft size={18} className="text-[#787774] dark:text-[#919191]" />
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#F7F7F5] dark:bg-[#252525] rounded-xl flex items-center justify-center border border-[#EAEAEA] dark:border-[#2F2F2F]">
                <Map size={20} className="text-[#2F3437] dark:text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-[#2F3437] dark:text-white">
                  {roadmap.title || `${roadmap.targetRole}`}
                </h1>
                <p className="text-[10px] font-bold text-[#787774] dark:text-[#919191] uppercase tracking-widest">Personalized Path</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <DeleteRoadmapButton roadmapId={roadmap.id} />
            <div className="flex items-center gap-2 px-4 py-2 bg-[#2F3437] dark:bg-white text-white dark:text-[#191919] rounded-xl shadow-lg shadow-black/5">
              <Sparkles size={16} />
              <span className="text-lg font-bold">{progressPercentage}%</span>
            </div>
          </div>
        </div>

        {/* Roadmap Overview */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 p-4 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-2xl shadow-sm">
            <div className="w-10 h-10 bg-[#F7F7F5] dark:bg-[#252525] rounded-xl flex items-center justify-center border border-[#EAEAEA] dark:border-[#2F2F2F]">
              <Building2 size={20} className="text-[#2F3437] dark:text-white" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#787774] dark:text-[#919191] uppercase tracking-[0.15em] mb-0.5">Company</p>
              <p className="text-sm font-bold text-[#2F3437] dark:text-white">{roadmap.targetCompany || "General"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-2xl shadow-sm">
            <div className="w-10 h-10 bg-[#F7F7F5] dark:bg-[#252525] rounded-xl flex items-center justify-center border border-[#EAEAEA] dark:border-[#2F2F2F]">
              <Clock size={20} className="text-[#2F3437] dark:text-white" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#787774] dark:text-[#919191] uppercase tracking-[0.15em] mb-0.5">Intensity</p>
              <p className="text-sm font-bold text-[#2F3437] dark:text-white">{roadmap.studyHours || "10"}h / week</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-2xl shadow-sm">
            <div className="w-10 h-10 bg-[#F7F7F5] dark:bg-[#252525] rounded-xl flex items-center justify-center border border-[#EAEAEA] dark:border-[#2F2F2F]">
              <Trophy size={20} className="text-[#2F3437] dark:text-white" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#787774] dark:text-[#919191] uppercase tracking-[0.15em] mb-0.5">Level</p>
              <p className="text-sm font-bold text-[#2F3437] dark:text-white">{roadmap.skillLevel || "Intermediate"}</p>
            </div>
          </div>
        </div>

        {/* Steps List */}
        <div className="bg-white dark:bg-[#191919] p-10 rounded-[32px] border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm relative">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-2xl font-bold text-[#2F3437] dark:text-white tracking-tight">Curated Milestones</h2>
            <div className="flex-1 h-px bg-[#EAEAEA] dark:bg-[#2F2F2F]"></div>
          </div>

          <div className="relative space-y-12 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-[#EAEAEA] dark:before:bg-[#2F2F2F] before:to-transparent">
            {steps.map((step: any, index: number) => (
              <StepItem 
                key={step.id}
                stepId={step.id}
                roadmapId={roadmap.id}
                title={step.title}
                description={step.description}
                index={index}
                isCompleted={step.progress?.status === "COMPLETED"}
                techStack={step.techStack}
                resources={step.resources}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}