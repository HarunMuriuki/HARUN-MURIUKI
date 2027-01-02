"use client";

import { useState } from "react";
import useIsMobile from "./useIsMobile";

export type ExpertiseGroup = {
  title: string;
  intro: string;
  capabilities: { title: string; description: string }[];
  technologies: string[];
};

function Capabilities({ group }: { group: ExpertiseGroup }) {
  return (
    <>
      <div className="grid gap-x-[clamp(1.25rem,2.5vw,2rem)] gap-y-5 sm:grid-cols-2">
        {group.capabilities.map((capability) => (
          <article key={capability.title} className="min-w-0">
            <h4 className="copy-base font-calibri font-bold text-paper/90 underline decoration-paper/30 underline-offset-2">
              {capability.title}
            </h4>
            <p className="copy-sm mt-1.5 max-w-[52ch] text-paper/55">
              {capability.description}
            </p>
          </article>
        ))}
      </div>
      <div className="mt-6 border-t border-paper/10 pt-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="copy-2xs shrink-0 font-medium uppercase tracking-[0.12em] text-coral/80">
            Technologies
          </span>
          <ul className="copy-xs flex flex-wrap gap-x-2 text-paper/50">
            {group.technologies.map((technology, index) => (
              <li key={technology}>
                {technology}
                {index < group.technologies.length - 1 ? " ·" : ""}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className={`mt-0.5 h-5 w-5 shrink-0 text-coral transition-transform duration-200 ${
        open ? "rotate-180" : ""
      }`}
    >
      <path
        d="M5 7.5 10 12.5 15 7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Expertise({ groups }: { groups: ExpertiseGroup[] }) {
  const isMobile = useIsMobile();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (isMobile) {
    return (
      <div>
        {groups.map((group, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={group.title}
              className="border-t border-paper/10 first:border-t-0"
            >
              <h3 className="copy-xl font-cinzel font-medium text-paper">
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex((current) =>
                      current === index ? null : index,
                    )
                  }
                  aria-expanded={isOpen}
                  aria-controls={`expertise-panel-${index}`}
                  className="flex w-full items-start justify-between gap-3 py-[clamp(1rem,3vw,1.25rem)] text-left"
                >
                  <span className="min-w-0">{group.title}</span>
                  <Chevron open={isOpen} />
                </button>
              </h3>
              {isOpen && (
                <div
                  id={`expertise-panel-${index}`}
                  className="pb-[clamp(1rem,3vw,1.25rem)]"
                >
                  <p className="copy-sm max-w-[46ch] text-paper/55">
                    {group.intro}
                  </p>
                  <div className="mt-4">
                    <Capabilities group={group} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div>
      {groups.map((group) => (
        <div
          key={group.title}
          className="border-t border-paper/10 py-[clamp(1.5rem,3.2vw,1.75rem)] first:border-t-0 first:pt-0 last:pb-0"
        >
          <div className="grid gap-[clamp(1rem,2.5vw,1.5rem)] lg:grid-cols-[minmax(0,220px)_minmax(0,1fr)] lg:gap-[clamp(1.75rem,4vw,2.5rem)]">
            <div className="min-w-0">
              <h3 className="copy-xl font-cinzel font-medium text-paper">
                {group.title}
              </h3>
              <p className="copy-base mt-2 max-w-[46ch] text-paper/55">
                {group.intro}
              </p>
            </div>
            <div className="min-w-0">
              <Capabilities group={group} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
