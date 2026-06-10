import { OnboardingForm } from "@/components/roadmaps/onboarding-form";
import { auth } from "@clerk/nextjs/server";
import { UserButton } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Map } from "lucide-react";

export default async function OnboardingPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-[#191919]">
      <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/80 dark:bg-[#191919]/80 backdrop-blur-md border-b border-[#EAEAEA] dark:border-[#2F2F2F]">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="p-1.5 hover:bg-[#F7F7F5] dark:hover:bg-[#252525] rounded-md transition-colors">
            <ArrowLeft size={18} className="text-[#787774] dark:text-[#919191]" />
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#2F3437] dark:bg-white rounded flex items-center justify-center">
              <Map size={14} className="text-white dark:text-[#191919]" />
            </div>
            <span className="text-sm font-bold text-[#2F3437] dark:text-white">Create Roadmap</span>
          </div>
        </div>
        <UserButton 
          appearance={{
            elements: {
              userButtonAvatarBox: "w-8 h-8 rounded-md"
            }
          }}
        />
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 max-w-2xl mx-auto w-full">
        <div className="w-full space-y-2 mb-12">
          <h1 className="text-3xl font-bold text-[#2F3437] dark:text-white">Tell us about your goals</h1>
          <p className="text-[#787774] dark:text-[#919191]">We&apos;ll use this information to create your personalized preparation roadmap.</p>
        </div>
        <OnboardingForm />
      </main>
    </div>
  );
}