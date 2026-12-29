import React, { useEffect, useRef } from "react";

export default function PetrolSatinBackground({ isDarkMode = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let w = window.innerWidth;
    let h = window.innerHeight;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    // Subtle micro-stardust particles drifting gently upward
    const stars = Array.from({ length: 40 }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.75 + (i % 3) * 0.55,
      vx: (i % 2 === 0 ? 1 : -1) * (0.05 + (i % 4) * 0.03),
      vy: -(0.09 + (i % 5) * 0.04),
      phase: Math.random() * Math.PI * 2,
    }));

    const rgba = (c, a) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a.toFixed(3)})`;

    let t = 0;
    const draw = () => {
      if (!reduced) t += 0.012;
      ctx.clearRect(0, 0, w, h);

      const mistPrimary = isDarkMode ? [68, 118, 150] : [31, 58, 77];
      const mistSecondary = isDarkMode ? [148, 178, 198] : [92, 128, 153];
      const mistTertiary = isDarkMode ? [44, 82, 108] : [125, 156, 178];
      const starColor = isDarkMode ? [205, 224, 238] : [31, 58, 77];

      // 1. Primary Satin Mist (Top-Right slow organic drift)
      const x1 = w * (0.75 + 0.12 * Math.cos(t * 0.38));
      const y1 = h * (0.24 + 0.13 * Math.sin(t * 0.31));
      const g1 = ctx.createRadialGradient(x1, y1, 12, x1, y1, Math.max(w, h) * 0.52);
      g1.addColorStop(0, rgba(mistPrimary, isDarkMode ? 0.22 : 0.11));
      g1.addColorStop(1, rgba(mistPrimary, 0));
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      // 2. Secondary Satin Mist (Bottom-Left counterbalance)
      const x2 = w * (0.22 + 0.12 * Math.sin(t * 0.29));
      const y2 = h * (0.76 + 0.12 * Math.cos(t * 0.25));
      const g2 = ctx.createRadialGradient(x2, y2, 12, x2, y2, Math.max(w, h) * 0.46);
      g2.addColorStop(0, rgba(mistSecondary, isDarkMode ? 0.13 : 0.09));
      g2.addColorStop(1, rgba(mistSecondary, 0));
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      // 3. Center-Left Gentle Petrol Undertone
      const x3 = w * (0.45 + 0.15 * Math.sin(t * 0.22 + 1.2));
      const y3 = h * (0.48 + 0.10 * Math.cos(t * 0.27));
      const g3 = ctx.createRadialGradient(x3, y3, 12, x3, y3, Math.max(w, h) * 0.40);
      g3.addColorStop(0, rgba(mistTertiary, isDarkMode ? 0.12 : 0.07));
      g3.addColorStop(1, rgba(mistTertiary, 0));
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, w, h);

      // 4. Micro-Stardust particles with soft breathing twinkle
      for (const s of stars) {
        if (!reduced) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.y < -8) {
            s.y = h + 8;
            s.x = Math.random() * w;
          }
          if (s.x < -8) s.x = w + 8;
          if (s.x > w + 8) s.x = -8;
        }
        const twinkle = 0.13 + 0.25 * (0.5 + 0.5 * Math.sin(t * 1.35 + s.phase));
        ctx.fillStyle = rgba(starColor, isDarkMode ? twinkle * 1.15 : twinkle * 0.78);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [isDarkMode]);

  const bgGradient = isDarkMode
    ? "linear-gradient(180deg, #080C10 0%, #0D151D 52%, #090E13 100%)"
    : "linear-gradient(180deg, #F5F8FA 0%, #EAF0F4 52%, #F4F7F9 100%)";

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none transition-colors duration-500"
      style={{ background: bgGradient }}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
