"use client";

import { profile } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./reveal";

export function Contact() {
  const { t } = useI18n();

  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "GitHub", value: `@${profile.github}`, href: profile.githubUrl },
    ...(profile.linkedin
      ? [{ label: "LinkedIn", value: "in/matiasmoramolina", href: profile.linkedin }]
      : []),
  ];

  return (
    <section
      id="contact"
      className="relative px-6 sm:px-10 py-24 sm:py-40 border-t border-line"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <h2 className="display text-5xl sm:text-7xl text-fg leading-[0.95]">
            {t.contact.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-6 text-lg sm:text-xl text-fg-dim max-w-[52ch] leading-relaxed">
            {t.contact.body}
          </p>
        </Reveal>

        <Reveal delay={0.14}>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-10 inline-flex items-baseline gap-3"
          >
            <span className="display text-3xl sm:text-5xl text-fg link-underline break-all">
              {profile.email}
            </span>
            <span className="text-accent text-3xl sm:text-5xl transition-transform group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </Reveal>

        <Reveal delay={0.2}>
          <dl className="mt-16 grid grid-cols-2 sm:grid-cols-3 gap-8 pt-8 border-t border-line">
            {channels.map((c) => (
              <div key={c.label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-mute">
                  {c.label}
                </dt>
                <dd className="mt-2 font-mono text-sm">
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="link-underline text-fg-dim hover:text-fg"
                  >
                    {c.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
