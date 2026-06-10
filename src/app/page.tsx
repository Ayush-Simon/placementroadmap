"use client";

import { useState } from "react";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  ChevronRight, 
  Sparkles, 
  Target, 
  ArrowRight
} from "lucide-react";
import { GithubIcon } from "@/components/layout/social-icons";
import HowItWorks from "@/components/home/how-it-works";
import BentoGrid from "@/components/home/bento-grid";
import RoadmapCreationModal from "@/components/dashboard/roadmap-creation-modal";
import RoadmapDemo from "@/components/home/roadmap-demo";
import { GridBackground } from "@/components/home/grid-background";

export default function Home() {
  const { isSignedIn } = useUser();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const handleCTA = () => {
    if (!isSignedIn) {
      router.push("/sign-up");
    } else {
      setIsOpen(true);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section - Tightened for visibility */}
      <section className="relative pt-24 pb-24 overflow-hidden bg-white dark:bg-[#191919]">
        <GridBackground />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F7F7F5] dark:bg-[#252525] border border-[#EAEAEA] dark:border-[#2F2F2F]"
            >
              <Sparkles className="w-3 h-3 text-[#2F3437] dark:text-white" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#787774] dark:text-[#919191]">
                The standard for interview prep
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight text-[#2F3437] dark:text-white leading-[1.1]"
            >
              Master your next <br />
              <span className="text-[#787774] dark:text-[#919191]">career move.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-lg md:text-xl text-[#787774] dark:text-[#919191] max-w-xl mx-auto leading-relaxed"
            >
              Get a precision-engineered preparation path tailored to your dream company and current skills.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            >
              <button
                onClick={handleCTA}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#2F3437] dark:bg-white text-white dark:text-[#191919] rounded-xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 shadow-lg shadow-black/5 dark:shadow-white/5"
              >
                Get Started Free
                <ArrowRight size={18} />
              </button>
              <Link
                href="https://github.com"
                className="w-full sm:w-auto px-8 py-3.5 bg-transparent text-[#787774] dark:text-[#919191] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-xl font-bold hover:bg-[#F7F7F5] dark:hover:bg-[#252525] transition-all flex items-center justify-center gap-2.5"
              >
                <GithubIcon size={18} />
                View on GitHub
              </Link>
            </motion.div>
          </div>

          {/* Animated Demo - Positioned closer to content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="mt-12 max-w-5xl mx-auto relative group"
          >
            <RoadmapDemo />
            
            {/* Floating UI Element */}
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 p-4 bg-white dark:bg-[#191919] rounded-2xl border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-2xl hidden lg:block z-20"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <Target size={16} className="text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <div className="text-[9px] font-bold text-[#787774] dark:text-[#919191] uppercase tracking-wider mb-0.5">Offer Secured</div>
                  <div className="text-sm font-bold text-[#2F3437] dark:text-white">L4 at Google</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <BentoGrid />

      {/* How It Works Section */}
      <div id="how-it-works">
        <HowItWorks />
      </div>

      {/* Mission Section */}
      <section id="about" className="py-24 bg-[#F7F7F5] dark:bg-[#252525] overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto bg-white dark:bg-[#191919] p-12 md:p-20 rounded-[32px] border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#F7F7F5] dark:bg-[#252525] rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl opacity-50" />

            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1 space-y-6">
                <h2 className="text-3xl font-bold text-[#2F3437] dark:text-white">Our Mission</h2>
                <p className="text-lg text-[#787774] dark:text-[#919191] leading-relaxed">
                  We believe that career guidance should be accessible, personalized, and data-driven. PlacementRoadmap helps students navigate the complex landscape of technical interviews with confidence.
                </p>
                <div className="flex gap-8">
                  <div className="space-y-0.5">
                    <div className="text-3xl font-bold text-[#2F3437] dark:text-white tracking-tight">10k+</div>
                    <div className="text-[10px] text-[#787774] dark:text-[#919191] uppercase tracking-widest font-bold">Active Users</div>
                  </div>
                  <div className="w-[1px] h-12 bg-[#EAEAEA] dark:bg-[#2F2F2F]" />
                  <div className="space-y-0.5">
                    <div className="text-3xl font-bold text-[#2F3437] dark:text-white tracking-tight">50k+</div>
                    <div className="text-[10px] text-[#787774] dark:text-[#919191] uppercase tracking-widest font-bold">Roadmaps Built</div>
                  </div>
                </div>
              </div>
              <div className="flex-1 relative aspect-square w-full max-w-[320px]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#2F3437] to-[#787774] opacity-5 rounded-full blur-3xl" />
                <div className="relative z-10 w-full h-full flex items-center justify-center">
                   <Target size={140} className="text-[#2F3437] dark:text-white opacity-10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white dark:bg-[#191919]">
        <div className="container mx-auto px-6 text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2F3437] dark:text-white tracking-tight">Ready to start your journey?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <button 
              onClick={handleCTA}
              className="px-10 py-5 bg-[#2F3437] dark:bg-white text-white dark:text-[#191919] rounded-2xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all inline-flex items-center gap-3 text-lg shadow-2xl shadow-black/5 dark:shadow-white/5"
            >
              Get Started for Free
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </section>

      <RoadmapCreationModal 
        isOpen={isOpen} 
        onClose={() => setIsOpen(false)} 
      />
    </div>
  );
}
