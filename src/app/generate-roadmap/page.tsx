"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { 
  Sparkles, 
  Loader2, 
  CheckCircle2, 
  BrainCircuit, 
  Target, 
  Rocket,
  AlertCircle
} from "lucide-react";
import Link from "next/link";

function GenerationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"loading" | "generating" | "saving" | "success" | "error">("loading");
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: "Analyzing your career goals", icon: Target },
    { label: "We are crafting your personalized path", icon: BrainCircuit },
    { label: "Optimizing for target company trends", icon: Sparkles },
    { label: "Finalizing your preparation roadmap", icon: Rocket },
  ];

  useEffect(() => {
    const targetRole = searchParams.get("targetRole");
    if (!targetRole) {
      setStatus("error");
      setError("Missing roadmap configuration. Please go back and try again.");
      return;
    }

    const generateRoadmap = async () => {
      setStatus("generating");
      
      // Step animation
      const stepInterval = setInterval(() => {
        setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
      }, 3000);

      try {
        const response = await fetch("/api/generate-roadmap", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            targetRole: searchParams.get("targetRole"),
            dreamCompany: searchParams.get("dreamCompany"),
            skillLevel: searchParams.get("skillLevel"),
            studyHours: searchParams.get("studyHours"),
            timeline: searchParams.get("timeline"),
            prepFocus: searchParams.get("prepFocus"),
            resourcePreference: searchParams.get("resourcePreference"),
          }),
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || "Failed to generate roadmap");
        }

        const roadmap = await response.json();
        clearInterval(stepInterval);
        setCurrentStep(steps.length - 1);
        setStatus("success");

        // Small delay to show success state
        setTimeout(() => {
          router.push(`/dashboard/roadmap/${roadmap.id}`);
        }, 1500);

      } catch (err: any) {
        clearInterval(stepInterval);
        setStatus("error");
        setError(err.message || "An unexpected error occurred");
      }
    };

    generateRoadmap();
  }, [searchParams, router]);

  if (status === "error") {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="w-16 h-16 bg-red-50 dark:bg-red-950/20 text-red-500 rounded-2xl flex items-center justify-center mb-6">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-[#2F3437] dark:text-white mb-2">Generation Failed</h1>
        <p className="text-[#787774] dark:text-[#919191] mb-8 max-w-md">{error}</p>
        <Link 
          href="/"
          className="px-6 py-3 bg-[#2F3437] dark:bg-white text-white dark:text-[#191919] font-bold rounded-xl hover:opacity-90 transition-all"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <div className="relative mb-12">
        <div className="w-24 h-24 bg-[#F7F7F5] dark:bg-[#252525] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-3xl flex items-center justify-center animate-pulse">
          <Sparkles className="w-10 h-10 text-[#2F3437] dark:text-white" />
        </div>
        <div className="absolute -top-2 -right-2">
          <Loader2 className="w-8 h-8 text-[#2F3437] dark:text-white animate-spin" />
        </div>
      </div>

      <h1 className="text-3xl font-black text-[#2F3437] dark:text-white mb-2 tracking-tight">Building Your Future</h1>
      <p className="text-[#787774] dark:text-[#919191] mb-12">Our system is meticulously crafting your placement strategy...</p>

      <div className="w-full max-w-sm space-y-3">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <div 
              key={index}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-500 ${
                isActive 
                  ? "bg-[#F7F7F5] dark:bg-[#252525] border-[#2F3437] dark:border-white scale-[1.02] shadow-sm" 
                  : isCompleted 
                  ? "bg-white dark:bg-[#191919] border-[#EAEAEA] dark:border-[#2F2F2F] opacity-60" 
                  : "bg-white dark:bg-[#191919] border-[#F7F7F5] dark:border-[#252525] opacity-40"
              }`}
            >
              <div className={`p-2 rounded-lg transition-colors ${
                isActive ? "bg-[#2F3437] dark:bg-white text-white dark:text-[#191919]" : isCompleted ? "bg-green-500 text-white" : "bg-[#F7F7F5] dark:bg-[#252525] text-[#787774] dark:text-[#919191]"
              }`}>
                {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
              </div>
              <span className={`text-sm font-bold tracking-tight ${isActive ? "text-[#2F3437] dark:text-white" : isCompleted ? "text-green-600 dark:text-green-400" : "text-[#787774] dark:text-[#919191]"}`}>
                {step.label}
              </span>
              {isActive && (
                <Loader2 className="w-4 h-4 ml-auto text-[#2F3437] dark:text-white animate-spin" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <p className="text-[10px] font-bold text-[#787774] dark:text-[#919191] uppercase tracking-[0.2em] mb-2">Pro Tip</p>
        <p className="text-sm text-[#787774] dark:text-[#919191] italic max-w-xs">
          "The best time to start was yesterday. The second best time is now."
        </p>
      </div>
    </div>
  );
}

export default function GenerateRoadmapPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#191919]">
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-screen">
          <Loader2 className="w-8 h-8 text-[#2F3437] dark:text-white animate-spin" />
        </div>
      }>
        <GenerationContent />
      </Suspense>
    </div>
  );
}
