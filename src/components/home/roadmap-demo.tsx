"use client";

import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { 
  Sparkles, 
  Target, 
  Globe,
  CheckCircle2,
  MousePointer2,
  Calendar,
  Layers,
  Building2,
  Clock
} from "lucide-react";

const DEMO_ROLES = [
  { label: "Frontend Developer", icon: Globe },
  { label: "AI / ML Engineer", icon: Globe },
  { label: "Backend Developer", icon: Globe },
  { label: "UI/UX Designer", icon: Globe },
];

export default function RoadmapDemo() {
  const [step, setStep] = useState(0);
  const [subStep, setSubStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  // Fast Orchestration
  useEffect(() => {
    if (isHovered) return;
    
    let timeout: NodeJS.Timeout;

    const runSequence = () => {
      if (step === 0) {
        timeout = setTimeout(() => setStep(1), 1200);
      } else if (step === 1) {
        if (subStep < 5) {
          timeout = setTimeout(() => setSubStep(prev => prev + 1), 700);
        } else {
          timeout = setTimeout(() => {
            setStep(2);
            setSubStep(0);
          }, 800);
        }
      } else if (step === 2) {
        timeout = setTimeout(() => setStep(3), 1500);
      } else if (step === 3) {
        timeout = setTimeout(() => {
          setStep(0);
          setSubStep(0);
        }, 3000);
      }
    };

    runSequence();
    return () => clearTimeout(timeout);
  }, [step, subStep, isHovered]);

  // Precise Cursor Positions (relative to container)
  const getCursorPos = () => {
    if (isHovered) return { x: "50%", y: "50%", opacity: 0 };
    if (step === 0) return { x: "30%", y: "48%" }; // First Role Card
    if (step === 1) {
      switch(subStep) {
        case 0: return { x: "30%", y: "35%" }; // Skill Level
        case 1: return { x: "30%", y: "58%" }; // Target Company
        case 2: return { x: "70%", y: "35%" }; // Timeline
        case 3: return { x: "70%", y: "54%" }; // Prep Focus Option
        case 4: return { x: "65%", y: "75%" }; // Study Hours Slider
        case 5: return { x: "70%", y: "88%" }; // Generate Button
        default: return { x: "70%", y: "88%" };
      }
    }
    return { x: "50%", y: "50%", opacity: 0 };
  };

  const cursorPos = getCursorPos();

  const REAL_ROADMAP_STEPS = [
    { title: "Advanced React & TypeScript", duration: "Weeks 1-4", description: "Design patterns, performance optimization, and type safety." },
    { title: "System Design & Browser APIs", duration: "Weeks 5-8", description: "Caching strategies, web workers, and rendering pipelines." },
    { title: "Stripe-Specific Architecture", duration: "Weeks 9-12", description: "Internal tooling patterns and scalable component systems." },
    { title: "Behavioral & Technical Finisher", duration: "Weeks 13-16", description: "Project deep-dives and cultural alignment prep." },
  ];

  return (
    <motion.div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full max-w-5xl mx-auto cursor-default"
    >
      <div className="bg-[#F7F7F5] dark:bg-[#252525] rounded-2xl border border-[#EAEAEA] dark:border-[#2F2F2F] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] dark:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)] overflow-hidden aspect-[16/9] flex flex-col relative">
        
        {/* Animated Mouse Pointer */}
        {!isHovered && step < 2 && (
          <motion.div
            className="absolute pointer-events-none z-[100] text-[#2F3437] dark:text-white"
            animate={{ 
              left: cursorPos.x, 
              top: cursorPos.y,
              opacity: cursorPos.opacity ?? 1,
            }}
            transition={{ 
              left: { duration: 0.5, ease: [0.23, 1, 0.32, 1] },
              top: { duration: 0.5, ease: [0.23, 1, 0.32, 1] },
            }}
          >
            <div className="relative">
              <motion.div
                animate={{ 
                  scale: [1, 0.85, 1],
                }}
                transition={{ 
                  duration: 0.3, 
                  delay: 0.5,
                  ease: "easeInOut"
                }}
              >
                <MousePointer2 fill="currentColor" size={20} className="drop-shadow-lg" />
              </motion.div>
              
              {/* Click Ripple */}
              <motion.div
                key={`ripple-${step}-${subStep}`}
                initial={{ scale: 0, opacity: 0.8 }}
                animate={{ scale: 2.5, opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
                className="absolute top-0 left-0 w-6 h-6 -translate-x-1/2 -translate-y-1/2 bg-[#2F3437] dark:bg-white rounded-full pointer-events-none"
              />
            </div>
          </motion.div>
        )}

        {/* Browser Header */}
        <div className="h-10 border-b border-[#EAEAEA] dark:border-[#2F2F2F] flex items-center px-4 gap-2 bg-white/50 dark:bg-[#191919]/50 backdrop-blur-sm shrink-0">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] opacity-30" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] opacity-30" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F] opacity-30" />
          </div>
          <div className="ml-4 h-5 w-full max-w-[240px] bg-[#F7F7F5] dark:bg-[#252525] rounded flex items-center px-3 border border-[#EAEAEA] dark:border-[#2F2F2F]">
             <div className="h-1 w-full bg-[#EAEAEA] dark:bg-[#3F3F3F] rounded-full opacity-50" />
          </div>
        </div>

        {/* Demo Content */}
        <div className="flex-1 relative overflow-hidden bg-white dark:bg-[#191919] p-6 md:p-10">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div 
                key="step0"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                className="h-full flex flex-col space-y-6"
              >
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-[#2F3437] dark:text-white leading-tight">What's your target role?</h3>
                  <p className="text-sm text-[#787774] dark:text-[#919191]">Select a career path to begin.</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {DEMO_ROLES.map((role, i) => (
                    <motion.div
                      key={role.label}
                      animate={{ 
                        backgroundColor: (i === 0) ? "rgba(47, 52, 55, 0.05)" : "transparent",
                        borderColor: (i === 0) ? "#2F3437" : "#EAEAEA",
                        scale: (i === 0) ? [1, 0.98, 1] : 1
                      }}
                      transition={{ 
                        delay: (i === 0) ? 0.5 : 0, 
                        duration: 0.2 
                      }}
                      className={`flex items-center gap-3 p-3 border rounded-xl transition-colors ${i === 0 ? 'dark:border-white' : 'border-[#EAEAEA] dark:border-[#2F2F2F]'}`}
                    >
                      <div className="w-7 h-7 rounded bg-white dark:bg-[#191919] flex items-center justify-center border border-[#EAEAEA] dark:border-[#2F2F2F]">
                        <role.icon className="w-3.5 h-3.5 text-[#2F3437] dark:text-white" />
                      </div>
                      <span className="text-sm font-medium text-[#2F3437] dark:text-white">{role.label}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                className="h-full flex flex-col space-y-4"
              >
                <div className="flex items-center justify-between pb-2 border-b border-[#EAEAEA] dark:border-[#2F2F2F]">
                  <h3 className="text-lg font-bold text-[#2F3437] dark:text-white">Configure Your Journey</h3>
                  <div className="flex items-center gap-2 px-3 py-1 bg-[#F7F7F5] dark:bg-[#252525] rounded-lg border border-[#EAEAEA] dark:border-[#2F2F2F]">
                    <Globe size={14} />
                    <span className="text-xs font-bold uppercase tracking-tight">Frontend</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-x-10 gap-y-4">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Layers size={12} className="text-[#787774]" />
                        <span className="text-[10px] font-bold text-[#787774] uppercase tracking-widest">Skill Level</span>
                      </div>
                      <motion.div 
                        animate={{ 
                          backgroundColor: subStep === 0 ? "rgba(47, 52, 55, 0.05)" : "transparent",
                          borderColor: subStep === 0 ? "#2F3437" : "#EAEAEA",
                          scale: subStep === 0 ? [1, 0.98, 1] : 1
                        }}
                        transition={{ duration: 0.2, delay: 0.5 }}
                        className="h-10 w-full border rounded-lg flex items-center px-3"
                      >
                        <span className="text-xs font-medium">Intermediate</span>
                      </motion.div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Building2 size={12} className="text-[#787774]" />
                        <span className="text-[10px] font-bold text-[#787774] uppercase tracking-widest">Target Company</span>
                      </div>
                      <motion.div 
                        animate={{ 
                          backgroundColor: subStep === 1 ? "rgba(47, 52, 55, 0.05)" : "transparent",
                          borderColor: subStep === 1 ? "#2F3437" : "#EAEAEA",
                          scale: subStep === 1 ? [1, 0.98, 1] : 1
                        }}
                        transition={{ duration: 0.2, delay: 0.5 }}
                        className="h-10 w-full border rounded-lg flex items-center px-3"
                      >
                        <span className="text-xs font-medium">Stripe</span>
                      </motion.div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Calendar size={12} className="text-[#787774]" />
                        <span className="text-[10px] font-bold text-[#787774] uppercase tracking-widest">Timeline</span>
                      </div>
                      <motion.div 
                        animate={{ 
                          backgroundColor: subStep === 2 ? "rgba(47, 52, 55, 0.05)" : "transparent",
                          borderColor: subStep === 2 ? "#2F3437" : "#EAEAEA",
                          scale: subStep === 2 ? [1, 0.98, 1] : 1
                        }}
                        transition={{ duration: 0.2, delay: 0.5 }}
                        className="h-10 w-full border rounded-lg flex items-center px-3"
                      >
                        <span className="text-xs font-medium">Standard (3-6 Months)</span>
                      </motion.div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Target size={12} className="text-[#787774]" />
                        <span className="text-[10px] font-bold text-[#787774] uppercase tracking-widest">Prep Focus</span>
                      </div>
                      <motion.div 
                        animate={{ 
                          borderColor: subStep === 3 ? "#2F3437" : "#EAEAEA",
                          backgroundColor: subStep === 3 ? "rgba(47, 52, 55, 0.03)" : "transparent",
                          scale: subStep === 3 ? [1, 0.98, 1] : 1
                        }}
                        transition={{ duration: 0.2, delay: 0.5 }}
                        className="p-2 border rounded-lg flex items-center gap-2"
                      >
                        <div className="w-2.5 h-2.5 rounded-full bg-[#2F3437] dark:bg-white" />
                        <span className="text-[10px] font-medium">Balanced (DSA + Dev)</span>
                      </motion.div>
                    </div>
                  </div>

                  {/* Bottom Row - Slider & Button */}
                  <div className="col-span-2 grid grid-cols-2 gap-10 pt-2">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Clock size={12} className="text-[#787774]" />
                          <span className="text-[10px] font-bold text-[#787774] uppercase tracking-widest">Hours / Week</span>
                        </div>
                        <span className="text-xs font-bold">25h</span>
                      </div>
                      <div className="h-1.5 w-full bg-[#F7F7F5] dark:bg-[#252525] rounded-full relative">
                        <motion.div 
                          animate={{ width: subStep >= 4 ? "60%" : "30%" }}
                          className="absolute inset-y-0 left-0 bg-[#2F3437] dark:bg-white rounded-full"
                        />
                        <motion.div 
                          animate={{ left: subStep >= 4 ? "60%" : "30%" }}
                          className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white border-2 border-[#2F3437] rounded-full shadow-sm"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col justify-end">
                      <motion.div 
                        animate={{ 
                          scale: subStep === 5 ? [1, 0.94, 1] : 1,
                          opacity: subStep === 5 ? 0.9 : 1
                        }}
                        transition={{ duration: 0.2, delay: 0.5 }}
                        className="h-12 w-full bg-[#2F3437] dark:bg-white text-white dark:text-[#191919] rounded-xl flex items-center justify-center gap-2 text-sm font-bold shadow-lg shadow-black/5"
                      >
                        <Sparkles size={16} />
                        Generate Roadmap
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                className="h-full flex flex-col items-center justify-center space-y-4"
              >
                <div className="relative">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    className="w-24 h-24 rounded-full border-2 border-dashed border-[#2F3437] dark:border-white opacity-20"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                      transition={{ duration: 0.4, repeat: Infinity }}
                    >
                      <Sparkles size={32} className="text-[#2F3437] dark:text-white" />
                    </motion.div>
                  </div>
                </div>
                <div className="text-center space-y-1">
                  <h3 className="text-lg font-bold text-[#2F3437] dark:text-white">Synthesizing Path</h3>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full flex flex-col space-y-5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#2F3437] dark:bg-white rounded-xl flex items-center justify-center shadow-inner">
                      <Target className="text-white dark:text-[#191919]" size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#2F3437] dark:text-white leading-tight">Frontend at Stripe</h3>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#787774] dark:text-[#919191]">Standard • 16 Weeks</p>
                    </div>
                  </div>
                  <div className="px-3 py-1.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg text-[10px] font-bold border border-green-100 dark:border-green-900/30">
                    Match: 94%
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 flex-1 overflow-hidden">
                  {REAL_ROADMAP_STEPS.map((stepData, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-3 bg-[#F7F7F5] dark:bg-[#252525] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-xl flex items-center gap-4 shadow-sm"
                    >
                      <div className="w-5 h-5 rounded-full border border-[#EAEAEA] dark:border-[#2F2F2F] flex items-center justify-center shrink-0">
                        {i === 0 ? <CheckCircle2 className="text-green-500" size={12} /> : <div className="w-1 h-1 bg-[#2F3437] dark:bg-white rounded-full opacity-20" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#2F3437] dark:text-white">{stepData.title}</span>
                          <span className="text-[10px] text-[#787774] font-medium">{stepData.duration}</span>
                        </div>
                        <p className="text-[10px] text-[#787774] dark:text-[#919191] line-clamp-1">{stepData.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {[0, 1, 2, 3].map((i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === step ? 'w-8 bg-[#2F3437] dark:bg-white' : 'w-1.5 bg-[#EAEAEA] dark:bg-[#2F2F2F]'
                }`} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#2F3437]/5 to-[#787774]/5 dark:from-white/5 dark:to-[#919191]/5 rounded-[40px] -z-10 blur-2xl" />
    </motion.div>
  );
}
