import Navigation from "@/components/Navigation";
import CanvasSequence from "@/components/CanvasSequence";
import StoryBlock from "@/components/StoryBlock";
import FeatureBento from "@/components/FeatureBento";
import ProductLineup from "@/components/ProductLineup";

export default function Home() {
  return (
    <main className="relative bg-[#050505]">
      <Navigation />

      {/* ── Hero: Autoplay Canvas Sequence ── */}
      <CanvasSequence />

      {/* ── Deep Dive: Engineering & Audio ── */}
      <div className="relative z-10 w-full flex flex-col">

        {/* Engineering Deep Dive */}
        <StoryBlock
          alignment="left"
          headline="Precision-engineered for silence."
          subheadline={
            <>
              <p>Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.</p>
              <p>Every component is tuned for balance, power, and comfort—hour after hour.</p>
            </>
          }
        />

        {/* Technical Grid (New) */}
        <FeatureBento />

        {/* Noise Cancelling Story */}
        <StoryBlock
          alignment="right"
          headline="Adaptive noise cancelling, redefined."
          subheadline={
            <>
              <p>Multi-microphone array listens in every direction.</p>
              <p>Real-time noise analysis adjusts to your environment.</p>
              <p>Your music stays pure—planes, trains, and crowds fade away.</p>
            </>
          }
        />

        {/* Product ecosystem showcase (New) */}
        <ProductLineup />

        {/* Final Product Story */}
        <StoryBlock
          alignment="left"
          headline="Immersive, lifelike sound."
          className="lg:ml-[10%]"
          subheadline={
            <>
              <p>High-performance drivers unlock detail, depth, and texture in every track.</p>
              <p>AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.</p>
            </>
          }
        />

        {/* Final Call to Action */}
        <StoryBlock
          alignment="center"
          headline="Hear everything. Feel nothing else."
          className="mb-24"
          subheadline={
            <div className="flex flex-col items-center">
              <p className="mb-10 text-white/40">WH‑1000XM6. Designed for focus, crafted for comfort.</p>
              <div className="flex flex-col sm:flex-row items-center gap-6 pointer-events-auto">
                <button className="px-10 py-5 text-lg font-bold text-white glass-card rounded-full hover:bg-white/10 transition-all">
                  See full specs
                </button>
                <button className="px-10 py-5 text-lg font-bold text-white rounded-full bg-gradient-to-r from-sony-blue to-sony-cyan shadow-[0_0_30px_rgba(0,80,255,0.4)] hover:shadow-[0_0_50px_rgba(0,80,255,0.6)] transition-all transform hover:-translate-y-1">
                  Experience WH‑1000XM6
                </button>
              </div>
            </div>
          }
        />
      </div>

      {/* Footer Branding */}
      <footer className="py-20 px-8 lg:px-24 border-t border-white/5 flex flex-col items-center gap-8">
        <span className="font-monospace text-[10px] tracking-[1em] uppercase text-white/20">Sony</span>
        <div className="flex gap-12 text-[10px] uppercase tracking-widest font-bold text-white/30">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
        </div>
      </footer>
    </main>
  );
}
