const links = [
  ["About", "#about"],
  ["Expertise", "#expertise"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-paper/10 bg-night">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-[var(--section-pad-x)] py-3 md:flex-row md:justify-between md:gap-6 md:py-4">
        <a
          href="#top"
          className="copy-lg font-cinzel font-medium leading-tight tracking-tight text-paper"
        >
          Harun Muriuki
        </a>
        <nav aria-label="Primary" className="w-full md:ml-auto md:w-auto">
          <ul className="copy-xs flex flex-wrap items-center justify-center gap-x-[clamp(0.75rem,2vw,1.75rem)] gap-y-1 text-paper/60 md:justify-end">
            {links.map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-block py-0.5 transition-colors hover:text-paper"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-2 border-l border-paper/10 pl-[clamp(0.5rem,2vw,1rem)] md:gap-3">
              <a
                href="https://github.com/HarunMuriuki"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-6 w-6 items-center justify-center text-paper/45 transition-colors hover:text-paper"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.7 2.32 3.27 1.64.1-.72.4-1.21.72-1.49-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.71.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.09 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/in/harun-njihia"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-6 w-6 items-center justify-center text-paper/45 transition-colors hover:text-paper"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.7H4.98V9.2h2.95v9.5ZM6.46 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42ZM19.02 18.7h-2.94v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.82V9.2h2.82v1.3h.04c.39-.74 1.35-1.52 2.78-1.52 2.97 0 3.56 1.96 3.56 4.5v5.22Z" />
                </svg>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
