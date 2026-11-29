"use client";

import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

type SkillDef = {
  tag: string;
  title: string;
  kicker: string;
  accent: string;
  text: string;
  chips: string[];
  details: string[];
};

const skills: SkillDef[] = [
  {
    tag: "01",
    title: "AI & LLM ENGINEERING",
    kicker: "RAG · Graph RAG · Embeddings · Ollama · Qdrant",
    accent: "bg-paper",
    text: "text-ink",
    chips: ["RAG", "Graph RAG", "Semantic search", "Ollama", "Qdrant", "n8n"],
    details: [
      "RAG built from first principles: ingestion, chunking, embeddings, grounded answers",
      "Self-hosted open-source LLM stacks with no cloud API dependency",
      "Prompt engineering, nomic-embed-text, n8n automation workflows",
    ],
  },
  {
    tag: "02",
    title: "FINACLE CORE BANKING",
    kicker: "CORE · CRM · SSO · FI · SVS · Connect24 · EOD/BOD",
    accent: "bg-coral",
    text: "text-ink",
    chips: ["Finacle CORE", "EOD/BOD", "Connect24", "JASPER / MRT", "CASA & Loans"],
    details: [
      "Production support: incident troubleshooting and root cause analysis",
      "Reports delivered in JASPER and MRT",
      "CASA, loans, payments and trade finance",
    ],
  },
  {
    tag: "03",
    title: "DATA & GRAPH",
    kicker: "Oracle PL/SQL · PostgreSQL · Neo4j · Debezium · Kafka",
    accent: "bg-moss",
    text: "text-paper",
    chips: ["Oracle PL/SQL", "PostgreSQL", "MySQL", "Neo4j", "Debezium", "Kafka"],
    details: [
      "Oracle SQL and PL/SQL for reporting, reconciliation and investigation",
      "Query and stored-procedure optimisation to cut system load",
      "CDC pipelines and graph analytics for relationship-rich data",
    ],
  },
  {
    tag: "04",
    title: "BACKEND & APIS",
    kicker: "Python · FastAPI · Django · Go · Java (Spring Boot)",
    accent: "bg-cobalt",
    text: "text-paper",
    chips: ["FastAPI", "Django", "Go", "Spring Boot", "REST", "SOAP"],
    details: [
      "REST and SOAP integrations between Finacle and payment gateways and CRM",
      "Microservices and fintech apps for transaction and inventory tracking",
      "Taking a feature from data ingestion to API",
    ],
  },
  {
    tag: "05",
    title: "FRONTEND",
    kicker: "React · Next.js · TypeScript · Angular · Tailwind",
    accent: "bg-sun",
    text: "text-ink",
    chips: ["Next.js", "React", "TypeScript", "Angular", "Tailwind"],
    details: [
      "Frontend-first full-stack builds, from AI feature to user interface",
      "Responsive, performant interfaces with clean component architecture",
      "Production sites shipped in Next.js and Laravel",
    ],
  },
  {
    tag: "06",
    title: "INFRA & LINUX",
    kicker: "Docker · Compose · Linux/Unix · Shell · Git",
    accent: "bg-cobalt",
    text: "text-paper",
    chips: ["Docker", "Docker Compose", "Linux/Unix", "Shell", "Git"],
    details: [
      "One-command `docker-compose up` deployments for AI stacks",
      "Shell automation for monitoring and operational support",
      "Operating in regulated, uptime-critical banking environments",
    ],
  },
];

const experience = [
  {
    role: "FINACLE ENGINEER & SOFTWARE DEVELOPER",
    org: "E&M Technology House",
    when: "FEB 2025 — PRESENT",
    points: [
      "Support Infosys Finacle in production: incident troubleshooting, root cause analysis and EOD/BOD batch processes",
      "Write Oracle SQL and PL/SQL for reporting, reconciliation and investigation: interest accrual, AML, currency and loan portfolio reports",
      "Build and maintain REST integrations between Finacle and payment gateways, CRM and other external systems",
      "Design and deliver Finacle reports using JASPER and MRT",
      "Optimise SQL queries and stored procedures to reduce load and speed up transaction processing",
      "Build fintech apps for transaction and inventory tracking with REST APIs and modern frontend frameworks",
      "Automate monitoring and operational support with Linux/Unix shell scripting",
      "Designed a graph-based AML monitoring approach on Finacle/Oracle using CDC (Debezium, Kafka) and Neo4j",
    ],
  },
  {
    role: "MARKETING & IT SPECIALIST",
    org: "Greenwise Travels",
    when: "JUN 2024 — FEB 2025",
    points: [
      "Built and deployed the company website (Next.js, Laravel) with automated lead-capture and booking workflows",
      "Improved site architecture and performance for better search rankings and campaign conversion",
    ],
  },
  {
    role: "INTERN",
    org: "Nakuja Project",
    when: "SEP 2023 — JAN 2024",
    points: [
      "Developed IoT-based rockets, successfully launched in Isiolo; worked on embedded systems and PCB fabrication",
    ],
  },
  {
    role: "INTERN",
    org: "Niko Green",
    when: "JUN 2023 — SEP 2023",
    points: ["Developed the company website using Next.js and Laravel"],
  },
];

const projects = [
  {
    title: "SELF-HOSTED RAG KNOWLEDGE SYSTEM",
    tag: "AI / INFRA",
    body: "A fully local RAG system: Docker Compose running Ollama (mistral:7b for generation, nomic-embed-text for embeddings), Qdrant, FastAPI and a JavaScript frontend. Ingestion, chunking, embedding, similarity search and grounded answers are built from first principles, with no LangChain, LlamaIndex or cloud APIs. Document-grounded Q&A with zero external API dependency, suited to data-sensitive environments.",
  },
  {
    title: "GRAPH RAG SYSTEM",
    tag: "AI / GRAPH",
    body: "A self-hosted, Docker-based pipeline combining graph and vector retrieval for relationship-rich data.",
  },
  {
    title: "GRAPH-BASED AML MONITORING",
    tag: "CORE BANKING / AI",
    body: "A CDC-driven architecture (Debezium, Kafka, Neo4j) to detect suspicious account relationships on Finacle/Oracle 19c, grounded in how Finacle tables actually behave.",
  },
  {
    title: "FINACLE PL/SQL REPORTING",
    tag: "CORE BANKING",
    body: "Oracle PL/SQL and SQL reporting for Finacle: interest accrual, AML, currency handling, loan portfolio and deduplication.",
  },
  {
    title: "ATTENDANCE TRACKING SYSTEM",
    tag: "COMPUTER VISION",
    body: "A Python facial-recognition attendance system, recognised as the best project in the university cohort.",
  },
  {
    title: "EVENT TICKET BOOKING SYSTEM",
    tag: "FULL-STACK",
    body: "A full-stack platform in Go and React with authentication, event management and booking workflows.",
  },
];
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

const stages = [
  {
    k: "FINACLE",
    sub: "Oracle 19c",
    body: "The source of truth. A single posting fans out across many tables, so the design starts from how Finacle actually writes its data.",
  },
  {
    k: "DEBEZIUM",
    sub: "CDC capture",
    body: "Log-based change capture reads committed changes from Oracle, so nothing depends on polling windows or end-of-day extracts.",
  },
  {
    k: "KAFKA",
    sub: "Event stream",
    body: "Changes land as ordered events, decoupling the core banking system from everything downstream.",
  },
  {
    k: "NEO4J",
    sub: "Graph model",
    body: "Accounts, transactions and counterparties become nodes and relationships, so fan-in and layering patterns become queries instead of guesses.",
  },
  {
    k: "INSIGHT",
    sub: "Analytics + LLM",
    body: "Graph analytics surface suspicious account relationships, and graph-plus-vector retrieval lets an LLM explain them in plain language.",
  },
];

const navSections: [string, string][] = [
  ["stack", "STACK"],
  ["about", "ABOUT"],
  ["pipeline", "PIPELINE"],
  ["experience", "WORK"],
  ["projects", "BUILDS"],
  ["contact", "HELLO"],
];

/* ---------- hooks ---------- */

function useFinePointer() {
  const [fine, setFine] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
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
      t = setTimeout(tick, deleting ? 30 : speed);
    };
    t = setTimeout(tick, 600);
    return () => clearTimeout(t);
  }, [words, speed, hold]);
  return text;
}

/* ---------- living graph background ---------- */

function GraphField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    type GNode = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      flag: boolean;
      ph: number;
    };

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
            ctx.strokeStyle = hot
              ? `rgba(255,90,54,${o * 0.5})`
              : `rgba(237,234,228,${o * 0.16})`;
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
          ctx.strokeStyle = `rgba(255,90,54,${(1 - md / 190) * 0.7})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      for (const n of nodes) {
        ctx.beginPath();
        ctx.fillStyle = n.flag ? "#ff5a36" : "rgba(237,234,228,0.55)";
        ctx.arc(n.x, n.y, n.r, 0, 6.283);
        ctx.fill();
        if (n.flag) {
          ctx.beginPath();
          ctx.strokeStyle = "rgba(255,90,54,0.45)";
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

/* ---------- small pieces ---------- */

function SectionHeading({ tag, title }: { tag: string; title: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 border-paper pb-3">
      <span className="font-body text-sm text-coral">{tag}</span>
      <h2 className="font-display text-4xl sm:text-5xl">{title}</h2>
    </div>
  );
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

function Sticker({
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
      className={`card-drag riso-shadow-sm absolute z-20 select-none border-2 border-ink px-3 py-1.5 font-display text-sm sm:text-base ${cls}`}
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

function SkillCard({
  skill,
  index,
  onOpen,
  constraints,
  canDrag,
}: {
  skill: SkillDef;
  index: number;
  onOpen: () => void;
  constraints: RefObject<HTMLElement | null>;
  canDrag: boolean;
}) {
  const rotations = [-1.5, 1.2, -0.8, 1.5, -1.2, 0.9];
  return (
    <motion.button
      type="button"
      drag={canDrag}
      dragConstraints={constraints}
      dragElastic={0.2}
      dragMomentum={false}
      whileDrag={{ scale: 1.06, zIndex: 50 }}
      onTap={onOpen}
      onClick={(e) => {
        if (e.detail === 0) onOpen(); // keyboard activation
      }}
      initial={{ opacity: 0, y: 30, rotate: 0 }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotate: rotations[index % rotations.length],
      }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{ scale: 1.04, rotate: 0, zIndex: 20 }}
      whileTap={{ scale: 0.97 }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: "easeOut" }}
      className={`riso-shadow-sm flex min-h-[170px] min-w-0 flex-col gap-1 overflow-hidden border-2 border-ink p-4 text-left sm:p-5 ${skill.accent} ${skill.text}`}
    >
      <div className="flex items-start justify-between font-body text-xs font-medium opacity-60">
        <span>{skill.tag}</span>
        <span>+</span>
      </div>
      <div className="mt-1 break-words font-display text-xl leading-tight sm:text-2xl">
        {skill.title}
      </div>
      <div className="break-words font-body text-[11px] leading-snug opacity-70 sm:text-xs">
        {skill.kicker}
      </div>
      <div className="mt-auto flex flex-wrap gap-1 pt-2">
        {skill.chips.slice(0, 3).map((c) => (
          <span
            key={c}
            className="border border-current px-1.5 py-0.5 font-body text-[10px] opacity-70"
          >
            {c}
          </span>
        ))}
      </div>
    </motion.button>
  );
}

function Pipeline() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % stages.length), 3400);
    return () => clearInterval(id);
  }, [paused, reduce]);

  const s = stages[active];

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="border-2 border-paper/25 bg-black/70 p-4 backdrop-blur-sm sm:p-6"
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-5">
        {stages.map((st, i) => (
          <button
            key={st.k}
            type="button"
            onClick={() => {
              setActive(i);
              setPaused(true);
            }}
            className={`flex items-center justify-between gap-2 border-2 px-3 py-2 text-left font-display text-lg transition-colors sm:block sm:py-3 ${
              i === active
                ? "riso-shadow-sm border-ink bg-coral text-ink"
                : "border-paper/30 text-paper/70 hover:border-paper"
            }`}
          >
            <span className="font-body text-[10px] opacity-60 sm:block">
              0{i + 1}
            </span>
            <span>{st.k}</span>
          </button>
        ))}
      </div>

      <div className="relative mt-6 h-[2px] w-full bg-paper/15">
        <motion.div
          className="absolute left-0 top-0 h-full bg-coral"
          animate={{ width: `${(active / (stages.length - 1)) * 100}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
        <motion.div
          className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 bg-coral"
          animate={{ left: `${(active / (stages.length - 1)) * 100}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={s.k}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="mt-6 min-h-[120px]"
        >
          <div className="flex flex-wrap items-baseline gap-3">
            <h3 className="font-display text-3xl sm:text-4xl">{s.k}</h3>
            <span className="font-body text-xs text-coral">{s.sub}</span>
          </div>
          <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-paper/80 sm:text-base">
            {s.body}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ExperienceTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <div ref={ref} className="relative space-y-6">
      <div className="absolute bottom-0 left-[11px] top-0 w-[2px] bg-paper/15" />
      <motion.div
        style={{ scaleY, transformOrigin: "top" }}
        className="absolute bottom-0 left-[11px] top-0 w-[2px] bg-coral"
      />
      {experience.map((j) => (
        <motion.article
          key={j.role + j.org}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
          className="relative pl-10"
        >
          <span className="absolute left-[5px] top-7 h-3.5 w-3.5 border-2 border-coral bg-black" />
          <div className="border-2 border-paper/25 bg-black/70 p-5 backdrop-blur-sm sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl sm:text-2xl">{j.role}</h3>
              <span className="font-body text-xs text-paper/50">{j.when}</span>
            </div>
            <p className="mt-1 font-body text-sm text-coral">{j.org}</p>
            <ul className="mt-4 space-y-2">
              {j.points.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 font-body text-sm text-paper/80"
                >
                  <span className="mt-0.5 text-coral">▸</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

function ProjectCard({
  p,
  i,
}: {
  p: (typeof projects)[number];
  i: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 20,
  });
  const rY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 20,
  });
  const accents = ["bg-coral", "bg-sun", "bg-cobalt", "bg-moss", "bg-paper", "bg-coral"];

  function move(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  }
  function leave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.article
      onPointerMove={move}
      onPointerLeave={leave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
      style={{ rotateX: rX, rotateY: rY, transformPerspective: 900 }}
      className={`relative border-2 border-paper/25 bg-black/70 p-6 pt-7 backdrop-blur-sm hover:border-paper ${
        i === 0 ? "md:col-span-2" : ""
      }`}
    >
      <div className={`absolute inset-x-0 top-0 h-1.5 ${accents[i % accents.length]}`} />
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-xl sm:text-2xl">{p.title}</h3>
        <span className="font-body text-xs text-paper/50">{p.tag}</span>
      </div>
      <p className="mt-3 font-body text-sm leading-relaxed text-paper/80">{p.body}</p>
    </motion.article>
  );
}

function Nav() {
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navSections.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX: bar }}
        className="fixed inset-x-0 top-0 z-[65] h-1 origin-left bg-coral"
      />
      <nav className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-[65] w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 md:bottom-auto md:top-4">
        <ul className="riso-shadow-sm flex items-center justify-between gap-1 overflow-x-auto border-2 border-paper bg-black/85 px-2 py-1.5 backdrop-blur-md">
          {navSections.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`block px-2 py-1 font-body text-[11px] transition-colors sm:text-xs ${
                  active === id
                    ? "bg-coral text-ink"
                    : "text-paper/70 hover:text-paper"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

/* ---------- page ---------- */

export default function Home() {
  const [activeSkill, setActiveSkill] = useState<SkillDef | null>(null);
  const [copied, setCopied] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const deskRef = useRef<HTMLElement>(null);
  const fine = useFinePointer();
  const typed = useTypewriter(roles);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <main className="relative">
      <GraphField />
      <Nav />

      {/* HERO */}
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

          <h1 className="mt-5 font-black text-[clamp(3.5rem,14vw,11rem)] uppercase leading-[0.86]  tracking-tight">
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
            <Sticker
              key={s.label}
              label={s.label}
              cls={s.cls}
              l={s.l}
              t={s.t}
              r={s.r}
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

      {/* STACK / THE DESK */}
      <section
        id="stack"
        ref={deskRef}
        className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-10"
      >
        <SectionHeading tag="01 — SKILLS" title="THE DESK" />
        <p className="-mt-4 mb-8 font-body text-xs text-paper/50">
          {fine ? "drag the cards around · click to open" : "tap a card to open"}
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {skills.map((s, i) => (
            <SkillCard
              key={s.title}
              skill={s}
              index={i}
              onOpen={() => setActiveSkill(s)}
              constraints={deskRef}
              canDrag={fine}
            />
          ))}
        </div>
      </section>

      {/* SKILL MODAL */}
      <AnimatePresence>
        {activeSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveSkill(null)}
            className="fixed inset-0 z-[70] grid place-items-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: 34, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 34, opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="riso-shadow max-h-[90svh] w-full max-w-lg overflow-y-auto border-2 border-paper bg-black p-6 sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="font-body text-sm text-coral">{activeSkill.tag}</span>
                <button
                  type="button"
                  onClick={() => setActiveSkill(null)}
                  className="font-body text-sm text-paper/60 hover:text-paper"
                >
                  CLOSE ✕
                </button>
              </div>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl">
                {activeSkill.title}
              </h3>
              <p className="mt-2 font-body text-sm text-paper/60">{activeSkill.kicker}</p>
              <ul className="mt-6 space-y-2">
                {activeSkill.details.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-3 border-b border-paper/10 pb-2 font-body text-sm text-paper/85"
                  >
                    <span className="mt-0.5 text-coral">▸</span>
                    {d}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {activeSkill.chips.map((c) => (
                  <span
                    key={c}
                    className="border border-paper/40 px-2 py-1 font-body text-xs text-paper/80"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ABOUT */}
      <section id="about" className="relative z-10 mx-auto max-w-5xl px-5 py-20 sm:px-10">
        <SectionHeading tag="02 — ABOUT" title="WHO'S BUILDING THIS" />
        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <div className="border-2 border-paper/25 bg-black/70 p-6 backdrop-blur-sm">
            <p className="font-body text-base leading-relaxed text-paper/85 sm:text-lg">
              I&apos;m Harun Njihia Muriuki, an AI Engineer and Finacle core
              banking engineer in Nairobi. I build LLM-powered systems (RAG,
              semantic search, graph-based analytics) and I understand the
              banking data, transaction flows and production constraints they
              have to run on.
            </p>
            <p className="mt-4 font-body text-base leading-relaxed text-paper/85 sm:text-lg">
              My full-stack background (Python, FastAPI, Django, React/Next.js,
              Go, Java) lets me take an AI feature from data ingestion to API
              to user interface. I work with self-hosted open-source LLM
              stacks, in regulated, uptime-critical environments.
            </p>
          </div>
          <dl className="riso-shadow-sm h-fit border-2 border-ink bg-paper p-5 font-body text-sm text-ink">
            {[
              ["BASED", "Nairobi, Kenya"],
              ["NOW", "Finacle Engineer & Software Developer, E&M Technology House"],
              ["SINCE", "February 2025"],
              ["EDU", "BSc Mathematics & Computer Science, JKUAT (2024, Second Class Upper)"],
              ["FOCUS", "Finacle × AI × Full-stack"],
            ].map(([k, v]) => (
              <div key={k} className="flex gap-3 border-b border-ink/15 py-2 last:border-0">
                <dt className="w-14 shrink-0 text-[11px] opacity-60">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* PIPELINE */}
      <section id="pipeline" className="relative z-10 mx-auto max-w-5xl px-5 py-20 sm:px-10">
        <SectionHeading tag="03 — ARCHITECTURE" title="THE PIPELINE" />
        <p className="-mt-4 mb-6 font-body text-xs text-paper/50">
          my graph-based AML design on Finacle · click a stage
        </p>
        <Pipeline />
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="relative z-10 mx-auto max-w-3xl px-5 py-20 sm:px-10">
        <SectionHeading tag="04 — EXPERIENCE" title="WHERE I'VE WORKED" />
        <ExperienceTimeline />
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative z-10 mx-auto max-w-5xl px-5 py-20 sm:px-10">
        <SectionHeading tag="05 — PROJECTS" title="SHIPPED THINGS" />
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} p={p} i={i} />
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="relative z-10 mx-auto max-w-4xl px-5 pb-32 pt-20 sm:px-10"
      >
        <SectionHeading tag="06 — CONTACT" title="SAY HELLO" />
        <div className="border-2 border-paper/25 bg-black/70 p-6 backdrop-blur-sm sm:p-10">
          <h3 className="font-display text-[clamp(2rem,7vw,4.5rem)] leading-[0.95]">
            LET&apos;S BUILD SOMETHING
            <br />
            <span className="text-coral">THAT MOVES MONEY & MINDS.</span>
          </h3>
          <p className="mt-4 max-w-xl font-body text-sm text-paper/75 sm:text-base">
            Open to AI engineering, core banking and full-stack roles and
            projects.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 font-display text-base sm:text-lg">
            <button
              type="button"
              onClick={copyEmail}
              className="riso-shadow border-2 border-paper bg-sun px-4 py-2 text-ink transition-transform hover:-translate-y-0.5"
            >
              {copied ? "COPIED ✓" : "COPY EMAIL"}
            </button>
            <a
              href="https://github.com/HarunMuriuki"
              className="riso-shadow-sm border-2 border-paper bg-paper px-4 py-2 text-ink transition-transform hover:-translate-y-0.5"
            >
              GITHUB
            </a>
            <a
              href="https://linkedin.com/in/harun-njihia"
              className="riso-shadow-sm border-2 border-paper bg-cobalt px-4 py-2 text-paper transition-transform hover:-translate-y-0.5"
            >
              LINKEDIN
            </a>
          </div>
        </div>
        <p className="mt-10 text-center font-body text-xs text-paper/40">
          built by hand in nairobi
        </p>
      </section>
    </main>
  );
}