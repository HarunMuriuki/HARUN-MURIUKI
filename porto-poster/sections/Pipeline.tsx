"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeading from "./SectionHeading";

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

export default function Pipeline() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % stages.length), 3400);
    return () => clearInterval(id);
  }, [paused, reduce]);

  const s = stages[active];
  const pct = `${(active / (stages.length - 1)) * 100}%`;

  return (
    <section id="pipeline" className="relative z-10 mx-auto max-w-5xl px-5 py-20 sm:px-10">
      <SectionHeading tag="03 — ARCHITECTURE" title="THE PIPELINE" />
      <p className="-mt-4 mb-6 font-body text-xs text-paper/50">
        my graph-based AML design on Finacle · click a stage
      </p>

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
              <span className="font-body text-[10px] opacity-60 sm:block">0{i + 1}</span>
              <span>{st.k}</span>
            </button>
          ))}
        </div>

        <div className="relative mt-6 h-[2px] w-full bg-paper/15">
          <motion.div
            className="absolute left-0 top-0 h-full bg-coral"
            animate={{ width: pct }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
          <motion.div
            className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 bg-coral"
            animate={{ left: pct }}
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
    </section>
  );
}