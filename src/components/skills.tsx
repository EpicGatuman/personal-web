"use client";

import { skills, languages } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./reveal";

function Pills({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li key={s} className="border border-line px-3 py-1.5 text-sm text-fg-dim">
          {s}
        </li>
      ))}
    </ul>
  );
}

export function Skills() {
  const { t } = useI18n();

  const groups = [
    { label: t.skills.math, items: skills.math },
    { label: t.skills.interests, items: skills.interests },
    { label: t.skills.tools, items: skills.tools },
  ];

  return (
    <section className="relative px-6 sm:px-10 py-24 sm:py-32 border-t border-line">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <h2 className="display text-4xl sm:text-5xl text-fg mb-12">
            {t.skills.heading}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-8 space-y-9">
            {groups.map((g) => (
              <Reveal key={g.label}>
                <div>
                  <h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-mute mb-4">
                    {g.label}
                  </h3>
                  <Pills items={g.items} />
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.08} className="md:col-span-4">
            <h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-mute mb-4">
              {t.skills.languages}
            </h3>
            <dl className="divide-y divide-line border-t border-line">
              {languages.map((l) => (
                <div key={l.name} className="flex items-baseline justify-between py-2.5">
                  <dt className="text-fg-dim">{l.name}</dt>
                  <dd className="font-mono text-[12px] text-mute">
                    {t.skills.level[l.levelKey as keyof typeof t.skills.level]}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
