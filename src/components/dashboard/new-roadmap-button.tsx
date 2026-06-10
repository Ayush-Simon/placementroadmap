"use client";

import { useState } from "react";
import { PlusCircle } from "lucide-react";
import RoadmapCreationModal from "./roadmap-creation-modal";

export default function NewRoadmapButton({ className }: { className?: string }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsModalOpen(true)}
        className={className || "flex items-center gap-2 px-4 py-2 text-sm font-bold text-white dark:text-[#191919] bg-[#2F3437] dark:bg-white rounded-md hover:opacity-90 transition-opacity tracking-tight"}
      >
        <PlusCircle className="w-4 h-4" />
        New Roadmap
      </button>

      <RoadmapCreationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}
