"use client";

import Link from "next/link";
import { useI18n, LOCALES, type Locale } from "@/lib/i18n";

export function Nav() {
  const { t, locale, setLocale } = useI18n();

  const sections = [
    { href: "/#work", label: t.nav.work },
    { href: "/#experience", label: t.nav.experience },
    { href: "/#education", label: t.nav.education },
    { href: "/#awards", label: t.nav.awards },
  ];
  const pages = [
    { href: "/notes", label: t.nav.notes },
    { href: "/blog", label: t.nav.blog },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-line/60 bg-bg/70 backdrop-blur-md">
      <div className="mx-auto max-w-[1400px] flex items-center justify-between gap-6 px-6 sm:px-10 h-16">
        <Link href="/" className="display text-lg text-fg shrink-0">
          Matías Mora
        </Link>

        <nav className="hidden lg:flex items-center gap-6 font-mono text-[12px] tracking-[0.04em] text-fg-dim">
          {sections.map((l) => (
            <a key={l.href} href={l.href} className="link-underline hover:text-fg">
              {l.label}
            </a>
          ))}
          <span className="h-3 w-px bg-line" aria-hidden />
          {pages.map((l) => (
            <Link key={l.href} href={l.href} className="link-underline hover:text-fg">
              {l.label}
            </Link>
          ))}
          <a href="/#contact" className="link-underline hover:text-fg">
            {t.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em]">
          {LOCALES.map((l: Locale) => (
            <button
              key={l}
              onClick={() => setLocale(l)}
              aria-pressed={locale === l}
              className={`px-1.5 py-0.5 transition-colors ${
                locale === l ? "text-accent" : "text-mute hover:text-fg-dim"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
