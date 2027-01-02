"use client";

import { useState, type FormEvent } from "react";

const EMAIL = "harunnjihia455@gmail.com";

export default function ContactForm() {
  const [notice, setNotice] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const topic = String(form.get("topic") ?? "Portfolio enquiry");
    const message = String(form.get("message") ?? "").trim();
    const subject = `${topic} — ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNotice("Your email app should open with your message ready to send.");
  }

  const fieldClass =
    "form-field mt-2 w-full border border-paper/15 bg-panel/70 px-[clamp(0.75rem,2vw,0.875rem)] py-[clamp(0.65rem,1.8vw,0.75rem)] text-paper placeholder:text-paper/30 outline-none transition-colors focus:border-coral";

  return (
    <form onSubmit={submit} className="space-y-[clamp(1rem,2.5vw,1.25rem)]">
      <div className="grid gap-[clamp(1rem,2.5vw,1.25rem)] sm:grid-cols-2">
        <label className="copy-sm min-w-0 text-paper/65">
          Your name
          <input
            className={fieldClass}
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Name"
            required
          />
        </label>
        <label className="copy-sm min-w-0 text-paper/65">
          Email address
          <input
            className={fieldClass}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </label>
      </div>

      <label className="copy-sm block text-paper/65">
        What would you like to discuss?
        <select className={fieldClass} name="topic" defaultValue="">
          <option value="" disabled>
            Choose a topic
          </option>
          <option>Core banking and fintech</option>
          <option>Applied AI and graph systems</option>
          <option>Software engineering</option>
          <option>Something else</option>
        </select>
      </label>

      <label className="copy-sm block text-paper/65">
        Message
        <textarea
          className={`${fieldClass} min-h-[clamp(8rem,24vw,9rem)] resize-y`}
          name="message"
          placeholder="A little context about what you have in mind…"
          required
          rows={5}
        />
      </label>

      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        <button
          type="submit"
          className="copy-sm inline-flex w-full items-center justify-center bg-coral px-[clamp(1rem,2.5vw,1.25rem)] py-[clamp(0.65rem,1.8vw,0.75rem)] font-medium text-night transition-colors hover:bg-paper sm:w-auto"
        >
          Prepare message <span aria-hidden className="ml-1">↗</span>
        </button>
        <p aria-live="polite" className="copy-xs text-paper/45">
          {notice || "This opens your email app to send the message."}
        </p>
      </div>
    </form>
  );
}
