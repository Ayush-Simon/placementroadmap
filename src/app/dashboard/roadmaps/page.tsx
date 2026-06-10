import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { 
  ArrowLeft,
  Clock, 
  ChevronRight,
  PlusCircle,
  Map
} from "lucide-react";
import NewRoadmapButton from "@/components/dashboard/new-roadmap-button";

export default async function RoadmapsPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      roadmaps: {
        orderBy: { createdAt: 'desc' },
        include: {
          steps: {
            include: {
              progress: true
            }
          },
          _count: {
            select: { steps: true }
          }
        }
      }
    }
  });

  const Header = () => (
    <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/80 dark:bg-[#191919]/80 backdrop-blur-md border-b border-[#EAEAEA] dark:border-[#2F2F2F]">
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="p-1.5 hover:bg-[#F7F7F5] dark:hover:bg-[#252525] rounded-md transition-colors">
          <ArrowLeft size={18} className="text-[#787774] dark:text-[#919191]" />
        </Link>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-[#2F3437] dark:bg-white rounded flex items-center justify-center">
            <Map size={14} className="text-white dark:text-[#191919]" />
          </div>
          <h1 className="text-sm font-bold text-[#2F3437] dark:text-white">Your Roadmaps</h1>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <NewRoadmapButton />
        <UserButton 
          appearance={{
            elements: {
              userButtonAvatarBox: "w-8 h-8 rounded-md"
            }
          }}
        />
      </div>
    </header>
  );

  if (!user) {
    return (
      <div className="flex flex-col min-h-screen bg-white dark:bg-[#191919]">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-white dark:bg-[#191919] p-12 rounded-[32px] border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm max-w-md">
            <div className="w-16 h-16 bg-[#F7F7F5] dark:bg-[#252525] rounded-2xl flex items-center justify-center mx-auto mb-6">
              <PlusCircle className="w-8 h-8 text-[#787774] dark:text-[#919191]" />
            </div>
            <h2 className="text-2xl font-bold text-[#2F3437] dark:text-white mb-2">No Roadmaps Found</h2>
            <p className="text-[#787774] dark:text-[#919191] mb-8">You haven't generated any roadmaps yet. Let's create your first one!</p>
            <NewRoadmapButton />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F7F5] dark:bg-[#191919]">
      <Header />

      <main className="flex-1 p-6 max-w-5xl mx-auto w-full space-y-8 py-12">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-[#2F3437] dark:text-white tracking-tight">Your Career Library</h2>
          <p className="text-[#787774] dark:text-[#919191]">Track all your generated paths and progress in one place.</p>
        </div>

        <div className="grid gap-4">
          {user.roadmaps.map((roadmap) => {
            const completedSteps = roadmap.steps.filter(s => s.progress?.status === "COMPLETED").length;
            const totalSteps = roadmap._count?.steps || 0;
            const progress = totalSteps > 0 
              ? Math.round((completedSteps / totalSteps) * 100) 
              : 0;

            return (
              <Link 
                key={roadmap.id} 
                href={`/dashboard/roadmap/${roadmap.id}`}
                className="group block p-6 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-2xl shadow-sm hover:shadow-md hover:border-[#2F3437] dark:hover:border-white transition-all"
              >
                <div className="flex items-center justify-between gap-6">
                  <div className="space-y-4 flex-1">
                    <div>
                      <h3 className="text-xl font-bold text-[#2F3437] dark:text-white group-hover:text-[#787774] transition-colors">
                        {roadmap.title || `${roadmap.targetRole} Path`}
                      </h3>
                      {roadmap.targetCompany && (
                        <p className="text-sm font-medium text-[#787774] dark:text-[#919191]">Targeting {roadmap.targetCompany}</p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#F7F7F5] dark:bg-[#252525] rounded-md text-[11px] font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">
                        <Clock size={12} />
                        {roadmap.studyHours}h/week
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#F7F7F5] dark:bg-[#252525] rounded-md text-[11px] font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">
                        {roadmap.skillLevel}
                      </div>
                      <div className="text-[11px] font-bold text-[#787774]/50 dark:text-[#919191]/50 uppercase tracking-widest ml-auto">
                        Created {new Date(roadmap.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="space-y-2 max-w-md">
                      <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
                        <span className="text-[#787774] dark:text-[#919191]">Progress</span>
                        <span className="text-[#2F3437] dark:text-white">{progress}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-[#F7F7F5] dark:bg-[#252525] rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#2F3437] dark:bg-white transition-all duration-500" 
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="w-10 h-10 rounded-full border border-[#EAEAEA] dark:border-[#2F2F2F] flex items-center justify-center text-[#787774] group-hover:text-[#2F3437] dark:group-hover:text-white group-hover:bg-[#F7F7F5] dark:group-hover:bg-[#252525] transition-all">
                    <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}

          {user.roadmaps.length === 0 && (
            <div className="flex flex-col items-center justify-center p-16 bg-white dark:bg-[#191919] border border-dashed border-[#EAEAEA] dark:border-[#2F2F2F] rounded-[32px] text-center">
              <PlusCircle className="w-12 h-12 text-[#EAEAEA] dark:text-[#2F2F2F] mb-4" />
              <h3 className="text-xl font-bold text-[#2F3437] dark:text-white">Start your journey</h3>
              <p className="mt-2 text-[#787774] dark:text-[#919191] max-w-xs mx-auto">Create your first personalized roadmap to begin tracking your placement preparation.</p>
              <div className="mt-8">
                <NewRoadmapButton />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
