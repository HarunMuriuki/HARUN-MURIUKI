"use client";

import { useState } from "react";

const EMAIL = "harunnjihia455@gmail.com";

export default function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
      <a
        href={`mailto:${EMAIL}`}
        className="copy-xl min-w-0 max-w-full break-words font-serif leading-tight text-sun underline decoration-paper/25 underline-offset-4 transition-colors hover:decoration-sun"
      >
        {EMAIL}
      </a>
      <button
        type="button"
        onClick={copy}
        className="copy-sm shrink-0 border border-paper/20 px-3 py-1.5 text-paper/65 transition-colors hover:border-coral hover:text-coral"
      >
        {copied ? "Copied" : "Copy address"}
      </button>
    </div>
  );
}
