"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const navSections: [string, string][] = [
  ["stack", "STACK"],
  ["about", "ABOUT"],
  ["pipeline", "PIPELINE"],
  ["experience", "WORK"],
  ["projects", "BUILDS"],
  ["contact", "HELLO"],
];

export default function Nav() {
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navSections.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX: bar }}
        className="fixed inset-x-0 top-0 z-[65] h-1 origin-left bg-coral"
      />
      <nav className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-[65] w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 md:bottom-auto md:top-4">
        <ul className="riso-shadow-sm flex items-center justify-between gap-1 overflow-x-auto border-2 border-paper bg-black/85 px-2 py-1.5 backdrop-blur-md">
          {navSections.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`block px-2 py-1 font-body text-[11px] transition-colors sm:text-xs ${
                  active === id
                    ? "bg-coral text-ink"
                    : "text-paper/70 hover:text-paper"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}