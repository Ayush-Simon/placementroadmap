"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteRoadmap } from "@/services/roadmap-actions";
import { Trash2 } from "lucide-react";

interface DeleteRoadmapButtonProps {
  roadmapId: string;
}

export default function DeleteRoadmapButton({ roadmapId }: DeleteRoadmapButtonProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this roadmap? This action cannot be undone.")) {
      setIsDeleting(true);
      try {
        await deleteRoadmap(roadmapId);
        router.push("/dashboard");
      } catch (error) {
        console.error("Failed to delete roadmap:", error);
        alert("Failed to delete roadmap. Please try again.");
        setIsDeleting(false);
      }
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isDeleting}
      className={`p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-100 ${isDeleting ? 'opacity-50 cursor-not-allowed' : ''}`}
      title="Delete roadmap"
    >
      <Trash2 size={20} />
    </button>
  );
}
