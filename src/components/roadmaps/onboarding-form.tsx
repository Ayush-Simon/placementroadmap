"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";

export function OnboardingForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const params = new URLSearchParams({
      dreamCompany: formData.get("targetCompany") as string,
      skillLevel: formData.get("skillLevel") as string,
      studyHours: formData.get("studyHours") as string,
      targetRole: formData.get("targetRole") as string,
      resourcePreference: formData.get("resourcePreference") as string,
    });

    router.push(`/generate-roadmap?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-8">
      <div className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="targetRole" className="text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">What role are you aiming for?</label>
          <input
            id="targetRole"
            name="targetRole"
            type="text"
            placeholder="e.g. Frontend Developer, Backend Engineer"
            required
            className="w-full px-3 py-2 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-md text-[#2F3437] dark:text-white placeholder-[#787774]/50 focus:outline-none focus:border-[#2F3437] dark:focus:border-white transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="targetCompany" className="text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">Dream Companies</label>
          <input
            id="targetCompany"
            name="targetCompany"
            type="text"
            placeholder="e.g. Google, Stripe, Notion"
            required
            className="w-full px-3 py-2 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-md text-[#2F3437] dark:text-white placeholder-[#787774]/50 focus:outline-none focus:border-[#2F3437] dark:focus:border-white transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="skillLevel" className="text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">Current Level</label>
            <select
              id="skillLevel"
              name="skillLevel"
              required
              className="w-full px-3 py-2 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-md text-[#2F3437] dark:text-white focus:outline-none focus:border-[#2F3437] dark:focus:border-white transition-colors appearance-none"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="studyHours" className="text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">Hours / Week</label>
            <input
              id="studyHours"
              name="studyHours"
              type="number"
              min="1"
              max="168"
              defaultValue="10"
              required
              className="w-full px-3 py-2 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-md text-[#2F3437] dark:text-white placeholder-[#787774]/50 focus:outline-none focus:border-[#2F3437] dark:focus:border-white transition-colors"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="resourcePreference" className="text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider">Resource Preference</label>
          <select
            id="resourcePreference"
            name="resourcePreference"
            required
            className="w-full px-3 py-2 bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-md text-[#2F3437] dark:text-white focus:outline-none focus:border-[#2F3437] dark:focus:border-white transition-colors appearance-none"
          >
            <option value="Mixed (Free + Paid)">Mixed (Free + Paid)</option>
            <option value="Free Only">Free Only</option>
            <option value="Paid Only">Paid Only</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-[#2F3437] dark:bg-white text-white dark:text-[#191919] rounded-md font-bold hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2"
      >
        {isLoading ? "Analyzing patterns..." : "Generate Roadmap"}
        {!isLoading && <ChevronRight size={18} />}
      </button>
    </form>
  );
}
