"use client";

import { projects } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./reveal";

// Muted, hue-tinted preview backgrounds (not AI-purple; each stays inside the dark theme).
const tints = [
  "linear-gradient(135deg, oklch(0.32 0.09 32), oklch(0.2 0.04 32))",
  "linear-gradient(135deg, oklch(0.3 0.06 150), oklch(0.19 0.03 150))",
  "linear-gradient(135deg, oklch(0.3 0.06 250), oklch(0.19 0.03 250))",
  "linear-gradient(135deg, oklch(0.31 0.05 80), oklch(0.2 0.03 80))",
  "linear-gradient(135deg, oklch(0.3 0.06 300), oklch(0.19 0.03 300))",
  "linear-gradient(135deg, oklch(0.3 0.05 200), oklch(0.19 0.03 200))",
  "linear-gradient(135deg, oklch(0.31 0.05 40), oklch(0.2 0.03 40))",
];

export function Work() {
  const { t } = useI18n();

  return (
    <section
      id="work"
      className="relative px-6 sm:px-10 py-24 sm:py-32 border-t border-line"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <h2 className="display text-4xl sm:text-5xl text-fg mb-12">
            {t.work.heading}
          </h2>
        </Reveal>

        <ul className="border-t border-line">
          {projects.map((p, idx) => (
            <li key={p.id} className="proj-row relative border-b border-line">
              <Reveal>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid grid-cols-12 gap-4 sm:gap-8 items-baseline py-7 sm:py-8 group"
                >
                  <div className="col-span-2 sm:col-span-1 font-mono text-[12px] text-mute pt-1">
                    {String(idx + 1).padStart(2, "0")}
                  </div>

                  <div className="col-span-10 sm:col-span-4">
                    <h3 className="proj-title display text-2xl sm:text-3xl leading-tight text-fg">
                      {p.title}
                    </h3>
                    {p.award && (
                      <span className="mt-1 inline-block font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                        {p.id === "liver" ? "2nd place" : "UdL award"}
                      </span>
                    )}
                  </div>

                  <p className="col-span-12 sm:col-span-4 text-fg-dim leading-relaxed max-w-[46ch]">
                    {t.projects[p.id as keyof typeof t.projects]}
                  </p>

                  <div className="col-span-12 sm:col-span-3 sm:text-right font-mono text-[12px] text-mute">
                    <div className="text-fg-dim">{p.year}</div>
                    <div className="mt-1 truncate">{p.tags.join(" · ")}</div>
                    <div className="mt-1 text-mute group-hover:text-accent transition-colors">
                      github ↗
                    </div>
                  </div>

                  <div
                    className="proj-preview"
                    style={{ background: tints[idx % tints.length] }}
                    aria-hidden
                  >
                    <div className="absolute inset-0 grid place-items-center px-6 text-center font-mono text-[11px] tracking-[0.14em] uppercase text-fg/80">
                      {p.tags.join(" · ")}
                    </div>
                  </div>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
