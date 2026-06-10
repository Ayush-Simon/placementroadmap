"use client";

import { useState } from "react";
import Link from "next/link";
import { deleteRoadmap } from "@/services/roadmap-actions";
import { Trash2, ExternalLink, Calendar, Briefcase, GraduationCap } from "lucide-react";

interface RoadmapCardProps {
  roadmap: {
    id: string;
    targetRole: string;
    targetCompany: string | null;
    skillLevel: string | null;
    timeline: string | null;
    progress: number;
    createdAt: Date;
  };
}

export default function RoadmapCard({ roadmap }: RoadmapCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (confirm("Are you sure you want to delete this roadmap? This action cannot be undone.")) {
      setIsDeleting(true);
      try {
        await deleteRoadmap(roadmap.id);
      } catch (error) {
        console.error("Failed to delete roadmap:", error);
        alert("Failed to delete roadmap. Please try again.");
        setIsDeleting(false);
      }
    }
  };

  return (
    <div className={`group relative bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-2xl overflow-hidden hover:shadow-md hover:border-[#2F3437] dark:hover:border-white transition-all duration-300 ${isDeleting ? 'opacity-50 pointer-events-none' : ''}`}>
      <Link href={`/dashboard/roadmap/${roadmap.id}`} className="block p-6">
        <div className="flex justify-between items-start mb-6">
          <div className="p-2.5 bg-[#F7F7F5] dark:bg-[#252525] text-[#2F3437] dark:text-white rounded-xl border border-[#EAEAEA] dark:border-[#2F2F2F]">
            <Briefcase size={20} />
          </div>
          <button
            onClick={handleDelete}
            className="p-2 text-[#787774] hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-colors"
            title="Delete roadmap"
          >
            <Trash2 size={18} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-[#2F3437] dark:text-white group-hover:tracking-tight transition-all line-clamp-1">
              {roadmap.targetRole}
            </h3>
            {roadmap.targetCompany && (
              <p className="text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider mt-0.5 line-clamp-1">at {roadmap.targetCompany}</p>
            )}
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-2 py-1">
            {roadmap.skillLevel && (
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#787774] uppercase tracking-widest">
                <GraduationCap size={14} />
                <span>{roadmap.skillLevel}</span>
              </div>
            )}
            {roadmap.timeline && (
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#787774] uppercase tracking-widest">
                <Calendar size={14} />
                <span>{roadmap.timeline}</span>
              </div>
            )}
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
              <span className="text-[#787774]">Progress</span>
              <span className="text-[#2F3437] dark:text-white">{roadmap.progress}%</span>
            </div>
            <div className="w-full bg-[#F7F7F5] dark:bg-[#252525] h-1.5 rounded-full overflow-hidden border border-[#EAEAEA] dark:border-[#2F2F2F]">
              <div 
                className="bg-[#2F3437] dark:bg-white h-full rounded-full transition-all duration-500" 
                style={{ width: `${roadmap.progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#EAEAEA] dark:border-[#2F2F2F] flex justify-between items-center">
          <span className="text-[10px] text-[#787774]/60 dark:text-[#919191]/60 uppercase tracking-widest font-bold">
            {new Date(roadmap.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </span>
          <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#2F3437] dark:text-white group-hover:translate-x-1 transition-transform">
            View Path <ExternalLink size={12} />
          </div>
        </div>
      </Link>
    </div>
  );
}
