"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

// 0 = invisible, 1 = default, 2 = loud. Tune this one number.
const INTENSITY = 1;
const RGB = "255,90,54"; // red-orange

type GNode = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  flag: boolean;
  ph: number;
};

export default function GraphField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let raf = 0;
    let nodes: GNode[] = [];

    const build = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round(Math.min(95, Math.max(26, (w * h) / 20000)));

      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1.4 + Math.random() * 1.8,
        flag: i % 9 === 0,
        ph: Math.random() * 6.28,
      }));
    };

    const frame = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const L = w < 640 ? 105 : 150;

      for (const n of nodes) {
        const dx = n.x - mouse.x;
        const dy = n.y - mouse.y;
        const d2 = dx * dx + dy * dy;

        if (d2 < 130 * 130 && d2 > 1) {
          const d = Math.sqrt(d2);
          const f = (130 - d) / 130;
          n.vx += (dx / d) * f * 0.12;
          n.vy += (dy / d) * f * 0.12;
        }

        n.vx = n.vx * 0.985 + (Math.random() - 0.5) * 0.012;
        n.vy = n.vy * 0.985 + (Math.random() - 0.5) * 0.012;

        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > w) {
          n.vx *= -1;
          n.x = Math.min(w, Math.max(0, n.x));
        }

        if (n.y < 0 || n.y > h) {
          n.vy *= -1;
          n.y = Math.min(h, Math.max(0, n.y));
        }
      }

      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;

          if (d2 < L * L) {
            const o = 1 - Math.sqrt(d2) / L;
            const hot = a.flag || b.flag;
            const alpha = o * (hot ? 0.16 : 0.08) * INTENSITY;

            ctx.strokeStyle = `rgba(${RGB},${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const mx = a.x - mouse.x;
        const my = a.y - mouse.y;
        const md = Math.sqrt(mx * mx + my * my);

        if (md < 190) {
          ctx.strokeStyle = `rgba(${RGB},${(1 - md / 190) * 0.2 * INTENSITY})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      for (const n of nodes) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(${RGB},${(n.flag ? 0.4 : 0.22) * INTENSITY})`;
        ctx.arc(n.x, n.y, n.r, 0, 6.283);
        ctx.fill();

        if (n.flag) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${RGB},${0.14 * INTENSITY})`;
          ctx.arc(n.x, n.y, n.r + 4 + Math.sin(t / 400 + n.ph) * 3, 0, 6.283);
          ctx.stroke();
        }
      }

      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    let lastW = window.innerWidth;

    const onResize = () => {
      if (window.innerWidth !== lastW) {
        lastW = window.innerWidth;
        build();
        if (reduce) frame(0);
      }
    };

    build();
    frame(0);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onLeave);
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onLeave);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [reduce]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}