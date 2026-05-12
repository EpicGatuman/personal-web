"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#honours", label: "Honours" },
  { href: "#education", label: "Edu" },
  { href: "#now", label: "Now" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Europe/Madrid",
      }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 mix-blend-difference">
      <div className="mx-auto max-w-[1600px] flex items-center justify-between px-6 sm:px-10 py-5 font-mono text-[11px] tracking-[0.18em] uppercase text-fg">
        <a href="#top" className="flex items-center gap-2">
          <span className="inline-block size-1.5 rounded-full bg-accent" />
          <span>Matías</span>
          <span className="text-fg-dim">/ {time || "··"} CET</span>
        </a>
        <nav className="hidden sm:flex gap-7">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="link-fancy">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="mailto:hi@matias.dev"
          className="link-fancy hidden sm:inline-block"
        >
          ↗ Available for work
        </a>
      </div>
    </header>
  );
}
