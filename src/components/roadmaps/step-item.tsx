"use client";

import { useTransition, useState } from "react";
import { toggleStepProgress } from "@/services/roadmap-actions";
import { CheckCircle2, ChevronDown, ChevronUp, ExternalLink, BookOpen, Code2 } from "lucide-react";

interface Resource {
  title: string;
  url: string;
  type: "free" | "paid";
}

interface StepItemProps {
  stepId: string;
  roadmapId: string;
  title: string;
  description: string | null;
  index: number;
  isCompleted: boolean;
  techStack: string[];
  resources: Resource[];
}

export function StepItem({
  stepId,
  roadmapId,
  title,
  description,
  index,
  isCompleted,
  techStack = [],
  resources = [],
}: StepItemProps) {
  const [isPending, startTransition] = useTransition();
  const [isExpanded, setIsExpanded] = useState(false);

  // Ensure resources and techStack are always arrays
  const safeResources = Array.isArray(resources) ? resources : [];
  const safeTechStack = Array.isArray(techStack) ? techStack : [];

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    startTransition(async () => {
      await toggleStepProgress(stepId, roadmapId);
    });
  };

  return (
    <div className="relative flex items-start gap-8 group">
      <div
        className={`mt-1 flex-shrink-0 w-10 h-10 rounded-full border-4 border-[#F7F7F5] dark:border-[#191919] flex items-center justify-center z-10 transition-all duration-300 ${
          isCompleted ? "bg-green-500 text-white" : "bg-white dark:bg-[#252525] text-[#787774] dark:text-[#919191] border-[#F7F7F5] dark:border-[#191919]"
        }`}
      >
        {isCompleted ? (
          <CheckCircle2 className="w-5 h-5" />
        ) : (
          <span className="text-xs font-bold tracking-tight">{index + 1}</span>
        )}
      </div>

      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        className={`flex-1 p-6 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-2xl shadow-sm group-hover:shadow-md group-hover:border-[#2F3437] dark:group-hover:border-white transition-all duration-300 cursor-pointer ${isCompleted ? 'opacity-70' : ''}`}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className={`text-lg font-bold tracking-tight transition-colors ${isCompleted ? 'text-[#787774] line-through' : 'text-[#2F3437] dark:text-white'}`}>{title}</h3>
              <p className="text-sm text-[#787774] dark:text-[#919191] leading-relaxed max-w-xl">{description}</p>
            </div>

            <div className="flex items-center gap-3">
              {!isExpanded && safeResources.length > 0 && (
                <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-bold text-[#787774] dark:text-[#919191] uppercase tracking-widest bg-[#F7F7F5] dark:bg-[#252525] px-2.5 py-1.5 rounded-xl border border-[#EAEAEA] dark:border-[#2F2F2F]">
                  <BookOpen size={12} />
                  <span>{safeResources.length} {safeResources.length === 1 ? 'Resource' : 'Resources'}</span>
                </div>
              )}
              <button
                onClick={handleToggle}
                disabled={isPending}
                className={`flex-shrink-0 px-5 py-2 text-[11px] font-bold uppercase tracking-widest rounded-xl transition-all ${
                  isCompleted
                    ? "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/30"
                    : "bg-[#2F3437] dark:bg-white text-white dark:text-[#191919] hover:opacity-90"
                } ${isPending ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {isPending ? "Updating..." : isCompleted ? "Completed" : "Mark Done"}
              </button>
              <div className="text-[#787774] dark:text-[#919191]">
                {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </div>
          </div>

          {isExpanded && (
            <div className="pt-6 border-t border-[#EAEAEA] dark:border-[#2F2F2F] space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
              {safeTechStack.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-[#787774] dark:text-[#919191] uppercase tracking-widest">
                    <Code2 size={14} />
                    Technologies
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {safeTechStack.map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1 bg-[#F7F7F5] dark:bg-[#252525] text-[#2F3437] dark:text-white text-xs font-medium rounded-lg border border-[#EAEAEA] dark:border-[#2F2F2F]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {safeResources.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-[#787774] dark:text-[#919191] uppercase tracking-widest">
                    <BookOpen size={14} />
                    Where to Study
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {safeResources.map((resource, i) => (
                      <a
                        key={i}
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center justify-between p-4 bg-[#F7F7F5] dark:bg-[#252525] hover:bg-[#EAEAEA] dark:hover:bg-[#2F2F2F] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-xl transition-all group/link"
                      >
                        <div className="flex flex-col gap-1">
                          <span className="text-sm font-bold text-[#2F3437] dark:text-white group-hover/link:text-black dark:group-hover/link:text-white transition-colors">
                            {resource.title}
                          </span>
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${
                            resource.type === "free" ? "text-green-600 dark:text-green-400" : "text-amber-600 dark:text-amber-400"
                          }`}>
                            {resource.type}
                          </span>
                        </div>
                        <ExternalLink size={16} className="text-[#787774] dark:text-[#919191] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
