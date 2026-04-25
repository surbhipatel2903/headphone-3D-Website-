"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface StoryBlockProps {
  headline: string;
  subheadline: React.ReactNode;
  alignment?: "left" | "center" | "right";
  className?: string;
  offsetStart?: string;
  offsetEnd?: string;
}

export default function StoryBlock({
  headline,
  subheadline,
  alignment = "center",
  className,
  offsetStart = "start end",
  offsetEnd = "end start",
}: StoryBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [offsetStart as any, offsetEnd as any],
  });

  // Fade in and shift Y as we scroll
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [0, 1, 1, 0]);
  const y       = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [40, 0, 0, -40]);

  const alignClass =
    alignment === "center"
      ? "items-center text-center justify-center"
      : alignment === "left"
      ? "items-start text-left justify-start"
      : "items-end text-right justify-end";

  return (
    <div
      ref={ref}
      className={cn(
        "w-full h-[100vh] flex flex-col pointer-events-none relative z-10 px-8 lg:px-24",
        alignClass,
        className
      )}
    >
      <motion.div
        style={{ opacity, y }}
        className={cn(
          "max-w-2xl glass-card p-10 md:p-14 rounded-[40px]",
          alignClass
        )}
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-8 leading-[1.1]">
          {headline}
        </h2>
        <div className="text-lg md:text-xl lg:text-2xl font-medium text-white/50 space-y-6 leading-relaxed">
          {subheadline}
        </div>
      </motion.div>
    </div>
  );
}
