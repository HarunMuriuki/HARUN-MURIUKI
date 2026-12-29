"use client";

import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/* ---------- content ---------- */

const EMAIL = "harunnjihia455@gmail.com";

const roles = [
  "AI ENGINEER",
  "FINACLE ENGINEER",
  "FULL-STACK BUILDER",
  "GRAPH RAG BUILDER",
];

const tickerWords = [
  "FINACLE", "RAG", "NEO4J", "KAFKA", "DEBEZIUM", "OLLAMA",
  "QDRANT", "FASTAPI", "NEXT.JS", "ORACLE PL/SQL", "GO", "DOCKER",
];

const stickers = [
  { label: "FINACLE", cls: "bg-coral text-ink", l: "6%", t: "8%", r: -6 },
  { label: "RAG", cls: "bg-sun text-ink", l: "62%", t: "6%", r: 5 },
  { label: "NEO4J", cls: "bg-cobalt text-paper", l: "62%", t: "44%", r: -4 },
  { label: "ORACLE PL/SQL", cls: "bg-paper text-ink", l: "4%", t: "78%", r: 4 },
  { label: "KAFKA", cls: "bg-moss text-paper", l: "56%", t: "84%", r: -7 },
  { label: "OLLAMA", cls: "bg-sun text-ink", l: "2%", t: "44%", r: 7 },
  { label: "NEXT.JS", cls: "bg-paper text-ink", l: "34%", t: "2%", r: -3 },
];

/* ---------- helpers (local to the hero) ---------- */

function useTypewriter(words: string[], speed = 60, hold = 1500) {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0;
    let j = 0;
    let deleting = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = words[i];
      if (!deleting) {
        j++;
        setText(word.slice(0, j));
        if (j === word.length) {
          deleting = true;
          t = setTimeout(tick, hold);
          return;
        }
      } else {
        j--;
        setText(word.slice(0, j));
        if (j === 0) {
          deleting = false;
          i = (i + 1) % words.length;
        }
      }
      t = setTimeout(tick, deleting ? 30 : speed);
    };
    t = setTimeout(tick, 600);
    return () => clearTimeout(t);
  }, [words, speed, hold]);
  return text;
}

function Letters({ text }: { text: string }) {
  return (
    <>
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          className="inline-block cursor-default"
          whileHover={{ y: -10, color: "#ff5a36" }}
          transition={{ type: "spring", stiffness: 400, damping: 12 }}
        >
          {c}
        </motion.span>
      ))}
    </>
  );
}

function Ticker() {
  const reduce = useReducedMotion();
  const row = [...tickerWords, ...tickerWords];
  return (
    <div className="relative z-10 overflow-hidden border-y-2 border-paper/20 bg-coral py-2 text-ink">
      <motion.div
        className="flex w-max whitespace-nowrap font-display text-lg sm:text-2xl"
        animate={reduce ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 30, ease: "linear", repeat: Infinity }}
      >
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8 pr-8">
            {w}
            <span>✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function DragSticker({
  label,
  cls,
  l,
  t,
  r,
  delay,
  constraints,
}: {
  label: string;
  cls: string;
  l: string;
  t: string;
  r: number;
  delay: number;
  constraints: RefObject<HTMLElement | null>;
}) {
  return (
    <motion.div
      drag
      dragConstraints={constraints}
      dragElastic={0.2}
      dragMomentum={false}
      whileDrag={{ scale: 1.12, zIndex: 50, rotate: 0 }}
      whileHover={{ scale: 1.06 }}
      initial={{ opacity: 0, scale: 0.6, rotate: r }}
      animate={{ opacity: 1, scale: 1, rotate: r }}
      transition={{ delay, type: "spring", stiffness: 260, damping: 18 }}
      style={{ left: l, top: t }}
      className={`card-drag riso-shadow-sm absolute z-20 select-none border-2 border-ink px-4 py-2 font-display text-xs uppercase tracking-[0.12em] outline outline-1 outline-offset-[-5px] outline-ink/25 sm:text-sm ${cls}`}
    >
      {label}
    </motion.div>
  );
}

function PhotoDragCard({
  rotate,
  constraints,
}: {
  rotate: number;
  constraints: RefObject<HTMLElement | null>;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rX = useSpring(useTransform(y, [-60, 60], [10, -10]), {
    stiffness: 200,
    damping: 18,
  });
  const rY = useSpring(useTransform(x, [-60, 60], [-10, 10]), {
    stiffness: 200,
    damping: 18,
  });
  const [size, setSize] = useState({ w: 176, h: 280 });
  const startResize = useRef<{ x: number; y: number; w: number; h: number } | null>(null);

  function onResizePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.stopPropagation();
    startResize.current = { x: e.clientX, y: e.clientY, w: size.w, h: size.h };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }
  function onResizePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!startResize.current) return;
    e.stopPropagation();
    const { x: sx, y: sy, w, h } = startResize.current;
    setSize({
      w: Math.max(140, Math.min(320, w + (e.clientX - sx))),
      h: Math.max(200, Math.min(520, h + (e.clientY - sy))),
    });
  }
  function onResizePointerUp() {
    startResize.current = null;
  }
  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }
  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      drag
      dragConstraints={constraints}
      dragElastic={0.2}
      dragMomentum={false}
      whileDrag={{ scale: 1.06, zIndex: 50 }}
      whileHover={{ scale: 1.03 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: 40, rotate }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ delay: 0.25, duration: 0.5, ease: "easeOut" }}
      style={{
        width: size.w,
        rotateX: rX,
        rotateY: rY,
        transformPerspective: 900,
      }}
      className="card-drag riso-shadow-ink relative z-10 select-none border-2 border-ink bg-paper bg-gradient-to-br from-lime-900 via-emerald-300 to-green-300 p-4"
    >
      <div className="flex items-center justify-between font-body text-xs font-medium text-ink/60">
        <span>PORTRAIT</span>
        <span>↗</span>
      </div>
      <div className="mt-2 w-full bg-paper p-[3px]">
        {/* Swap for: <img src="/me.jpg" alt="Harun Njihia" className="h-40 w-full object-cover" /> */}
        <div className="grid h-40 w-full place-items-center border border-dashed border-ink/60 bg-paper/40">
          <span className="font-display text-lg text-ink/50">YOUR FACE HERE</span>
        </div>
      </div>
      <div className="mt-2 bg-black p-2 text-paper">
        <div className="font-display text-base leading-none">HARUN MURIUKI</div>
        <div className="mt-1 font-body text-[11px] text-paper/80">
          Finacle · Full-stack · Applied AI
        </div>
      </div>
      <div
        role="slider"
        aria-label="Resize photo card"
        onPointerDown={onResizePointerDown}
        onPointerMove={onResizePointerMove}
        onPointerUp={onResizePointerUp}
        onDoubleClick={() => setSize({ w: 176, h: 280 })}
        className="absolute bottom-2 right-2 grid h-6 w-6 cursor-nwse-resize place-items-center border-2 border-ink bg-sun font-display text-xs leading-none"
        title="drag to resize · double-click to reset"
      >
        ⤡
      </div>
    </motion.div>
  );
}

/* ---------- section ---------- */

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const typed = useTypewriter(roles);

  return (
    <>
      <section
        id="top"
        ref={heroRef}
        className="relative z-10 grid min-h-[100svh] items-center gap-6 overflow-hidden px-5 pb-20 pt-16 sm:px-10 lg:grid-cols-[1.25fr_1fr] lg:px-14"
      >
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 border border-paper/30 bg-black/50 px-3 py-1 font-body text-[11px] text-paper/70">
            <span className="h-2 w-2 animate-pulse bg-coral" />
            OPEN TO AI ENGINEERING ROLES · NAIROBI
          </span>

          <h1
            className="mt-5 font-black uppercase leading-[0.86] tracking-tight"
            style={{ fontSize: "clamp(3.5rem, 11vw, 7rem)" }}
          >
                        <Letters text="HARUN" />
            <br />
            <Letters text="MURIUKI" />
          </h1>

          <p className="mt-5 font-body text-lg text-coral sm:text-2xl">
            &gt; {typed}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.9, repeat: Infinity }}
            >
              ▍
            </motion.span>
          </p>

          <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-paper/75 sm:text-base">
            I build LLM-powered systems (RAG, semantic search, graph analytics)
            that run on real banking data and production constraints.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 font-display text-base sm:text-lg">
            <a
              href="#projects"
              className="riso-shadow-sm border-2 border-paper bg-sun px-4 py-2 text-ink transition-transform hover:-translate-y-0.5"
            >
              SEE THE WORK ↓
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="riso-shadow-sm border-2 border-paper bg-paper px-4 py-2 text-ink transition-transform hover:-translate-y-0.5"
            >
              SAY HELLO
            </a>
          </div>
        </div>

        {/* draggable field */}
        <div className="relative h-[430px] sm:h-[500px] lg:h-[580px]">
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <PhotoDragCard rotate={-3} constraints={heroRef} />
          </div>
          {stickers.map((s, i) => (
            <DragSticker
              key={s.label}
              {...s}
              delay={0.4 + i * 0.08}
              constraints={heroRef}
            />
          ))}
        </div>

        <div className="pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 font-body text-[11px] text-paper/40 sm:block">
          drag the cards · scroll ↓
        </div>
      </section>

      <Ticker />
    </>
  );
}
