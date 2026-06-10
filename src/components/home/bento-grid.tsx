"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { 
  Sparkles, 
  Target, 
  Zap, 
  Shield, 
  Search,
  MessageSquare,
  BarChart3,
  Globe
} from "lucide-react";
import { useRef, useState } from "react";

const bentoItems = [
  {
    title: "AI-Powered Analysis",
    description: "Our algorithms analyze thousands of interview data points.",
    icon: Sparkles,
    className: "md:col-span-2 md:row-span-2 bg-white dark:bg-[#191919] border-[#EAEAEA] dark:border-[#2F2F2F]",
    visual: (
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-20 pointer-events-none">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-[400px] h-[400px] border border-dashed border-[#2F3437] dark:border-white rounded-full flex items-center justify-center"
        >
          <div className="w-[300px] h-[300px] border border-dashed border-[#2F3437] dark:border-white rounded-full flex items-center justify-center">
            <div className="w-[200px] h-[200px] border border-dashed border-[#2F3437] dark:border-white rounded-full" />
          </div>
        </motion.div>
      </div>
    )
  },
  {
    title: "Real-time Progress",
    description: "Track your growth daily.",
    icon: BarChart3,
    className: "md:col-span-1 md:row-span-1 bg-[#F7F7F5] dark:bg-[#252525] border-[#EAEAEA] dark:border-[#2F2F2F]",
  },
  {
    title: "Global Community",
    description: "Connect with 10k+ students.",
    icon: Globe,
    className: "md:col-span-1 md:row-span-1 bg-white dark:bg-[#191919] border-[#EAEAEA] dark:border-[#2F2F2F]",
  },
  {
    title: "Verified Resources",
    description: "Only the best materials.",
    icon: Shield,
    className: "md:col-span-2 md:row-span-1 bg-[#F7F7F5] dark:bg-[#252525] border-[#EAEAEA] dark:border-[#2F2F2F]",
    visual: (
      <div className="absolute right-4 bottom-0 w-32 h-20 bg-white dark:bg-[#191919] rounded-t-lg border-x border-t border-[#EAEAEA] dark:border-[#2F2F2F] p-2 space-y-1 overflow-hidden opacity-40">
        <div className="h-2 w-full bg-[#EAEAEA] dark:bg-[#3F3F3F] rounded-full" />
        <div className="h-2 w-3/4 bg-[#EAEAEA] dark:bg-[#3F3F3F] rounded-full" />
        <div className="h-2 w-full bg-[#EAEAEA] dark:bg-[#3F3F3F] rounded-full" />
      </div>
    )
  }
];

function BentoCard({ item, index }: { item: typeof bentoItems[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top } = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };

  const background = useTransform(
    [mouseX, mouseY],
    (latest: number[]) => `radial-gradient(350px circle at ${latest[0]}px ${latest[1]}px, rgba(47, 52, 55, 0.03), transparent 80%)`
  );

  const darkBackground = useTransform(
    [mouseX, mouseY],
    (latest: number[]) => `radial-gradient(350px circle at ${latest[0]}px ${latest[1]}px, rgba(255, 255, 255, 0.03), transparent 80%)`
  );

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`relative overflow-hidden rounded-2xl border p-8 flex flex-col justify-between group transition-all duration-300 hover:shadow-lg ${item.className}`}
    >
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none dark:hidden"
        style={{ background }}
      />
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none hidden dark:block"
        style={{ background: darkBackground }}
      />

      {item.visual}
      <div className="relative z-10">
        <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#191919] border border-[#EAEAEA] dark:border-[#2F2F2F] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
          <item.icon size={20} className="text-[#2F3437] dark:text-white" />
        </div>
        <h3 className="text-xl font-bold text-[#2F3437] dark:text-white mb-2">{item.title}</h3>
        <p className="text-[#787774] dark:text-[#919191] leading-relaxed max-w-[200px]">{item.description}</p>
      </div>
    </motion.div>
  );
}

export default function BentoGrid() {
  return (
    <section className="py-32 bg-white dark:bg-[#191919]">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-20">
          <h2 className="text-4xl font-bold text-[#2F3437] dark:text-white mb-6">Designed for depth. Built for speed.</h2>
          <p className="text-xl text-[#787774] dark:text-[#919191]">Every tool you need to master your technical preparation, organized in a beautiful, intuitive interface.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 h-[800px] md:h-[600px]">
          {bentoItems.map((item, index) => (
            <BentoCard key={index} item={item} index={index} />
          ))}
          
          {/* The "Long Scrollable Window" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 bg-[#F7F7F5] dark:bg-[#252525] border border-[#EAEAEA] dark:border-[#2F2F2F] rounded-2xl overflow-hidden flex flex-col group relative"
          >
             <div className="p-6 border-b border-[#EAEAEA] dark:border-[#2F2F2F] flex items-center justify-between bg-white dark:bg-[#191919]">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>
              <span className="text-xs font-bold text-[#787774] dark:text-[#919191] uppercase tracking-widest">Live Activity</span>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="bg-white dark:bg-[#191919] p-4 rounded-xl border border-[#EAEAEA] dark:border-[#2F2F2F] flex items-center gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500" style={{ animationDelay: `${i * 100}ms` }}>
                  <div className="w-10 h-10 rounded-full bg-[#F7F7F5] dark:bg-[#252525] flex items-center justify-center border border-[#EAEAEA] dark:border-[#2F2F2F]">
                    <Target size={18} className="text-[#2F3437] dark:text-white opacity-50" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <div className="h-3 w-24 bg-[#EAEAEA] dark:bg-[#3F3F3F] rounded" />
                      <div className="h-2 w-12 bg-[#EAEAEA] dark:bg-[#3F3F3F] rounded opacity-50" />
                    </div>
                    <div className="h-2 w-full bg-[#F7F7F5] dark:bg-[#252525] rounded" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
