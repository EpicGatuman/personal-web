import { stack } from "@/lib/data";
import { Reveal } from "./reveal";

export function Stack() {
  // duplicate for seamless marquee
  const items = [...stack, ...stack];
  // alt row reversed
  const reversed = [...stack].reverse();
  const alt = [...reversed, ...reversed];

  return (
    <section
      id="stack"
      className="relative py-24 sm:py-32 border-t border-line overflow-hidden"
    >
      <div className="px-6 sm:px-10 grid grid-cols-12 gap-4 sm:gap-8 mb-12">
        <div className="col-span-12 sm:col-span-2 eyebrow">
          <Reveal>(Tools · Stack)</Reveal>
        </div>
        <div className="col-span-12 sm:col-span-10">
          <Reveal>
            <p className="italic-serif text-2xl sm:text-4xl text-fg-dim max-w-[28ch]">
              The instruments I reach for first. Sharp where it matters, boring
              where it shouldn&apos;t.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="relative space-y-3">
        <div className="marquee-track flex gap-12 whitespace-nowrap will-change-transform">
          {items.map((s, i) => (
            <div
              key={`${s}-${i}`}
              className="flex items-center gap-12 display text-[7vw] sm:text-[5vw] leading-none"
            >
              <span className="text-fg-dim hover:text-accent transition-colors">
                {s}
              </span>
              <span className="text-accent">✻</span>
            </div>
          ))}
        </div>
        <div
          className="marquee-track flex gap-10 whitespace-nowrap will-change-transform"
          style={{ animationDuration: "62s", animationDirection: "reverse" }}
        >
          {alt.map((s, i) => (
            <div
              key={`${s}-alt-${i}`}
              className="flex items-center gap-10 font-mono uppercase tracking-[0.18em] text-[1.1rem] sm:text-[1.4rem] leading-none text-mute"
            >
              <span className="text-fg-dim">/{s.toLowerCase().replace(/[^a-z0-9]/g, "-")}</span>
              <span className="text-accent">·</span>
            </div>
          ))}
        </div>
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-bg to-transparent" />
      </div>
    </section>
  );
}
