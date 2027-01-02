"use client";

import { useId, useState, type ReactNode } from "react";
import useIsMobile from "./useIsMobile";

export default function MobileCollapse({
  eyebrow,
  title,
  description,
  titleClassName = "",
  defaultOpen = false,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  titleClassName?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const toggle = () => setOpen((value) => !value);

  if (!isMobile) {
    return (
      <>
        <p className="copy-xs text-coral/90">{eyebrow}</p>
        <h3 className={`mt-2 ${titleClassName}`}>{title}</h3>
        {children}
      </>
    );
  }

  return (
    <>
      <h3 className="m-0">
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          className="flex w-full items-start justify-between gap-3 text-left"
        >
          <span className="min-w-0">
            <span className="copy-xs block font-sans font-normal tracking-normal text-coral/90">
              {eyebrow}
            </span>
            <span className={`mt-2 block ${titleClassName}`}>{title}</span>
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            className={`mt-1 h-5 w-5 shrink-0 text-coral transition-transform duration-200 ${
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
        </button>
      </h3>
      {description && (
        <p className="copy-sm mt-3 max-w-[62ch] text-paper/60">
          {description}
        </p>
      )}
      {!open && (
        <div className="mt-4">
          <button
            type="button"
            onClick={toggle}
            aria-expanded={open}
            aria-controls={open ? panelId : undefined}
            className="copy-sm group inline-flex items-center gap-1.5 border-b border-paper/25 pb-1 text-left font-medium text-paper/75 transition-colors hover:border-coral hover:text-coral"
          >
            Read more
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4 shrink-0 text-coral"
            >
              <path
                d="M5 7.5 10 12.5 15 7.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}
      {open && <div id={panelId}>{children}</div>}
    </>
  );
}
