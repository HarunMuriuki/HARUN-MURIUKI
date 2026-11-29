"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import SectionHeading from "./SectionHeading";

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

const accents = ["bg-coral", "bg-sun", "bg-cobalt", "bg-moss", "bg-paper", "bg-coral"];

function ProjectCard({ p, i }: { p: (typeof projects)[number]; i: number }) {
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

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-5xl px-5 py-20 sm:px-10">
      <SectionHeading tag="05 — PROJECTS" title="SHIPPED THINGS" />
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}