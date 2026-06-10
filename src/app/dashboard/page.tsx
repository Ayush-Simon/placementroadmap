import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import NewRoadmapButton from "@/components/dashboard/new-roadmap-button";
import RoadmapCard from "@/components/dashboard/roadmap-card";
import { getTrendingCompanies } from "@/services/ai";
import { Building2, Sparkles, Map, Target, Clock, ChevronRight } from "lucide-react";
import Link from "next/link";

interface InterviewQuery {
  question: string;
  answer: string;
}

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const userData = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      roadmaps: { 
        orderBy: { createdAt: "desc" }, 
        include: { 
          steps: { 
            include: { progress: true },
            orderBy: { order: "asc" }
          } 
        }
      },
      dailyChallenges: { orderBy: { date: "desc" }, take: 3 },
      companyPrep: true,
    },
  });

  if (!userData || !userData.roadmaps || userData.roadmaps.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-[#F7F7F5] dark:bg-[#191919]">
        <div className="bg-white dark:bg-[#191919] p-12 rounded-[32px] border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm max-w-md text-center">
          <div className="w-16 h-16 bg-[#F7F7F5] dark:bg-[#252525] rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Map className="w-8 h-8 text-[#787774] dark:text-[#919191]" />
          </div>
          <h2 className="text-2xl font-bold text-[#2F3437] dark:text-white mb-2">No Roadmap Found</h2>
          <p className="text-[#787774] dark:text-[#919191] mb-8">You haven't generated a placement roadmap yet. Let's get started on your journey!</p>
          <NewRoadmapButton />
        </div>
      </div>
    );
  }

  const allRoadmaps = userData.roadmaps;
  const activeRoadmap = allRoadmaps[0] as any;
  
  const steps = (activeRoadmap.steps || []) as any[];
  const prep = userData.companyPrep as any;
  const challenges = (userData.dailyChallenges || []) as any[];
  
  const selectionProcess = (prep?.selectionProcess || []) as string[];
  const interviewQueries = (prep?.interviewQueries || []) as InterviewQuery[];
  const gdTips = (prep?.gdTips || []) as string[];

  const trendingCompanies = await getTrendingCompanies(activeRoadmap.targetRole);

  return (
    <div className="min-h-screen bg-[#F7F7F5] dark:bg-[#191919] p-6 lg:p-12 font-sans text-[#2F3437] dark:text-white">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white dark:bg-[#191919] p-8 rounded-3xl border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm gap-6">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-[#F7F7F5] dark:bg-[#252525] rounded-2xl flex items-center justify-center shrink-0">
               <Sparkles className="w-8 h-8 text-[#2F3437] dark:text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-[#2F3437] dark:text-white">Welcome, {userData.name || "Scholar"}</h1>
              <div className="flex flex-wrap gap-4 mt-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">
                  <Target size={14} />
                  <span>Active Track: <span className="text-[#2F3437] dark:text-white">{activeRoadmap.targetRole}</span></span>
                </div>
                {activeRoadmap.timeline && (
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">
                    <Clock size={14} />
                    <span>Timeline: <span className="text-[#2F3437] dark:text-white">{activeRoadmap.timeline}</span></span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <NewRoadmapButton />
        </div>

        {/* ROADMAPS GRID SECTION */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-[#2F3437] dark:text-white tracking-tight flex items-center gap-2">
              Your Career Roadmaps
              <span className="text-[10px] font-bold text-[#787774] bg-[#F7F7F5] dark:bg-[#252525] px-2 py-0.5 rounded-full border border-[#EAEAEA] dark:border-[#2F2F2F] tracking-widest">{allRoadmaps.length}</span>
            </h2>
            <Link href="/dashboard/roadmaps" className="text-xs font-bold text-[#787774] hover:text-[#2F3437] dark:hover:text-white transition-colors flex items-center gap-1 uppercase tracking-wider">
              View All <ChevronRight size={14} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allRoadmaps.slice(0, 4).map((roadmap) => (
              <RoadmapCard key={roadmap.id} roadmap={roadmap} />
            ))}
          </div>
        </section>

        {/* ACTIVE ROADMAP PREVIEW & TOOLS */}
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-[#2F3437] dark:text-white tracking-tight shrink-0">Current Focus: {activeRoadmap.targetRole}</h2>
            <div className="flex-1 h-px bg-[#EAEAEA] dark:bg-[#2F2F2F]"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* LEFT/CENTER COLUMNS: AI ROADMAP TRACK */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white dark:bg-[#191919] p-8 rounded-3xl border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm">
                <div className="flex justify-between items-center mb-10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#F7F7F5] dark:bg-[#252525] rounded-xl flex items-center justify-center">
                      <Map className="w-5 h-5 text-[#2F3437] dark:text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-[#2F3437] dark:text-white tracking-tight">Learning Path</h3>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-[10px] font-bold text-[#787774] uppercase tracking-widest">Progress</div>
                      <div className="text-lg font-bold text-[#2F3437] dark:text-white">{activeRoadmap.progress}%</div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-12 relative border-l border-[#EAEAEA] dark:border-[#2F2F2F] pl-8 ml-4">
                  {steps.map((step: any) => {
                    const isCompleted = step.progress?.status === 'COMPLETED';
                    return (
                      <div key={step.id} className="relative group">
                        <div className={`absolute -left-[37px] top-1.5 w-4 h-4 rounded-full border-2 border-white dark:border-[#191919] transition-colors ${isCompleted ? 'bg-green-500' : 'bg-[#2F3437] dark:bg-white'}`}></div>
                        <div className="flex justify-between items-start mb-2">
                          <h4 className={`text-lg font-bold tracking-tight ${isCompleted ? 'text-[#787774] dark:text-[#919191] line-through opacity-60' : 'text-[#2F3437] dark:text-white'}`}>{step.title}</h4>
                          {isCompleted && <span className="text-[10px] font-bold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-md uppercase tracking-wider">Done</span>}
                        </div>
                        <p className={`text-sm leading-relaxed mb-4 ${isCompleted ? 'text-[#787774] dark:text-[#919191] opacity-60' : 'text-[#787774] dark:text-[#919191]'}`}>{step.description}</p>
                        
                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {step.techStack?.map((tech: string) => (
                            <span key={tech} className="bg-[#F7F7F5] dark:bg-[#252525] border border-[#EAEAEA] dark:border-[#2F2F2F] text-[#787774] dark:text-[#919191] text-[10px] px-2 py-1 rounded-md font-bold uppercase tracking-wider transition-colors hover:border-[#2F3437] dark:hover:border-white">{tech}</span>
                          ))}
                        </div>

                        {/* Where to Study Links */}
                        {!isCompleted && step.resources && Array.isArray(step.resources) && step.resources.length > 0 && (
                          <div className="space-y-2 mt-4 pt-4 border-t border-[#EAEAEA] dark:border-[#2F2F2F]">
                            <p className="text-[10px] font-bold text-[#787774] dark:text-[#919191] uppercase tracking-widest mb-2 flex items-center gap-1.5">
                              <BookOpen size={12} />
                              Where to Study
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {step.resources.map((resource: any, idx: number) => (
                                <a
                                  key={idx}
                                  href={resource.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between p-3 bg-[#F7F7F5] dark:bg-[#252525] hover:bg-[#EAEAEA] dark:hover:bg-[#2F2F2F] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-xl transition-all group/link"
                                >
                                  <span className="text-[11px] font-bold text-[#2F3437] dark:text-white truncate pr-2">{resource.title}</span>
                                  <ExternalLink size={12} className="text-[#787774] dark:text-[#919191] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform shrink-0" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* DAILY CHALLENGES UNIT */}
              <div className="bg-white dark:bg-[#191919] p-8 rounded-3xl border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#F7F7F5] dark:bg-[#252525] rounded-xl flex items-center justify-center">
                    <Target className="w-5 h-5 text-[#2F3437] dark:text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-[#2F3437] dark:text-white tracking-tight">Focus Quests</h3>
                </div>
                {challenges.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {challenges.map((challenge: any) => (
                      <div key={challenge.id} className="flex items-start gap-4 p-5 bg-[#F7F7F5] dark:bg-[#252525] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-2xl hover:border-[#2F3437] dark:hover:border-white transition-all group">
                        <div className="pt-1">
                          <input type="checkbox" defaultChecked={challenge.isCompleted} className="h-4 w-4 rounded border-[#EAEAEA] dark:border-[#2F2F2F] text-[#2F3437] focus:ring-[#2F3437] transition-colors" />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-[#2F3437] dark:text-white mb-1 group-hover:tracking-tight transition-all">{challenge.title}</h4>
                          <p className="text-xs text-[#787774] dark:text-[#919191] leading-relaxed">{challenge.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 text-center bg-[#F7F7F5] dark:bg-[#252525] rounded-2xl border border-dashed border-[#EAEAEA] dark:border-[#2F2F2F]">
                    <p className="text-sm text-[#787774] dark:text-[#919191] italic font-medium">No challenges for today. Stay tuned!</p>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: RECRUITMENT & CRACKING KIT */}
            <div className="space-y-8">
              {/* TARGET COMPANIES */}
              <div className="bg-white dark:bg-[#191919] p-8 rounded-3xl border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-8 h-8 bg-[#F7F7F5] dark:bg-[#252525] rounded-lg flex items-center justify-center">
                    <Building2 className="w-4 h-4 text-[#2F3437] dark:text-white" />
                  </div>
                  <h3 className="text-base font-bold text-[#2F3437] dark:text-white tracking-tight">Market Intelligence</h3>
                </div>
                <div className="space-y-4">
                  <p className="text-xs font-bold text-[#787774] uppercase tracking-widest">Trending Companies</p>
                  <div className="flex flex-wrap gap-2">
                    {trendingCompanies.map((company: string) => (
                      <span 
                        key={company} 
                        className="px-3 py-1.5 bg-[#F7F7F5] dark:bg-[#252525] border border-[#EAEAEA] dark:border-[#2F2F2F] text-[#2F3437] dark:text-white text-[10px] font-bold rounded-lg uppercase tracking-wider hover:border-[#2F3437] dark:hover:border-white transition-all cursor-default"
                      >
                        {company}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* SELECTION TIMELINE */}
              {selectionProcess.length > 0 && (
                <div className="bg-white dark:bg-[#191919] p-8 rounded-3xl border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm">
                  <h3 className="text-base font-bold text-[#2F3437] dark:text-white tracking-tight mb-6">Selection Process</h3>
                  <div className="space-y-3">
                    {selectionProcess.map((round: string, idx: number) => (
                      <div key={idx} className="flex items-center gap-4 p-3 bg-[#F7F7F5] dark:bg-[#252525] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-xl group transition-all hover:border-[#2F3437] dark:hover:border-white">
                        <div className="w-6 h-6 rounded bg-[#2F3437] dark:bg-white text-white dark:text-[#191919] flex items-center justify-center text-[10px] font-bold shrink-0">{idx + 1}</div>
                        <span className="text-xs font-bold text-[#2F3437] dark:text-white tracking-tight">{round}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* GD PREPARATION STRATEGY */}
              {gdTips.length > 0 && (
                <div className="bg-white dark:bg-[#191919] p-8 rounded-3xl border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm">
                  <h3 className="text-base font-bold text-[#2F3437] dark:text-white tracking-tight mb-6">GD Blueprint</h3>
                  <ul className="space-y-4">
                    {gdTips.map((tip: string, idx: number) => (
                      <li key={idx} className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#2F3437] dark:bg-white mt-1.5 shrink-0 opacity-20"></div>
                        <p className="text-xs text-[#787774] dark:text-[#919191] leading-relaxed">{tip}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* INTERVIEW WARMUPS */}
              {interviewQueries.length > 0 && (
                <div className="bg-white dark:bg-[#191919] p-8 rounded-3xl border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm">
                  <h3 className="text-base font-bold text-[#2F3437] dark:text-white tracking-tight mb-6">Interview Warmups</h3>
                  <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {interviewQueries.map((item: InterviewQuery, idx: number) => (
                      <div key={idx} className="space-y-3 pb-6 border-b border-[#EAEAEA] dark:border-[#2F2F2F] last:border-b-0 last:pb-0">
                        <div className="flex gap-2">
                           <span className="text-[10px] font-bold text-[#2F3437] dark:text-white bg-[#F7F7F5] dark:bg-[#252525] px-1.5 py-0.5 rounded border border-[#EAEAEA] dark:border-[#2F2F2F] h-fit uppercase">Q</span>
                           <p className="text-xs font-bold text-[#2F3437] dark:text-white leading-relaxed">{item.question}</p>
                        </div>
                        <div className="flex gap-2">
                           <span className="text-[10px] font-bold text-[#787774] bg-[#F7F7F5] dark:bg-[#252525] px-1.5 py-0.5 rounded border border-[#EAEAEA] dark:border-[#2F2F2F] h-fit uppercase">A</span>
                           <p className="text-xs text-[#787774] dark:text-[#919191] leading-relaxed italic">{item.answer}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
