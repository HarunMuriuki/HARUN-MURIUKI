"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Project = {
  id: string;
  title: string;
  context: string;
  summary: string;
  problem: string;
  approach: string;
  decisions: string[];
  stack: string[];
  status: string;
};

const projects: Project[] = [
   {
    id: "Finacle-GoAML reporting",
    title: "Finacle PL/SQL reporting",
    context: "Core banking, production reporting",
    summary:
      "Oracle SQL and PL/SQL reporting for a live Finacle core banking platform, covering operational, compliance and investigation needs.",
    problem:
      "Banking operations and compliance teams need reliable reports from complex core banking tables without adding unnecessary load to production systems.",
    approach:
      "Wrote and tuned Oracle SQL and PL/SQL for interest accrual, AML, multi-currency handling, loan portfolio and duplicate detection, and delivered operational reports in JASPER and MRT.",
    decisions: [
      "Optimised queries and stored procedures to reduce database load and improve transaction processing times.",
      "Worked from the actual Finacle data model so reports reflect how postings fan out across tables.",
    ],
    stack: ["Oracle SQL", "PL/SQL", "JASPER", "MRT", "Finacle"],
    status: "Delivered in a production banking environment.",
  },
  {
    id: "rag",
    title: "Self-hosted RAG knowledge system",
    context: "Applied AI, document retrieval",
    summary:
      "A local retrieval-augmented generation stack for asking grounded questions over private documents without sending data to external APIs.",
    problem:
      "Teams with sensitive documents need usable question answering without relying on cloud model providers or opaque orchestration frameworks.",
    approach:
      "Docker Compose runs Ollama for generation and embeddings, Qdrant for vector search, and a FastAPI service behind a small JavaScript frontend. Ingestion, chunking, embedding, similarity search and answer generation are written directly.",
    decisions: [
      "Built retrieval from first principles rather than adopting LangChain or LlamaIndex, keeping each stage inspectable.",
      "Used mistral:7b for generation and nomic-embed-text for embeddings through Ollama to keep the stack self-hosted.",
      "Kept deployment to a single docker compose up with no external API dependency.",
    ],
    stack: ["Ollama", "Qdrant", "FastAPI", "Docker", "JavaScript"],
    status: "Working local implementation.",
  },
  {
    id: "graphrag",
    title: "Graph RAG system",
    context: "Graph retrieval, applied AI",
    summary:
      "A self-hosted Docker pipeline that combines graph and vector retrieval for domains where meaning sits in relationships as much as text.",
    problem:
      "Vector search alone misses connections between entities. Questions about linked records need traversal as well as semantic similarity.",
    approach:
      "The pipeline pairs a graph store with a vector store and combines both retrieval paths before generation, all running locally in containers with open-source models.",
    decisions: [
      "Combined graph traversal and vector retrieval instead of treating them as separate systems.",
      "Kept models and data stores self-hosted so the pipeline can run inside restricted environments.",
    ],
    stack: ["Neo4j", "Qdrant", "Ollama", "Docker", "Python"],
    status: "Self-hosted implementation for relationship-heavy data.",
  },
 
   {
    id: "ticketing",
    title: "Event ticket booking system",
    context: "Full-stack product",
    summary:
      "A ticketing platform with authentication, event management and booking workflows, built with a Go API and a React frontend.",
    problem:
      "Event organisers need a straightforward way to publish events and manage bookings while attendees need a clear booking flow.",
    approach:
      "Designed the data model and REST API in Go, then built the React interface for organisers and attendees around authentication, event management and booking.",
    decisions: [
      "Separated the API and frontend so each could be developed and tested independently.",
    ],
    stack: ["Go", "React", "REST", "Authentication"],
    status: "Completed full-stack build.",
  },
  {
    id: "attendance",
    title: "Attendance tracking system",
    context: "Computer vision",
    summary:
      "A Python facial-recognition attendance system built as a university project and recognised as the best project in its cohort.",
    problem:
      "Manual roll call is slow and easy to manipulate. The project explored automated attendance capture from a camera feed.",
    approach:
      "Built an end-to-end Python application that detects and recognises faces and records attendance against the class roster.",
    decisions: [
      "Used Python and computer vision libraries to keep the prototype approachable and testable.",
    ],
    stack: ["Python", "OpenCV", "Computer vision"],
    status: "Completed. Awarded best project in the university cohort.",
  }
];

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <>
      <div className="grid auto-rows-fr gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.id}
            className="flex h-full flex-col border border-paper/15 bg-night/80 p-5"
          >
            <p className="text-[12px] text-coral/90">{p.context}</p>
            <h4 className="mt-1.5 min-h-[3.25rem] font-serif text-[22px] font-medium leading-[1.15] text-paper">
              {p.title}
            </h4>
            <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-[14px] leading-relaxed text-paper/60">
              {p.summary}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.stack.slice(0, 3).map((s) => (
                <span
                  key={s}
                  className="border border-paper/15 px-2 py-0.5 text-[11px] text-paper/55"
                >
                  {s}
                </span>
              ))}
              {p.stack.length > 3 && (
                <span className="px-1 py-0.5 text-[11px] text-paper/35">
                  +{p.stack.length - 3}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setSelected(p)}
              className="group mt-5 flex w-fit items-center gap-2 border-b border-paper/25 pb-1 text-[13px] font-medium text-paper/75 transition-colors hover:border-coral hover:text-coral"
            >
              Read case study
              <span aria-hidden className="text-coral transition-transform group-hover:translate-x-0.5">
                ↗
              </span>
            </button>
          </article>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-night/85 p-4 sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-title"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto w-full max-w-2xl border border-paper/20 bg-panel p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="text-[12px] text-coral/90">{selected.context}</p>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="border border-paper/20 px-2.5 py-1 text-[12px] text-paper/65 transition-colors hover:border-paper/60 hover:text-paper"
                >
                  Close
                </button>
              </div>
              <h3
                id="case-title"
                className="mt-2 font-serif text-3xl font-medium leading-tight text-paper sm:text-4xl"
              >
                {selected.title}
              </h3>

              <div className="mt-6 max-h-[62svh] space-y-5 overflow-y-auto pr-1">
                <div>
                  <h4 className="font-calibri text-lg font-medium text-paper">Problem</h4>
                  <p className="mt-1 max-w-[62ch] text-[14px] leading-relaxed text-paper/65">
                    {selected.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-calibri text-lg font-medium text-paper">Approach</h4>
                  <p className="mt-1 max-w-[62ch] text-[14px] leading-relaxed text-paper/65">
                    {selected.approach}
                  </p>
                </div>
                <div>
                  <h4 className="font-calibri text-lg font-medium text-paper">
                    Engineering decisions
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {selected.decisions.map((d) => (
                      <li
                        key={d}
                        className="flex gap-3 text-[14px] leading-relaxed text-paper/65"
                      >
                        <span aria-hidden className="mt-[10px] h-px w-3 shrink-0 bg-sun" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h4 className="font-calibri text-lg font-medium text-paper">Stack</h4>
                    <p className="mt-1 text-[14px] leading-relaxed text-paper/65">
                      {selected.stack.join(", ")}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-calibri text-lg font-medium text-paper">Status</h4>
                    <p className="mt-1 text-[14px] leading-relaxed text-paper/65">
                      {selected.status}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
