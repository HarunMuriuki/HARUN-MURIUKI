"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import SectionHeading from "./SectionHeading";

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

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <section id="experience" className="relative z-10 mx-auto max-w-3xl px-5 py-20 sm:px-10">
      <SectionHeading tag="04 — EXPERIENCE" title="WHERE I'VE WORKED" />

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
    </section>
  );
}