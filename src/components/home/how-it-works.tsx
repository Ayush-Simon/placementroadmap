"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { User, Sparkles, Map, ChevronRight, Search, CheckCircle2 } from "lucide-react";

const steps = [
  {
    title: "Input your goals",
    description: "Tell us about your target role, dream companies, and current skill level.",
    icon: User,
  },
  {
    title: "AI Analysis",
    description: "Our AI processes thousands of interview patterns to craft your unique path.",
    icon: Sparkles,
  },
  {
    title: "Start Learning",
    description: "Get a day-by-day roadmap with curated resources and practice problems.",
    icon: Map,
  },
];

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const activeStep = useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [0, 0, 1, 2]);
  const [currentStep, setCurrentStep] = useState(0);

  // Sync state with motion value for UI elements that don't support motion values directly
  useEffect(() => {
    return activeStep.onChange((latest) => {
      setCurrentStep(Math.round(latest));
    });
  }, [activeStep]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-white dark:bg-[#191919]">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full">
          {/* Left Side: Text content */}
          <div className="flex flex-col space-y-12">
            <div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-4xl font-bold text-[#2F3437] dark:text-white mb-4"
              >
                How it works
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-xl text-[#787774] dark:text-[#919191] max-w-md"
              >
                Go from zero to interview-ready with a guided experience.
              </motion.p>
            </div>

            <div className="space-y-8">
              {steps.map((step, index) => (
                <motion.div 
                  key={index}
                  animate={{ 
                    opacity: currentStep === index ? 1 : 0.4,
                    x: currentStep === index ? 10 : 0
                  }}
                  className="flex gap-4 items-start"
                >
                  <div className={`p-2 rounded-md ${currentStep === index ? 'bg-[#2F3437] text-white dark:bg-white dark:text-[#191919]' : 'bg-[#F7F7F5] text-[#787774] dark:bg-[#252525]'}`}>
                    <step.icon size={20} />
                  </div>
                  <div>
                    <h3 className={`font-semibold ${currentStep === index ? 'text-[#2F3437] dark:text-white' : 'text-[#787774] dark:text-[#919191]'}`}>
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#787774] dark:text-[#919191]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Visual Mockup */}
          <div className="relative flex items-center justify-center">
            <div className="w-full max-w-lg aspect-square relative">
              {/* Background Plate */}
              <div className="absolute inset-0 bg-[#F7F7F5] dark:bg-[#252525] rounded-3xl border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-sm overflow-hidden">
                {/* Header Mockup */}
                <div className="h-12 border-b border-[#EAEAEA] dark:border-[#2F2F2F] flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#EAEAEA] dark:bg-[#3F3F3F]" />
                  <div className="w-3 h-3 rounded-full bg-[#EAEAEA] dark:bg-[#3F3F3F]" />
                  <div className="w-3 h-3 rounded-full bg-[#EAEAEA] dark:bg-[#3F3F3F]" />
                </div>

                {/* Content Area */}
                <div className="p-8 h-full">
                  {/* Step 1: Input Form */}
                  <motion.div 
                    animate={{ 
                      opacity: currentStep === 0 ? 1 : 0,
                      scale: currentStep === 0 ? 1 : 0.9,
                      y: currentStep === 0 ? 0 : 20
                    }}
                    transition={{ duration: 0.4 }}
                    className="space-y-6 pointer-events-none"
                  >
                    <div className="space-y-2">
                      <div className="h-4 w-24 bg-[#EAEAEA] dark:bg-[#3F3F3F] rounded" />
                      <div className="h-10 w-full bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-md flex items-center px-3">
                        <span className="text-xs text-[#787774]">Frontend Developer</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 w-32 bg-[#EAEAEA] dark:bg-[#3F3F3F] rounded" />
                      <div className="h-10 w-full bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-md flex items-center px-3">
                        <span className="text-xs text-[#787774]">Google, Stripe, Notion</span>
                      </div>
                    </div>
                    <div className="h-10 w-full bg-[#2F3437] dark:bg-white rounded-md flex items-center justify-center">
                      <div className="h-4 w-20 bg-white/20 dark:bg-[#191919]/20 rounded" />
                    </div>
                  </motion.div>

                  {/* Step 2: AI Processing */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: currentStep === 1 ? 1 : 0,
                      scale: currentStep === 1 ? 1 : 0.9,
                    }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 flex flex-col items-center justify-center p-8 space-y-6"
                  >
                    <div className="relative">
                      <motion.div 
                        animate={{ 
                          rotate: 360,
                        }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="w-24 h-24 rounded-full border-2 border-dashed border-[#2F3437] dark:border-white opacity-20"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Sparkles className="text-[#2F3437] dark:text-white" size={32} />
                      </div>
                    </div>
                    <div className="text-center space-y-2">
                      <div className="h-4 w-40 bg-[#EAEAEA] dark:bg-[#3F3F3F] rounded mx-auto" />
                      <div className="h-3 w-32 bg-[#EAEAEA] dark:bg-[#3F3F3F] rounded mx-auto opacity-60" />
                    </div>
                  </motion.div>

                  {/* Step 3: View Roadmap */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: currentStep === 2 ? 1 : 0,
                      scale: currentStep === 2 ? 1 : 0.9,
                      y: currentStep === 2 ? 0 : 20
                    }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 p-8 pt-20 space-y-6"
                  >
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="text-green-500" size={20} />
                      <div className="h-4 w-48 bg-[#2F3437] dark:bg-white rounded" />
                    </div>
                    <div className="pl-8 space-y-4">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#EAEAEA] dark:bg-[#3F3F3F]" />
                        <div className="h-3 w-32 bg-[#787774] dark:bg-[#919191] rounded" />
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#EAEAEA] dark:bg-[#3F3F3F]" />
                        <div className="h-3 w-40 bg-[#787774] dark:bg-[#919191] rounded" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border border-[#EAEAEA] dark:border-[#2F2F2F]" />
                      <div className="h-4 w-36 bg-[#EAEAEA] dark:bg-[#3F3F3F] rounded" />
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}