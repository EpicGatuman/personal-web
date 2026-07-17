"use client";

import { awards } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { Reveal } from "./reveal";

export function Awards() {
  const { t } = useI18n();

  return (
    <section
      id="awards"
      className="relative px-6 sm:px-10 py-24 sm:py-32 border-t border-line"
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <h2 className="display text-4xl sm:text-5xl text-fg mb-12">
            {t.awards.heading}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
          {awards.map((id) => {
            const item = t.awards.items[id as keyof typeof t.awards.items];
            return (
              <Reveal key={id}>
                <div className="border-t border-line pt-5">
                  <h3 className="text-lg text-fg">{item.title}</h3>
                  <p className="mt-2 text-fg-dim leading-relaxed max-w-[52ch]">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
