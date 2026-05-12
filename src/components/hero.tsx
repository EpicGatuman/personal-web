"use client";

import { motion, useReducedMotion } from "motion/react";
import { Seal } from "./seal";

export function Hero() {
  const reduce = useReducedMotion();

  const lines = ["Matías", "Mora."];

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-end px-6 sm:px-10 pb-28 sm:pb-32 pt-32 overflow-hidden"
    >
      {/* Rotating seal top-right */}
      <div className="absolute right-6 sm:right-10 top-20 hidden sm:block text-fg-dim">
        <Seal size={150} />
      </div>

      {/* Eyebrow grid – top */}
      <div className="absolute top-28 left-6 sm:left-10 right-48 sm:right-56 grid grid-cols-12 gap-4 font-mono text-[11px] tracking-[0.18em] uppercase text-mute pointer-events-none">
        <div className="col-span-6 sm:col-span-4">
          <div className="text-fg-dim">[ Index ]</div>
          <div className="mt-1">00 · Person</div>
        </div>
        <div className="col-span-6 sm:col-span-4">
          <div className="text-fg-dim">[ Coordinates ]</div>
          <div className="mt-1">41.39° N · 2.16° E</div>
        </div>
        <div className="col-span-12 sm:col-span-4 hidden sm:block">
          <div className="text-fg-dim">[ Discipline ]</div>
          <div className="mt-1">Engineering · Agents · Ops</div>
        </div>
      </div>

      {/* Vertical rail – right */}
      <div className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-3 font-mono text-[10px] tracking-[0.28em] uppercase text-mute pointer-events-none [writing-mode:vertical-rl]">
        <span className="text-fg-dim">Field Recording</span>
        <span className="inline-block w-px h-12 bg-mute" />
        <span>OS · BCN · 2026</span>
        <span className="inline-block w-px h-12 bg-mute" />
        <span className="text-accent">↓</span>
      </div>

      {/* Name */}
      <div className="relative">
        <h1 className="display text-fg text-[18vw] sm:text-[16vw] leading-[0.86]">
          {lines.map((line, li) => (
            <span key={li} className="block overflow-hidden">
              {reduce ? (
                <span>{line}</span>
              ) : (
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 1.1,
                    delay: 0.1 + li * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              )}
            </span>
          ))}
        </h1>

        {/* Accent dot inside name */}
        <span className="absolute right-12 sm:right-24 bottom-3 size-3 sm:size-5 rounded-full bg-accent shadow-[0_0_60px_12px_oklch(0.66_0.22_30/0.45)]" />

      </div>

      {/* Tagline row */}
      <div className="mt-12 sm:mt-16 grid grid-cols-12 gap-4 sm:gap-8 items-end">
        <p className="col-span-12 sm:col-span-7 italic-serif text-3xl sm:text-5xl text-fg-dim leading-[1.05]">
          Data scientist and mathematician working at the seam of{" "}
          <span className="text-fg">optimization</span>,{" "}
          <span className="text-fg">forecasting</span>, and the messy real
          world.
        </p>
        <div className="col-span-12 sm:col-span-5 sm:justify-self-end font-mono text-[11px] tracking-[0.18em] uppercase text-mute space-y-2">
          <div className="flex items-center gap-2">
            <span className="inline-block size-1.5 bg-accent rounded-full animate-pulse" />
            <span>Currently shipping from Barcelona</span>
          </div>
          <div className="text-fg-dim">Scroll ↓ for selected work</div>
          <div className="pt-2 border-t border-line text-mute">
            41.39° N · 2.16° E · CET
          </div>
        </div>
      </div>

      {/* Background atmospheric noise — concentric circles */}
      <svg
        aria-hidden
        className="absolute inset-0 -z-10 w-full h-full opacity-[0.06] mix-blend-screen"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="hg" cx="80%" cy="20%" r="70%">
            <stop offset="0%" stopColor="oklch(0.66 0.22 30)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#hg)" />
      </svg>
    </section>
  );
}
