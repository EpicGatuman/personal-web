"use client";

import { experience } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./reveal";

export function Experience() {
  const { t } = useI18n();

  return (
    <section
      id="experience"
      className="relative px-6 sm:px-10 py-24 sm:py-32 border-t border-line"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <h2 className="display text-4xl sm:text-5xl text-fg mb-12">
            {t.experience.heading}
          </h2>
        </Reveal>

        <div className="divide-y divide-line border-t border-line">
          {experience.map((r) => (
            <Reveal key={r.id}>
              <article className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-8">
                <div className="md:col-span-3 font-mono text-[12px] tracking-[0.04em] text-mute">
                  <div className="text-fg-dim">{r.period}</div>
                  <div className="mt-1">
                    {r.org} · {r.location}
                  </div>
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-xl sm:text-2xl text-fg">
                    {t.experience.roles[r.id as keyof typeof t.experience.roles]}
                  </h3>
                  <p className="mt-2 text-fg-dim leading-relaxed max-w-[75ch]">
                    {t.experience.desc[r.id as keyof typeof t.experience.desc]}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
