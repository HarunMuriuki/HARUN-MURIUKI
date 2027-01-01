"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { RefObject } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

const roles = [
  "CORE BANKING ENGINEER",
  "FINACLE ENGINEER",
  "APPLIED AI & GRAPH ENGINEER",
  "FULL-STACK DEVELOPER",
];

const stickers = [
  { label: "Finacle", cls: "bg-coral text-night", r: -3 },
  { label: "Oracle PL/SQL", cls: "bg-paper text-night", r: 2 },
  { label: "GraphRAG", cls: "bg-sun text-night", r: -2 },
  { label: "Neo4j", cls: "bg-cobalt text-paper", r: 3 },
  { label: "Kafka", cls: "bg-moss text-night", r: 2 },
  { label: "Ollama", cls: "bg-sun text-night", r: -2 },
  { label: "Spring Boot", cls: "bg-paper text-night", r: 3 },
  { label: "Next.js", cls: "bg-coral text-night", r: -3 },
];

// One variable controls the circular arrangement.
// Radius is a fraction of the field's shorter side, so the orbit fits any
// screen. Slots are generated evenly for whatever number of stickers exists.
const ORBIT_RADIUS_RATIO = 0.5;

function buildOrbitSlots(count: number, w: number, h: number) {
  if (count === 0 || w === 0 || h === 0) return [];
  const cx = w / 2;
  const cy = h / 2;
  const radius = Math.min(w, h) * ORBIT_RADIUS_RATIO;
  // Offset by half a step so, for even counts, stickers avoid sitting dead
  // centre-top or centre-bottom behind the profile card.
  const step = (Math.PI * 2) / count;
  const start = -Math.PI / 2 + step / 2;
  return Array.from({ length: count }, (_, i) => {
    const angle = start + i * step;
    return {
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  });
}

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
      t = setTimeout(tick, deleting ? 28 : speed);
    };
    t = setTimeout(tick, 500);
    return () => clearTimeout(t);
  }, [words, speed, hold]);
  return text;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

function Sticker({
  label,
  cls,
  r,
  index,
  slotIndex,
  slot,
  slots,
  fieldSize,
  fieldRef,
  reduce,
  onAssign,
}: {
  label: string;
  cls: string;
  r: number;
  index: number;
  slotIndex: number;
  slot: { x: number; y: number };
  slots: { x: number; y: number }[];
  fieldSize: { w: number; h: number };
  fieldRef: RefObject<HTMLDivElement | null>;
  reduce: boolean | null;
  onAssign: (stickerIndex: number, targetSlot: number) => void;
}) {
  const elRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sizeRef = useRef({ w: 90, h: 30 });
  const dragRef = useRef<{ id: number; offX: number; offY: number } | null>(
    null,
  );
  const [dragging, setDragging] = useState(false);
  const [ready, setReady] = useState(false);

  const targetLeft = (s: { x: number; y: number }) => {
    const { w, h } = sizeRef.current;
    return {
      left: clamp(s.x - w / 2, 0, fieldSize.w - w),
      top: clamp(s.y - h / 2, 0, fieldSize.h - h),
    };
  };

  // Measure once, then place on the slot whenever the field resizes.
  useEffect(() => {
    const el = elRef.current;
    if (!el || !fieldSize.w || !fieldSize.h) return;
    sizeRef.current = { w: el.offsetWidth, h: el.offsetHeight };
    const t = targetLeft(slot);
    x.set(t.left);
    y.set(t.top);
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fieldSize.w, fieldSize.h]);

  // Slot swaps and drops spring to the assigned slot.
  useEffect(() => {
    if (!ready || dragging || !fieldSize.w) return;
    const t = targetLeft(slot);
    const opts = reduce
      ? { duration: 0 }
      : { type: "spring" as const, stiffness: 300, damping: 24 };
    animate(x, t.left, opts);
    animate(y, t.top, opts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slot.x, slot.y, ready, dragging, fieldSize.w, fieldSize.h, reduce]);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const field = fieldRef.current?.getBoundingClientRect();
    if (!field) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    x.stop();
    y.stop();
    dragRef.current = {
      id: e.pointerId,
      offX: e.clientX - (field.left + x.get()),
      offY: e.clientY - (field.top + y.get()),
    };
    setDragging(true);
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    const field = fieldRef.current?.getBoundingClientRect();
    if (!field) return;
    const { w, h } = sizeRef.current;
    x.set(clamp(e.clientX - field.left - d.offX, 0, field.width - w));
    y.set(clamp(e.clientY - field.top - d.offY, 0, field.height - h));
  }

  function endDrag(e: React.PointerEvent<HTMLDivElement>) {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    dragRef.current = null;
    setDragging(false);

    const { w, h } = sizeRef.current;
    const cx = x.get() + w / 2;
    const cy = y.get() + h / 2;

    // Pick the nearest point on the orbit by squared distance from the sticker centre.
    let target = slotIndex;
    let best = Infinity;
    slots.forEach((s, i) => {
      const dx = s.x - cx;
      const dy = s.y - cy;
      const dist = dx * dx + dy * dy;
      if (dist < best) {
        best = dist;
        target = i;
      }
    });

    onAssign(index, target);
    const chosen = slots[target];
    if (!chosen) return;
    const t = targetLeft(chosen);
    const opts = reduce
      ? { duration: 0 }
      : { type: "spring" as const, stiffness: 260, damping: 22 };
    animate(x, t.left, opts);
    animate(y, t.top, opts);
  }

  return (
    <motion.div
      ref={elRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      style={{
        x,
        y,
        rotate: dragging ? 0 : r,
        scale: dragging ? 1.08 : 1,
        zIndex: dragging ? 45 : 20,
        opacity: ready ? 1 : 0,
      }}
      className={`card-drag absolute left-0 top-0 rounded-sm border border-night px-3 py-1.5 font-sans text-[11px] font-semibold tracking-wide shadow-[3px_3px_0_rgba(237,234,228,0.22)] sm:text-xs ${
        dragging ? "ring-1 ring-paper/50" : "transition-opacity duration-300"
      } ${cls}`}
    >
      {label}
    </motion.div>
  );
}

function IdCard({
  constraints,
}: {
  constraints: RefObject<HTMLDivElement | null>;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reduce = useReducedMotion();
  const rX = useSpring(useTransform(y, [-70, 70], [10, -10]), {
    stiffness: 200,
    damping: 18,
  });
  const rY = useSpring(useTransform(x, [-70, 70], [-10, 10]), {
    stiffness: 200,
    damping: 18,
  });

  function move(e: React.MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }
  function leave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      drag
      dragConstraints={constraints}
      dragElastic={0.4}
      dragMomentum={false}
      whileDrag={{ scale: 1.05, zIndex: 50 }}
      whileHover={{ scale: 1.02 }}
      onMouseMove={move}
      onMouseLeave={leave}
      initial={{ opacity: 0, y: 36, rotate: -3 }}
      animate={{ opacity: 1, y: 0, rotate: -3 }}
      transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        rotateX: rX,
        rotateY: rY,
        transformPerspective: 900,
      }}
      className="card-drag relative z-10 w-[178px] rounded-md border border-paper/25 bg-panel p-3 shadow-[6px_6px_0_rgba(237,234,228,0.16)] sm:w-[230px] sm:p-4"
    >
      <div className="flex items-center justify-between text-[11px] text-paper/45">
        <span>Profile</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-moss" />
          Nairobi, Kenya
        </span>
      </div>

      <div className="mt-3 grid h-20 place-items-center border border-paper/15 bg-night sm:h-28">
        {/* <span className="font-cinzel text-5xl leading-none text-paper sm:text-6xl">HM</span> */}
        <img
          src="/images/hnImage_Upld2.jpg"
          alt="Harun Muriuki logo"
          className="h-full w-full object-contain"
        />
      </div>

      <div className="mt-3">
        <div className="font-cinzel text-small leading-none text-black sm:text-xl">
          HM
        </div>
        <div className="mt-1.5 text-[11px] leading-relaxed text-paper/55 sm:text-[12px]">
          Finacle Engineer &amp; Software Developer
          <br />
          E&amp;M Technology House
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-paper/10 pt-3 text-[11px]">
        <span className="text-paper/45">
          Core banking, applied AI, graph systems
        </span>
        <span className="text-coral">Drag</span>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const fieldRef = useRef<HTMLDivElement>(null);
  const typed = useTypewriter(roles);
  const reduce = useReducedMotion();
  const [started, setStarted] = useState(false);
  const [fieldSize, setFieldSize] = useState({ w: 0, h: 0 });
  // slotOf[stickerIndex] = slot index. Starts in order around the orbit.
  const [slotOf, setSlotOf] = useState<number[]>(() =>
    stickers.map((_, i) => i),
  );
  const orbitSlots = useMemo(
    () => buildOrbitSlots(stickers.length, fieldSize.w, fieldSize.h),
    [fieldSize],
  );

  useEffect(() => {
    const id = setTimeout(() => setStarted(true), 40);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const el = fieldRef.current;
    if (!el) return;
    const measure = () =>
      setFieldSize({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  function assignSticker(stickerIndex: number, targetSlot: number) {
    setSlotOf((prev) => {
      if (prev[stickerIndex] === targetSlot) return prev;
      const fromSlot = prev[stickerIndex];
      const occupant = prev.findIndex((s) => s === targetSlot);
      const next = [...prev];
      next[stickerIndex] = targetSlot;
      if (occupant !== -1 && occupant !== stickerIndex) {
        next[occupant] = fromSlot;
      }
      return next;
    });
  }

  return (
    <section
      id="top"
      className="relative z-10 mx-auto grid min-h-[calc(100svh-61px)] max-w-7xl items-center gap-8 overflow-hidden px-5 py-10 sm:gap-10 sm:px-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-8 lg:px-10 lg:py-12"
    >
      <div className="mx-auto w-full max-w-2xl">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: started ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          className="text-[14px] text-paper/55"
        >
          Software engineer in Nairobi, Kenya. Open to All tech fintech roles.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: started ? 1 : 0, y: started ? 0 : 18 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-cinzel text-[clamp(3.5rem,9vw,5rem)] font-medium leading-[0.88] tracking-[-0.035em] text-paper"
        >
          Harun
          <br />
          Muriuki
        </motion.h1>

        <p className="mt-6 text-[15px] font-medium text-coral sm:text-lg">
          &gt; {typed}
          <motion.span
            aria-hidden
            animate={reduce ? undefined : { opacity: [1, 0, 1] }}
            transition={{ duration: 0.9, repeat: Infinity }}
          >
            _
          </motion.span>
        </p>

        <p className="mt-5 max-w-[54ch] text-[clamp(0.875rem,2.8vw,1rem)] leading-[1.65] text-paper/70">
          I engineer enterprise software, financial technology and intelligent
          data systems. My experience spans Infosys Finacle core banking, Oracle
          database engineering, Java-based enterprise applications and digital
          channels, alongside building AI and graph-based solutions using Neo4j,
          Ollama and modern application frameworks.
        </p>
        <p className="mt-4 max-w-[54ch] text-[clamp(0.875rem,2.8vw,1rem)] leading-[1.65] text-paper/70">
          I’m particularly interested in the intersection of established
          enterprise infrastructure and emerging AI architectures — connecting
          reliable transactional systems with intelligent applications that make
          organisational data more useful.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px]">
          <a
            href="#projects"
            className="rounded-sm border border-coral bg-coral px-4 py-2.5 font-medium text-night transition-colors hover:bg-orange-600 hover:border-orange-600 sm:px-5 sm:py-3"
          >
            View selected work
          </a>
          <a
            href="https://github.com/HarunMuriuki"
            target="_blank"
            rel="noreferrer"
             
            className="text-paper/75 underline decoration-paper/25 underline-offset-4 transition-colors hover:text-paper hover:decoration-paper"
          >
                        <div className=" flex gap-3">

            GitHub
               <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 mt-1 fill-current">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.7 2.32 3.27 1.64.1-.72.4-1.21.72-1.49-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.71.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.09 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
                </div>
          </a>
          <a
            href="https://linkedin.com/in/harun-njihia"
            target="_blank"
            rel="noreferrer"
            className="text-paper/75 underline decoration-paper/25 underline-offset-4 transition-colors hover:text-paper hover:decoration-paper"
          >
            <div className=" flex gap-3">
            LinkedIn
             <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 mt-1 fill-current">
                  <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.7H4.98V9.2h2.95v9.5ZM6.46 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42ZM19.02 18.7h-2.94v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.82V9.2h2.82v1.3h.04c.39-.74 1.35-1.52 2.78-1.52 2.97 0 3.56 1.96 3.56 4.5v5.22Z" />
                </svg>
                </div>
          </a>
        </div>
      </div>

      <div
        ref={fieldRef}
        className="relative mx-auto h-[390px] w-full max-w-[560px] sm:h-[440px] lg:h-[500px]"
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <IdCard constraints={fieldRef} />
        </div>
        {stickers.map((s, i) => (
          <Sticker
            key={s.label}
            index={i}
            label={s.label}
            cls={s.cls}
            r={s.r}
            slotIndex={slotOf[i]}
            slot={
              orbitSlots[slotOf[i]] ?? {
                x: fieldSize.w / 2,
                y: fieldSize.h / 2,
              }
            }
            slots={orbitSlots}
            fieldSize={fieldSize}
            fieldRef={fieldRef}
            reduce={reduce}
            onAssign={assignSticker}
          />
        ))}
        <p className="pointer-events-none absolute bottom-0 left-1/2 w-full -translate-x-1/2 text-center text-[10px] leading-relaxed text-paper/35 sm:text-[11px]">
          {/* Drag a tag. It snaps to the nearest point on the orbit and swaps with its neighbour. */}
        </p>
      </div>
    </section>
  );
}
