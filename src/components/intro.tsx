"use client";

import { useI18n } from "@/lib/i18n";
import { Reveal } from "./reveal";

export function Intro() {
  const { t } = useI18n();
  return (
    <section className="relative px-6 sm:px-10 py-24 sm:py-32 border-t border-line">
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Reveal className="lg:col-span-5">
          <h2 className="display text-4xl sm:text-5xl text-fg leading-[1.05] max-w-[16ch]">
            {t.intro.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
          <p className="text-lg sm:text-xl text-fg-dim leading-relaxed max-w-[70ch]">
            {t.intro.body}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
