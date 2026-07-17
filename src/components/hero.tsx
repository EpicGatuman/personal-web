"use client";

import { motion, useReducedMotion } from "motion/react";
import { profile } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

export function Hero() {
  const reduce = useReducedMotion();
  const { t } = useI18n();

  const lines = ["Matías", "Mora Molina"];

  return (
    <section
      id="top"
      className="relative min-h-[100dvh] flex flex-col justify-center px-6 sm:px-10 pt-24 pb-16"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[12px] tracking-[0.08em] text-mute">
          <span>{t.hero.standfirst}</span>
          <span className="text-line">/</span>
          <span className="flex items-center gap-2 text-fg-dim">
            <span className="inline-block size-1.5 rounded-full bg-accent" />
            {t.hero.available}
          </span>
        </div>

        {/* Name */}
        <h1 className="display mt-6 text-fg text-[15vw] leading-[0.92] sm:text-8xl">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              {reduce ? (
                <span className="block">{line}</span>
              ) : (
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.9,
                    delay: 0.05 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              )}
            </span>
          ))}
        </h1>

        {/* Tagline */}
        <p className="mt-8 max-w-[60ch] text-lg sm:text-2xl text-fg-dim leading-snug">
          {t.hero.tagline}
        </p>

        {/* Actions */}
        <div className="mt-10 flex flex-wrap items-center gap-6 font-mono text-[13px] tracking-[0.04em]">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 bg-accent text-bg px-4 py-2 transition-transform active:scale-[0.98]"
          >
            {t.hero.email} ↗
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline text-fg-dim hover:text-fg"
          >
            {t.hero.github} @{profile.github}
          </a>
        </div>
      </div>
    </section>
  );
}
