"use client";

import { education, distinctions } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./reveal";

export function Education() {
  const { t } = useI18n();

  return (
    <section
      id="education"
      className="relative px-6 sm:px-10 py-24 sm:py-32 border-t border-line"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <h2 className="display text-4xl sm:text-5xl text-fg mb-12">
            {t.education.heading}
          </h2>
        </Reveal>

        {/* Degrees */}
        <div className="divide-y divide-line border-t border-line">
          {education.map((e) => (
            <Reveal key={e.id}>
              <article className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-8">
                <div className="md:col-span-3 font-mono text-[12px] text-mute">
                  {e.period}
                </div>
                <div className="md:col-span-6">
                  <h3 className="text-xl sm:text-2xl text-fg">{e.school}</h3>
                  <p className="mt-2 text-fg-dim leading-relaxed max-w-[60ch]">
                    {t.education.notes[e.id as keyof typeof t.education.notes]}
                  </p>
                </div>
                {e.stats && (
                  <dl className="md:col-span-3 flex flex-wrap gap-x-6 gap-y-3 md:justify-end">
                    {e.stats.map((s) => (
                      <div key={s.kind} className="md:text-right">
                        <dt className="font-mono text-[24px] text-accent leading-none">
                          {s.value}
                        </dt>
                        <dd className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
                          {t.education.statLabel[s.kind]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        {/* Distinctions */}
        <Reveal>
          <div className="mt-16">
            <h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-mute mb-5">
              {t.education.distinctions}
            </h3>
            <ul className="flex flex-wrap gap-2">
              {distinctions.map((d) => (
                <li
                  key={d}
                  className="border border-line px-3 py-1.5 text-sm text-fg-dim"
                >
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
