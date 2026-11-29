import SectionHeading from "./SectionHeading";

const facts: [string, string][] = [
  ["BASED", "Nairobi, Kenya"],
  ["NOW", "Finacle Engineer & Software Developer, E&M Technology House"],
  ["SINCE", "February 2025"],
  ["EDU", "BSc Mathematics & Computer Science, JKUAT (2024, Second Class Upper)"],
  ["FOCUS", "Finacle × AI × Full-stack"],
];

export default function About() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-5xl px-5 py-20 sm:px-10">
      <SectionHeading tag="02 — ABOUT" title="WHO'S BUILDING THIS" />
      <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
        <div className="border-2 border-paper/25 bg-black/70 p-6 backdrop-blur-sm">
          <p className="font-body text-base leading-relaxed text-paper/85 sm:text-lg">
            I&apos;m Harun Njihia Muriuki, an AI Engineer and Finacle core
            banking engineer in Nairobi. I build LLM-powered systems (RAG,
            semantic search, graph-based analytics) and I understand the
            banking data, transaction flows and production constraints they
            have to run on.
          </p>
          <p className="mt-4 font-body text-base leading-relaxed text-paper/85 sm:text-lg">
            My full-stack background (Python, FastAPI, Django, React/Next.js,
            Go, Java) lets me take an AI feature from data ingestion to API
            to user interface. I work with self-hosted open-source LLM
            stacks, in regulated, uptime-critical environments.
          </p>
        </div>
        <dl className="riso-shadow-sm h-fit border-2 border-ink bg-paper p-5 font-body text-sm text-ink">
          {facts.map(([k, v]) => (
            <div key={k} className="flex gap-3 border-b border-ink/15 py-2 last:border-0">
              <dt className="w-14 shrink-0 text-[11px] opacity-60">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}