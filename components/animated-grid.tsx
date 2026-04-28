"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function AnimatedGrid() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-white dark:bg-background pointer-events-none transition-colors duration-500">
      {/* Floating Animated Gradients */}
      <motion.div
        animate={{
          x: [0, 100, -100, 0],
          y: [0, -100, 100, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
          repeatType: "reverse",
        }}
        className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-sky-200/30 dark:bg-sky-500/10 rounded-full blur-[100px]"
      />

      <motion.div
        animate={{
          x: [0, -100, 100, 0],
          y: [0, 100, -100, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
          repeatType: "reverse",
        }}
        className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-purple-200/30 dark:bg-purple-500/10 rounded-full blur-[100px]"
      />

      <motion.div
        animate={{
          x: [-50, 50, -50],
          y: [50, -50, 50],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
          repeatType: "reverse",
        }}
        className="absolute bottom-1/4 left-1/2 w-[700px] h-[500px] bg-emerald-100/25 dark:bg-emerald-500/10 rounded-full blur-[120px]"
      />

      {/* SVG Grid Pattern Overlay - Fixed Full Screen */}
      <div
        className="absolute inset-0 z-0 opacity-100"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--grid-color) 1px, transparent 1px),
            linear-gradient(to bottom, var(--grid-color) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />
    </div>
  );
}
