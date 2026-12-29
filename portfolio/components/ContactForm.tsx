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
    "mt-2 w-full border border-paper/15 bg-panel/70 px-3 py-2.5 text-[14px] text-paper placeholder:text-paper/30 outline-none transition-colors focus:border-coral";

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-[13px] text-paper/65">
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
        <label className="text-[13px] text-paper/65">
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

      <label className="block text-[13px] text-paper/65">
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

      <label className="block text-[13px] text-paper/65">
        Message
        <textarea
          className={`${fieldClass} min-h-36 resize-y`}
          name="message"
          placeholder="A little context about what you have in mind…"
          required
          rows={5}
        />
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="bg-coral px-4 py-2.5 text-[14px] font-medium text-night transition-colors hover:bg-paper"
        >
          Prepare message <span aria-hidden>↗</span>
        </button>
        <p aria-live="polite" className="text-[12px] text-paper/45">
          {notice || "This opens your email app to send the message."}
        </p>
      </div>
    </form>
  );
}
