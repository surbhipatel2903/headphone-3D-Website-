"use client";

import { motion } from "framer-motion";

const products = [
  {
    id: "xm6",
    name: "WH-1000XM6",
    series: "The Flagship",
    description: "The new standard in silence. Featuring the dual V1 processor and carbon fiber drivers.",
    features: ["60H Battery", "Auto NC Optimizer", "Speak-to-Chat"],
    image: "/sequence/ezgif-frame-120.jpg", // Use a frame from the existing sequence
    accent: "from-blue-600/30",
    price: "$399.99",
    status: "New Release",
  },
  {
    id: "xm5",
    name: "WH-1000XM5",
    series: "The Industry Leader",
    description: "Multi-noise sensor technology and an ultra-comfortable lightweight design.",
    features: ["30H Battery", "Multipoint Connect", "Voice Assistant"],
    image: "/sequence/ezgif-frame-001.jpg", 
    accent: "from-zinc-600/20",
    price: "$349.99",
    status: "Best Seller",
  },
  {
    id: "wf6",
    name: "WF-1000XM6",
    series: "Truly Wireless",
    description: "Everything you love about the XM6, sized for your pocket. IPX4 water resistant.",
    features: ["24H Battery", "Qi Charging", "Spatial Audio"],
    image: "/sequence/ezgif-frame-060.jpg",
    accent: "from-cyan-600/30",
    price: "$299.99",
    status: "Coming Soon",
  },
];

export default function ProductLineup() {
  return (
    <section className="w-full py-32 px-8 lg:px-24 bg-[#050505] relative overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-sony-blue/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="font-monospace text-[10px] tracking-[0.4em] uppercase text-sony-blue mb-4 block">The Ecosystem</span>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">A legacy of sound.</h2>
            <p className="text-white/40 text-lg mt-6 leading-relaxed">
              Explore the award-winning 1000X series and find the perfect fit for your lifestyle.
            </p>
          </div>
          
          <button className="text-white font-bold border-b-2 border-sony-blue pb-1 hover:text-sony-blue transition-colors">
            Compare all models
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.8 }}
              className="glass-card rounded-[40px] overflow-hidden flex flex-col group cursor-pointer"
            >
              <div className={`relative h-64 bg-gradient-to-br ${product.accent} flex items-center justify-center p-12 overflow-hidden`}>
                {/* Product label */}
                <span className="absolute top-6 right-8 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-bold text-white/80 border border-white/10">
                  {product.status}
                </span>
                
                {/* Using sequence frames as decorative product shots since image generation failed */}
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 opacity-80"
                />
              </div>

              <div className="p-10 flex-grow flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-2">{product.series}</span>
                <h3 className="text-3xl font-black text-white mb-4">{product.name}</h3>
                <p className="text-white/50 mb-8 flex-grow leading-relaxed">
                  {product.description}
                </p>

                <div className="space-y-3 mb-10">
                  {product.features.map(f => (
                    <div key={f} className="flex items-center gap-3 text-sm text-white/70">
                      <div className="w-1.5 h-1.5 rounded-full bg-sony-blue" />
                      {f}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-8 border-t border-white/5">
                  <span className="text-2xl font-bold text-white">{product.price}</span>
                  <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
