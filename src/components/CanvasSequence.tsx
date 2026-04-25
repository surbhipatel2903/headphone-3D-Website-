"use client";

import { useEffect, useRef, useState } from "react";

const FRAME_COUNT    = 120;
const FPS            = 30;
const FRAME_INTERVAL = 1000 / FPS; // ~33.3 ms

export default function CanvasSequence() {
  const canvasRef   = useRef<HTMLCanvasElement>(null);
  const rafRef      = useRef<number>(0);
  const frameRef    = useRef(0);
  const lastTimeRef = useRef(0);

  const [images, setImages]           = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady]         = useState(false);

  // ── Preload all 232 frames in parallel ──────────────────────────────────────
  useEffect(() => {
    let isMounted = true;
    const loadedImages: HTMLImageElement[] = new Array(FRAME_COUNT);
    let count = 0;
    console.log(`Starting preload of ${FRAME_COUNT} frames...`);
    const promises = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const paddedIndex = (i + 1).toString().padStart(3, "0");
      const src = `/sequence/ezgif-frame-${paddedIndex}.jpg`;
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.src = src;
        img.onload = () => {
          if (!isMounted) return resolve();
          loadedImages[i] = img;
          const newCount = ++count;
          setLoadedCount(newCount);
          if (newCount % 20 === 0) console.log(`Loaded ${newCount}/${FRAME_COUNT} frames`);
          resolve();
        };
        img.onerror = () => {
          console.error(`Failed to load frame: ${src}`);
          setLoadedCount(++count);
          resolve();
        };
      });
    });

    Promise.all(promises).then(() => {
      console.log("All frame preload attempts finished.");
      if (isMounted) {
        setImages(loadedImages);
        setIsReady(true);
      }
    });

    return () => { isMounted = false; };
  }, []);

  // ── Fullscreen canvas sizing + RAF autoplay loop ─────────────────────────────
  useEffect(() => {
    if (!isReady || images.length === 0) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // ── Size canvas to fill the full viewport at physical-pixel resolution ──
    const setSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w   = window.innerWidth;
      const h   = window.innerHeight;

      // Buffer = physical pixels (e.g. 3840×2160 on 2× retina)
      canvas.width  = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      // CSS stays at logical pixels so the high-res buffer compresses = sharp
      canvas.style.width  = `${w}px`;
      canvas.style.height = `${h}px`;
    };

    // ── Draw one frame — contain fit (whole frame visible, no crop) ─────────
    const drawFrame = (img: HTMLImageElement) => {
      const dpr  = window.devicePixelRatio || 1;

      // Re-apply transform fresh every draw — prevents drift after canvas resize
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // Logical (CSS) dimensions
      const logW = canvas.width  / dpr;
      const logH = canvas.height / dpr;

      // object-fit: contain — scale so the WHOLE frame fits, no cropping
      // Math.min  →  the smaller ratio wins, so neither axis overflows
      const hRatio = logW / img.naturalWidth;
      const vRatio = logH / img.naturalHeight;
      const ratio  = Math.min(hRatio, vRatio);

      const dw = img.naturalWidth  * ratio;   // destination width
      const dh = img.naturalHeight * ratio;   // destination height
      const dx = (logW - dw) / 2;             // center horizontally
      const dy = (logH - dh) / 2;             // center vertically

      // Fill background so letterbox areas are clean black
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, logW, logH);

      // Draw at full source resolution — 0 downsampling
      ctx.drawImage(
        img,
        0, 0, img.naturalWidth, img.naturalHeight, // 100% source
        dx, dy, dw, dh                             // contain-fitted output
      );
    };

    // ── Resize handler — re-sizes and repaints the current frame ───────────
    const handleResize = () => {
      setSize();
      const img = images[frameRef.current];
      if (img?.complete) drawFrame(img);
    };

    window.addEventListener("resize", handleResize);
    setSize();

    // Draw the very first frame immediately (no blank flash)
    if (images[0]?.complete) drawFrame(images[0]);

    // ── RAF loop throttled to FPS ──────────────────────────────────────────
    const loop = (timestamp: number) => {
      if (lastTimeRef.current === 0) lastTimeRef.current = timestamp;
      const elapsed = timestamp - lastTimeRef.current;

      if (elapsed >= FRAME_INTERVAL) {
        lastTimeRef.current = timestamp - (elapsed % FRAME_INTERVAL);
        frameRef.current    = (frameRef.current + 1) % FRAME_COUNT;
        const img = images[frameRef.current];
        if (img?.complete) drawFrame(img);
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", handleResize);
      lastTimeRef.current = 0;
      frameRef.current    = 0;
    };
  }, [isReady, images]);

  const pct = Math.round((loadedCount / FRAME_COUNT) * 100);

  return (
    <section
      style={{
        position: "relative",
        width:    "100vw",
        height:   "100vh",
        overflow: "hidden",
        background: "#050505",
      }}
    >
      {/* Loading overlay */}
      {!isReady && (
        <div style={{
          position:       "absolute",
          inset:          0,
          display:        "flex",
          flexDirection:  "column",
          alignItems:     "center",
          justifyContent: "center",
          background:     "#050505",
          zIndex:         10,
        }}>
          <span style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.35em", textTransform: "uppercase", color: "rgba(255,255,255,0.35)", marginBottom: 20 }}>
            Loading {pct}%
          </span>
          <div style={{ width: 200, height: 1, background: "rgba(255,255,255,0.06)", borderRadius: 1, overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", inset: 0, width: `${pct}%`, background: "#0050FF", boxShadow: "0 0 12px #0050FF", transition: "width 0.2s ease" }} />
          </div>
          <span style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: "0.2em", color: "rgba(255,255,255,0.2)", marginTop: 12 }}>
            {loadedCount} / {FRAME_COUNT} frames
          </span>
        </div>
      )}

      {/* Fullscreen canvas */}
      <canvas
        ref={canvasRef}
        style={{ display: isReady ? "block" : "none", position: "absolute", top: 0, left: 0 }}
      />

      {/* Dark gradient vignette — gives text legibility over the canvas */}
      {isReady && (
        <div style={{
          position:   "absolute",
          inset:      0,
          background: "linear-gradient(to bottom, rgba(5,5,5,0.55) 0%, transparent 35%, transparent 60%, rgba(5,5,5,0.75) 100%)",
          pointerEvents: "none",
        }} />
      )}

      {/* Top bar */}
      {isReady && (
        <div style={{
          position:      "absolute",
          top:           0,
          left:          0,
          right:         0,
          padding:       "28px 40px",
          display:       "flex",
          alignItems:    "center",
          justifyContent:"space-between",
          pointerEvents: "none",
          zIndex:        5,
        }}>
          <span style={{ fontFamily: "monospace", fontSize: 11, letterSpacing: "0.35em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
            Sony
          </span>
          <span style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: "0.2em", color: "rgba(255,255,255,0.25)", textTransform: "uppercase" }}>
            WH-1000XM6 · Engineering Series
          </span>
        </div>
      )}

      {/* Bottom-left: product name + headline */}
      {isReady && (
        <div style={{
          position:      "absolute",
          bottom:        48,
          left:          48,
          pointerEvents: "none",
          zIndex:        5,
        }}>
          <p style={{ margin: 0, fontFamily: "monospace", fontSize: 10, letterSpacing: "0.35em", textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginBottom: 10 }}>
            New · 2025
          </p>
          <h1 style={{ margin: 0, fontSize: "clamp(32px, 5vw, 64px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.02em", color: "#fff" }}>
            WH‑1000XM6
          </h1>
          <p style={{ margin: "10px 0 0", fontSize: "clamp(14px, 1.5vw, 18px)", color: "rgba(255,255,255,0.55)", fontWeight: 300, letterSpacing: "0.01em" }}>
            Silence, perfected.
          </p>
        </div>
      )}

      {/* Bottom-right: scroll indicator */}
      {isReady && (
        <div style={{
          position:      "absolute",
          bottom:        48,
          right:         48,
          display:       "flex",
          flexDirection: "column",
          alignItems:    "center",
          gap:           8,
          pointerEvents: "none",
          zIndex:        5,
        }}>
          <span style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: "0.25em", color: "rgba(255,255,255,0.25)", textTransform: "uppercase" }}>Scroll</span>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)" }} />
        </div>
      )}
    </section>
  );
}
