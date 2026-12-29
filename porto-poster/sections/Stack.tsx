"use client";

import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

/* ---------- content ---------- */

type Skill = {
  tag: string;
  title: string;
  kicker: string;
  accent: string;
  text: string;
  chips: string[];
  details: string[];
};

const skills: Skill[] = [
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

const rotations = [-1.5, 1.2, -0.8, 1.5, -1.2, 0.9];

const tickerWords = [
  "FINACLE", "RAG", "NEO4J", "KAFKA", "DEBEZIUM", "OLLAMA",
  "QDRANT", "FASTAPI", "NEXT.JS", "ORACLE PL/SQL", "GO", "DOCKER",
];

/* ---------- helpers (local to this section) ---------- */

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

function SkillCard({
  skill,
  index,
  onOpen,
  constraints,
  canDrag,
}: {
  skill: Skill;
  index: number;
  onOpen: () => void;
  constraints: RefObject<HTMLElement | null>;
  canDrag: boolean;
}) {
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

function SkillModal({
  skill,
  onClose,
}: {
  skill: Skill | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {skill && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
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
              <span className="font-body text-sm text-coral">{skill.tag}</span>
              <button
                type="button"
                onClick={onClose}
                className="font-body text-sm text-paper/60 hover:text-paper"
              >
                CLOSE ✕
              </button>
            </div>
            <h3 className="mt-3 font-display text-3xl sm:text-4xl">{skill.title}</h3>
            <p className="mt-2 font-body text-sm text-paper/60">{skill.kicker}</p>
            <ul className="mt-6 space-y-2">
              {skill.details.map((d) => (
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
              {skill.chips.map((c) => (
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
  );
}

/* ---------- section ---------- */

export default function Stack() {
  const [active, setActive] = useState<Skill | null>(null);
  const deskRef = useRef<HTMLElement>(null);
  const fine = useFinePointer();

  return (
    <>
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
              onOpen={() => setActive(s)}
              constraints={deskRef}
              canDrag={fine}
            />
          ))}
        </div>
      </section>

      <SkillModal skill={active} onClose={() => setActive(null)} />
    </>
  );
}