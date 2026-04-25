"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Navigation() {
  const { scrollY } = useScroll();
  
  // Fade in after scrolling 50px
  const opacity = useTransform(scrollY, [0, 50, 100], [0, 0, 1]);
  // Subtle backdrop blur
  const backdropFilter = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(12px)"]);

  return (
    <motion.nav
      style={{ opacity, backdropFilter }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-black/40 border-b border-white/5"
    >
      <div className="text-xl font-bold tracking-tight text-white/90">
        WH‑1000XM6
      </div>

      <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-white/60">
        <a href="#overview" className="hover:text-white transition-colors">Overview</a>
        <a href="#technology" className="hover:text-white transition-colors">Technology</a>
        <a href="#noise-cancelling" className="hover:text-white transition-colors">Noise Cancelling</a>
        <a href="#specs" className="hover:text-white transition-colors">Specs</a>
      </div>

      <div>
        <button className="px-5 py-2 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-sony-blue to-sony-cyan opacity-90 hover:opacity-100 transition-opacity shadow-[0_0_15px_rgba(0,80,255,0.4)]">
          Experience
        </button>
      </div>
    </motion.nav>
  );
}
