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
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-3 sm:flex-row sm:justify-between sm:gap-6 sm:px-8 sm:py-4">
        <a
          href="#top"
          className="font-serif text-lg font-medium tracking-tight text-paper"
        >
          Harun Muriuki
        </a>
        <nav aria-label="Primary" className="sm:ml-auto">
          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[12px] text-paper/60 sm:justify-end sm:gap-x-7 sm:text-[13px]">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="transition-colors hover:text-paper">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
