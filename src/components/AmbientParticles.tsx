"use client";

import { useEffect, useRef } from "react";

export function AmbientParticles({ paused = false }: { paused?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let running = true;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = window.innerWidth < 768 ? 22 : 52;
    const dots = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 0.9 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.12 - Math.random() * 0.25,
      a: 0.2 + Math.random() * 0.45,
      color: Math.random() > 0.78 ? "#FFC83D" : "#3EE6D3",
    }));

    const onVis = () => {
      running = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    const draw = () => {
      if (running) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const d of dots) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.y < -6) d.y = canvas.height + 6;
          if (d.x < -6) d.x = canvas.width + 6;
          if (d.x > canvas.width + 6) d.x = -6;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fillStyle = d.color;
          ctx.globalAlpha = d.a;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [paused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
    />
  );
}
