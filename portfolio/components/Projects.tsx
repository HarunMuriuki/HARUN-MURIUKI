"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type ProjectLink = {
  label: "GitHub" | "Live Demo" | "Documentation" | "Case Study";
  url: string;
};

type Project = {
  id: string;
  title: string;
  context: string;
  summary: string;
  problem: string;
  approach: string;
  highlights: string[];
  stack: string[];
  status: string;
  links: ProjectLink[];
};

const projects: Project[] = [
  {
    id: "finacle-reporting",
    title: "Finacle SQL & PL/SQL Reporting",
    context: "Core Banking · Financial Data · Production Reporting",
    summary:
      "A collection of Oracle SQL and PL/SQL reporting solutions developed around Infosys Finacle, supporting banking operations, financial analysis, compliance reporting and transaction investigations.",
    problem:
      "Core banking reporting requires more than retrieving records. Financial transactions can span multiple related tables, contain different posting components and involve currency or product-specific rules. Reports must accurately represent this data while remaining practical to execute against a live banking database.",
    approach:
      "Developed SQL queries, PL/SQL routines and stored procedures using the Finacle data model. Reporting work covered interest accruals, AML-related investigations, multi-currency transactions, loan portfolios and duplicate detection. Delivered reports through JasperReports and MRT.",
    highlights: [
      "Developed reporting logic around Finacle account, transaction, posting and product data structures.",
      "Worked with multi-table transaction relationships to account for how financial postings are represented across the core banking database.",
      "Built reporting queries for interest accruals, currency processing, loan portfolio analysis and AML-related investigations.",
      "Applied query optimisation and PL/SQL improvements with attention to execution efficiency and production database impact.",
      "Used JasperReports and MRT to deliver operational reporting outputs."
    ],
    stack: [
      "Infosys Finacle",
      "Oracle Database",
      "Oracle SQL",
      "PL/SQL",
      "JasperReports",
      "MRT"
    ],
    status: "Delivered in production banking environments.",
    links: []
  },

  {
    id: "rag",
    title: "Self-Hosted RAG Knowledge System",
    context: "Applied AI · Retrieval-Augmented Generation · Local Infrastructure",
    summary:
      "A locally hosted document question-answering system that combines vector retrieval with language model inference, allowing users to query private knowledge sources without depending on external AI APIs.",
    problem:
      "General-purpose language models do not automatically have access to an organisation's private documents. Sending that information to external model providers may also introduce data governance and infrastructure constraints. The system explores a self-hosted approach to document-grounded question answering.",
    approach:
      "Built a retrieval pipeline around Ollama, Qdrant and FastAPI. Documents are processed into chunks, converted into embeddings and indexed for similarity search. At query time, relevant content is retrieved and passed into a locally hosted language model to generate a context-grounded response. A JavaScript frontend provides the user-facing interface.",
    highlights: [
      "Implemented document ingestion, text chunking, embedding generation and vector indexing.",
      "Connected Ollama to handle local embedding generation and language model inference.",
      "Used Qdrant to store document vectors and retrieve relevant context through similarity search.",
      "Developed the retrieval and generation workflow directly rather than relying on LangChain or LlamaIndex.",
      "Containerised the application services with Docker Compose to simplify local deployment.",
      "Kept document processing, retrieval and generation stages independently inspectable."
    ],
    stack: [
      "Python",
      "FastAPI",
      "Ollama",
      "Qdrant",
      "Docker",
      "JavaScript",
      "Mistral 7B",
      "nomic-embed-text"
    ],
    status: "Working local implementation.",
    links: [
      // Add the actual repository URL when ready.
      // { label: "GitHub", url: "https://github.com/HarunMuriuki/your-repository" }
    ]
  },

  {
    id: "graphrag",
    title: "GraphRAG Knowledge Retrieval System",
    context: "Graph Engineering · Applied AI · Relationship-Aware Retrieval",
    summary:
      "A self-hosted retrieval architecture combining knowledge graphs, vector search and language models to answer questions that require understanding relationships between entities rather than relying on document similarity alone.",
    problem:
      "Traditional vector retrieval is effective at finding semantically similar passages, but similarity alone does not always capture how entities, events and records are connected. Questions involving multiple related entities can require following relationships across a wider information network.",
    approach:
      "Designed a retrieval pipeline combining Neo4j graph storage, Qdrant vector search and locally hosted language models through Ollama. The system uses semantic retrieval to identify relevant information and graph traversal to explore connected entities and relationships before generating a response.",
    highlights: [
      "Modelled interconnected information as entities and relationships in Neo4j.",
      "Combined vector similarity search with graph-based retrieval to provide complementary retrieval paths.",
      "Used graph traversal to explore connected records and relationships beyond the initial semantic search results.",
      "Integrated locally hosted language models into the retrieval and response-generation workflow.",
      "Designed the services to run in a self-hosted Docker environment.",
      "Explored graph retrieval for domains where context is distributed across connected records."
    ],
    stack: [
      "Neo4j",
      "Cypher",
      "Qdrant",
      "Ollama",
      "Python",
      "Docker",
      "GraphRAG"
    ],
    status: "Self-hosted implementation.",
    links: [
      // Add the actual repository URL when ready.
      // { label: "GitHub", url: "https://github.com/HarunMuriuki/your-repository" }
    ]
  },

  {
    id: "ticketing",
    title: "Event Ticket Booking Platform",
    context: "Full-Stack Engineering · API Development · Web Applications",
    summary:
      "A full-stack event ticket booking application built with a Go backend and React frontend, covering event management, user authentication and booking workflows.",
    problem:
      "Event booking platforms need to support two distinct user journeys: organisers managing events and attendees discovering events and making bookings. These workflows require a clear frontend experience backed by consistent API and application logic.",
    approach:
      "Designed and implemented a Go REST API and a React frontend. Structured the application around separate backend and frontend components, with API endpoints supporting authentication, event management and booking operations.",
    highlights: [
      "Designed the backend application structure and data model around event and booking workflows.",
      "Implemented REST API functionality in Go.",
      "Developed the React frontend for organiser and attendee interactions.",
      "Separated frontend and backend responsibilities to support independent development and testing.",
      "Connected user-facing workflows to backend API functionality."
    ],
    stack: [
      "Go",
      "React",
      "JavaScript",
      "REST APIs",
      "Authentication"
    ],
    status: "Completed full-stack build.",
    links: [
      // Add the actual repository URL when ready.
      // { label: "GitHub", url: "https://github.com/HarunMuriuki/your-repository" }
    ]
  },

  {
    id: "attendance",
    title: "Computer Vision Attendance System",
    context: "Computer Vision · Python · Academic Engineering",
    summary:
      "A Python-based facial recognition attendance application developed as a university project, recognised as the best project in its cohort.",
    problem:
      "Manual attendance processes can be time-consuming and depend on manual identification and recording. The project explored how computer vision could be used to automate identity recognition and attendance capture.",
    approach:
      "Developed a Python application that uses camera input and computer vision techniques to detect and recognise faces, then records attendance against a class roster.",
    highlights: [
      "Developed an end-to-end attendance application using Python.",
      "Applied computer vision techniques to detect and recognise faces from camera input.",
      "Connected recognition results to attendance recording against a class roster.",
      "Explored the integration of camera input, recognition logic and application-level attendance records.",
      "Received recognition as the best project in the university cohort."
    ],
    stack: [
      "Python",
      "OpenCV",
      "Computer Vision",
      "Facial Recognition"
    ],
    status: "Completed · Best project in university cohort.",
    links: []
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
            <h4 className="mt-1.5 min-h-[3.25rem] font-sans text-[22px] font-medium leading-[1.15] text-paper">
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
                className="mt-2 font-serif text-2xl font-black leading-tight text-paper sm:text-4xl"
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
                    Project highlights
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {selected.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-[14px] leading-relaxed text-paper/65"
                      >
                        <span aria-hidden className="mt-[10px] h-px w-3 shrink-0 bg-sun" />
                        {highlight}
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
                {selected.links.length > 0 && (
                  <div className="border-t border-paper/10 pt-4">
                    <h4 className="font-calibri text-lg font-medium text-paper">
                      Project links
                    </h4>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                      {selected.links.map((link) => (
                        <a
                          key={`${link.label}-${link.url}`}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[13px] text-coral underline decoration-coral/40 underline-offset-4 hover:decoration-coral"
                        >
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
