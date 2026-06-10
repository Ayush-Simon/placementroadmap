"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { Sparkles, Target, Zap, Shield, Star, Rocket } from "lucide-react";

export const GridBackground = () => {
  const [dimensions, setDimensions] = useState({ width: 1200, height: 800 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 200 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  useEffect(() => {
    setDimensions({ width: window.innerWidth, height: window.innerHeight });
    
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates around center
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };

    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [mouseX, mouseY]);

  const floatingIcons = [
    { Icon: Sparkles, x: -300, y: -200, color: "text-blue-400", delay: 0, speed: 0.05 },
    { Icon: Target, x: 400, y: -150, color: "text-green-400", delay: 0.2, speed: 0.08 },
    { Icon: Zap, x: -350, y: 150, color: "text-yellow-400", delay: 0.4, speed: 0.06 },
    { Icon: Shield, x: 300, y: 250, color: "text-purple-400", delay: 0.6, speed: 0.04 },
    { Icon: Star, x: 0, y: -300, color: "text-orange-400", delay: 0.8, speed: 0.07 },
    { Icon: Rocket, x: 450, y: 100, color: "text-red-400", delay: 1.0, speed: 0.09 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.08] dark:opacity-[0.12]"
        style={{
          backgroundImage: `radial-gradient(#2F3437 0.5px, transparent 0.5px)`,
          backgroundSize: '32px 32px',
        }}
      />
      
      <motion.div
        className="absolute inset-0 z-0 dark:hidden"
        style={{
          background: useTransform(
            [mouseXSpring, mouseYSpring],
            (latest: number[]) => `radial-gradient(800px circle at ${latest[0] + dimensions.width / 2}px ${latest[1] + dimensions.height / 2}px, rgba(47, 52, 55, 0.04), transparent 70%)`
          ),
        }}
      />

      {/* Spotlight Glow - Dark Mode */}
      <motion.div
        className="absolute inset-0 z-0 hidden dark:block"
        style={{
          background: useTransform(
            [mouseXSpring, mouseYSpring],
            (latest: number[]) => `radial-gradient(800px circle at ${latest[0] + dimensions.width / 2}px ${latest[1] + dimensions.height / 2}px, rgba(255, 255, 255, 0.03), transparent 70%)`
          ),
        }}
      />

      {/* Floating Elements with Parallax */}
      <div className="absolute inset-0 flex items-center justify-center">
        {floatingIcons.map((item, index) => {
          const moveX = useTransform(mouseXSpring, (val) => val * item.speed + item.x);
          const moveY = useTransform(mouseYSpring, (val) => val * item.speed + item.y);

          return (
            <motion.div
              key={index}
              style={{
                x: moveX,
                y: moveY,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 0.4, scale: 1 }}
              transition={{ delay: item.delay, duration: 0.5 }}
              className={`absolute ${item.color} blur-[1px]`}
            >
              <item.Icon size={24 + index * 4} strokeWidth={1.5} />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

