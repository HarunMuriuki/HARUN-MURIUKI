"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";

const EMAIL = "harunnjihia455@gmail.com";
const GITHUB = "https://github.com/HarunMuriuki";
const LINKEDIN = "https://linkedin.com/in/harun-njihia";

export default function Contact() {
  const [copied, setCopied] = useState(false);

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
            href={GITHUB}
            className="riso-shadow-sm border-2 border-paper bg-paper px-4 py-2 text-ink transition-transform hover:-translate-y-0.5"
          >
            GITHUB
          </a>
          <a
            href={LINKEDIN}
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
  );
}