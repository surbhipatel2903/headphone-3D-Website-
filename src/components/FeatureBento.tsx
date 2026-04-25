"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "V1 Integrated Processor",
    description: "Specially developed by Sony, the V1 unlocks the full potential of our noise cancelling technology.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M9 9h6v6H9z" />
        <path d="M15 2v2M9 2v2M20 15h2M20 9h2M9 20v2M15 20v2M2 9h2M2 15h2" />
      </svg>
    ),
    color: "from-blue-500/20 to-cyan-500/10",
  },
  {
    title: "60-Hour Battery Life",
    description: "Industry-leading stamina for the longest trips. Just 10 minutes of charging gives you 5 hours of playback.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 10H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h11" />
        <path d="M17 7c0-1.1.9-2 2-2h1c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2h-1c-1.1 0-2-.9-2-2V7Z" />
        <line x1="6" y1="14" x2="6" y2="14" />
        <line x1="10" y1="14" x2="10" y2="14" />
        <line x1="14" y1="14" x2="14" y2="14" />
      </svg>
    ),
    color: "from-emerald-500/20 to-teal-500/10",
  },
  {
    title: "40mm Carbon Fiber Drivers",
    description: "Lightweight and rigid carbon fiber domes deliver incredible detail across all frequencies.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
    color: "from-purple-500/20 to-pink-500/10",
  },
  {
    title: "High-Res Audio Wireless",
    description: "LDAC transmits three times more data than standard Bluetooth for an uncompromising experience.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2" />
        <path d="M9 9l3 3-3 3" />
        <path d="M15 12h-3" />
      </svg>
    ),
    color: "from-orange-500/20 to-yellow-500/10",
  },
];

export default function FeatureBento() {
  return (
    <section className="w-full py-24 px-8 lg:px-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Technical precision.</h2>
          <p className="text-white/40 text-lg max-w-2xl">
            Experience the culmination of decades of audio engineering excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="glass-card p-8 rounded-[32px] group hover:border-white/20 transition-colors"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-white/40 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
