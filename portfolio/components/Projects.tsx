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
    id: "aml-regulatory-reporting",
    title: "AML, goAML & CBK Regulatory Reporting",
    context: "AML/CFT · Financial Crime · CBK Regulatory Reporting · Oracle SQL/PLSQL",
    summary:
      "Developed extensive Oracle SQL and PL/SQL reporting solutions supporting financial institutions' AML/CFT obligations to Kenya's Financial Reporting Centre (FRC), alongside a broad range of Central Bank of Kenya (CBK) regulatory, prudential, financial and management reporting requirements. This work combined transaction-level analysis, customer and account data investigation, regulatory data extraction and structured report generation using the Infosys Finacle core banking database.",
    problem:
      "Financial institutions must identify, analyse and report relevant financial activity in accordance with regulatory requirements. This requires accurate extraction and interpretation of customer, account and transaction information across complex core banking data structures. AML reporting adds the challenge of analysing transaction patterns and customer activity, while CBK reporting requires consistent financial classification, reconciliation, validation and reporting across multiple returns and reporting periods.",
    approach:
      "Developed Oracle SQL queries, PL/SQL routines and stored procedures using the Finacle data model to extract, analyse, transform and structure banking information for regulatory reporting. Prioritised FRC goAML reporting requirements, developing solutions for suspicious transaction, suspicious activity, cash transaction and annual compliance reporting. Also developed a broad suite of CBK regulatory and prudential reports, including BSM returns, GDI-related datasets, BSA submissions, Top 50 Largest Borrowers and loan portfolio reporting. Delivered additional financial, management, operational and AML investigation reports using JasperReports and MRT.",
    highlights: [
      "Developed FRC goAML reporting solutions covering Suspicious Transaction Reports (STRs), Suspicious Activity Reports (SARs), Cash Transaction Reports (CTRs) and Annual Compliance Reports (ACRs).",
      "Developed CBK regulatory reporting solutions covering Banking Supervision Monthly (BSM) returns and reporting requirements associated with the Granular Data Integration (GDI) initiative.",
      "Developed reports supporting CBK submissions through the Bank Supervision Application (BSA), including prudential and supervisory reporting requirements.",
      "Developed the CBK Top 50 Largest Borrowers report and loan-related regulatory reports covering loan classification, provisioning and loan performance.",
      "Built financial and management reports covering balance sheet information, account balances, deposits, lending, interest accruals and financial positions.",
      "Developed transaction-level reports for multi-currency processing, posting analysis, reconciliations, AML investigations and suspicious activity analysis.",
      "Implemented reporting logic across complex relationships involving Finacle customer, account, transaction, posting, loan and product data structures.",
      "Developed operational reports, exception reports, duplicate detection and other management information outputs.",
      "Applied Oracle SQL and PL/SQL optimisation to improve query execution and reporting efficiency while considering production database impact.",
      "Delivered report outputs through JasperReports and MRT."
    ],
    stack: [
      "Infosys Finacle",
      "Oracle Database",
      "Oracle SQL",
      "PL/SQL",
      "goAML",
      "FRC Regulatory Reporting",
      "AML/CFT",
      "CBK Regulatory Returns",
      "BSM",
      "GDI",
      "JasperReports",
      "MRT"
    ],
    status: "Developed for banking regulatory and operational reporting environments.",
    links: []
  },
  {
    id: "finacle-core-crm-customizations",
    title: "Finacle Core Banking & CRM Customizations",
    context: "Core Banking · Finacle CRM · Application Customization · Banking Operations",
    summary:
      "Worked on the configuration, customization and technical support of Infosys Finacle Core Banking and CRM applications, adapting banking functionality and application workflows to meet institution-specific operational requirements. The work covered core banking products, interest configurations, menus, screens, CRM functionality, database-level logic and application troubleshooting.",
    problem:
      "Banks rely on configurable core banking and CRM platforms to support their products, customer information, service processes and day-to-day operations. Standard application functionality often needs to be configured or extended to accommodate institution-specific products, operational procedures, customer management requirements and integration needs.",
    approach:
      "Worked across Finacle Core Banking and CRM application components, implementing configuration changes, customizations and technical fixes. Core banking work involved product and interest setup, menu and screen customization, backend SQL and PL/SQL analysis, and support for batch and EOD/BOD processes. CRM work involved adapting customer-related application functionality, screens and service workflows to align with bank-specific requirements. Supported testing, validation, troubleshooting and production issue resolution.",
    highlights: [
      "Configured and customized Finacle core banking products, interest setups, menus and application screens.",
      "Worked on Finacle CRM customizations involving customer information management, application screens and service-related workflows.",
      "Performed backend analysis using Oracle SQL and PL/SQL to investigate application behaviour, validate data and troubleshoot customization issues.",
      "Worked with Finacle application components and related banking data structures to support operational and functional requirements.",
      "Supported batch processing and EOD/BOD-related activities, including investigation and troubleshooting of processing issues.",
      "Assisted with testing and validation of configuration changes, customizations and application fixes.",
      "Investigated production incidents, performed root cause analysis and supported resolution of core banking and CRM application issues.",
      "Worked across core banking and related application components, including CRM, FI, SVS and other Finacle services."
    ],
    stack: [
      "Infosys Finacle Core Banking",
      "Finacle CRM",
      "Oracle Database",
      "Oracle SQL",
      "PL/SQL",
      "Finacle Configuration",
      "Application Customization",
      "Batch Processing",
      "EOD/BOD"
    ],
    status: "Implemented and supported in banking application environments.",
    links: []
  },
  {
    id: "digital-banking-integrations",
    title: "Digital Banking & Enterprise Integrations",
    context: "Internet Banking · Connect24 · API Integration · Banking Middleware",
    summary:
      "Contributed to digital banking and enterprise integration work involving Finacle Internet Banking, Connect24 (C24) and Newgen. Developed and worked with C24 integration scripts, ISO-based APIs, Newgen FIXML APIs and supporting scripts to facilitate communication and data exchange between banking applications and integrated systems.",
    problem:
      "Digital banking platforms and enterprise applications depend on reliable integration with core banking systems and other banking services. These integrations require correctly structured messages, API interactions, interface scripts and validation of data exchanged between connected applications.",
    approach:
      "Worked on Finacle Internet Banking integration activities, developing and supporting Connect24 scripts and ISO API-related integration components. Also worked on Newgen integration through FIXML APIs and supporting scripts. The work involved implementing interface logic, handling structured banking messages, supporting API interactions and investigating integration issues across connected systems.",
    highlights: [
      "Participated in Finacle Internet Banking integration and related core banking connectivity activities.",
      "Developed and supported Connect24 (C24) scripts for digital banking integration requirements.",
      "Worked on ISO API-related integration components supporting communication between banking applications.",
      "Developed and supported Newgen FIXML APIs and integration scripts.",
      "Worked with structured banking messages and interface logic to support data exchange between integrated applications.",
      "Supported integration testing, validation, troubleshooting and resolution of interface-related issues.",
      "Investigated API and script execution issues across connected banking applications and supporting services."
    ],
    stack: [
      "Infosys Finacle",
      "Finacle Internet Banking",
      "Connect24 (C24)",
      "ISO APIs",
      "Newgen",
      "FIXML",
      "API Integration",
      "Integration Scripts"
    ],
    status: "Delivered as part of banking digital channel and enterprise integration engagements.",
    links: []
  }

,
  
{
  id: "rag-graphrag",
  title: "Self-Hosted Naive RAG & GraphRAG Knowledge System",
  context: "Applied AI · Graph Engineering · Retrieval-Augmented Generation · Local Infrastructure",
  summary:
    "A self-hosted AI knowledge retrieval system combining vector search, knowledge graphs and locally hosted language models. Integrates document-grounded retrieval with relationship-aware graph traversal to answer questions across private documents and interconnected information without depending on external AI APIs.",
  problem:
    "Traditional language models lack direct access to private organisational knowledge, while conventional vector retrieval primarily identifies semantically similar content without necessarily capturing relationships between entities and records. The system explores a self-hosted architecture that combines semantic retrieval and graph traversal to provide contextually grounded answers involving both document content and interconnected information.",
  approach:
    "Built a retrieval architecture using Python, FastAPI, Ollama, Qdrant and Neo4j. Documents are processed into chunks, converted into embeddings and indexed in Qdrant for similarity search. Neo4j provides graph storage and Cypher-based traversal for exploring entities and their relationships. Retrieved document context and graph relationships are combined and passed to locally hosted language models for response generation. The services are independently structured and containerised using Docker Compose.",
  highlights: [
    "Implemented document ingestion, text chunking, embedding generation and vector indexing.",
    "Integrated Ollama for locally hosted embedding generation and language model inference.",
    "Used Qdrant for vector storage and semantic similarity retrieval.",
    "Modelled interconnected information as entities and relationships in Neo4j using Cypher.",
    "Combined vector similarity search with graph traversal to retrieve both relevant document passages and connected entity context.",
    "Developed the retrieval and generation workflows directly without relying on LangChain or LlamaIndex.",
    "Integrated graph-based and document-based context into LLM response generation.",
    "Containerised the application services with Docker Compose for self-hosted deployment.",
    "Designed independently inspectable ingestion, retrieval, graph traversal and generation components."
  ],
  stack: [
    "Python",
    "FastAPI",
    "Neo4j",
    "Cypher",
    "Qdrant",
    "Ollama",
    "Docker",
    "GraphRAG",
    "RAG",
    "Mistral 7B",
    "nomic-embed-text"
  ],
  status: "Working self-hosted implementation.",
  links: [
    // Add the actual repository URL when ready.
    { label: "GitHub", url: "https://github.com/HarunMuriuki/graphrag-app/tree/modelBM25" }
  ]
},


{
  id: "greenwise-travels",
  title: "Greenwise Travels – Website & Digital Booking Platform",
  context: "Full-Stack Development · Travel Technology · Business Automation",
  summary:
    "Engineered and deployed the Greenwise Travels website, building a digital platform for a Kenyan travel company offering tailor-made safaris, tours and travel services across Africa.",
  problem:
    "The business needed a professional digital presence to showcase its travel services, attract prospective customers and streamline enquiries and booking workflows.",
  approach:
    "Developed the frontend using Next.js and Tailwind CSS, with a Laravel backend. Built responsive interfaces and integrated lead capture and booking workflows to support customer enquiries, improve the booking pipeline and strengthen the company's online presence.",
  highlights: [
    "Engineered and deployed the website from frontend through backend integration.",
    "Developed responsive interfaces for travel services, destinations and tour packages.",
    "Implemented automated lead capture and booking workflows.",
    "Improved application architecture and performance.",
    "Worked on search visibility and digital campaign conversion."
  ],
  stack: [
    "Next.js",
    "React",
    "Tailwind CSS",
    "Laravel",
    "PHP"
  ],
  status: "Deployed and accessible online.",
  links: [
    {
      label: "Live Website",
      url: "https://greenwisetravels.com/"
    }
  ]
},

{
  id: "nakuja-project",
  title: "Nakuja Project – IoT & Embedded Systems Engineering",
  context: "Engineering Internship · IoT · Embedded Systems · Hardware Development",
  summary:
    "Contributed to the development of IoT-enabled rockets during an engineering internship at Nakuja Project, a JKUAT-based aerospace and rocketry initiative.",
  problem:
    "The project focused on developing indigenous rocketry capabilities through practical engineering, hardware development and the integration of electronic and embedded systems.",
  approach:
    "Participated in rocket development activities involving embedded systems and PCB fabrication, applying engineering and computing concepts to hardware development and IoT-based systems.",
  highlights: [
    "Contributed to the design and development of IoT-enabled rockets.",
    "Worked with embedded systems and electronic hardware.",
    "Gained practical experience in PCB fabrication and hardware integration.",
    "Participated in an engineering project whose rockets were successfully launched in Isiolo."
  ],
  stack: [
    "Embedded Systems",
    "Internet of Things (IoT)",
    "PCB Fabrication",
    "Electronics",
    "Hardware Engineering"
  ],
  status: "Engineering internship completed · September 2023 – January 2024.",
  links: [
    {
      label: "Nakuja Project",
      url: "https://nakujaproject.com/"
    }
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
      { label: "GitHub", url: "https://github.com/HarunMuriuki/Go-Ticketing-System" }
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
            <h4 className="mt-1.5 min-h-[3.25rem] font-calibri text-[20px] font-bold leading-[1.15] text-paper">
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
