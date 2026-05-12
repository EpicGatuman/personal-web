import { honours } from "@/lib/data";
import { Reveal } from "./reveal";

const statusLabel: Record<string, string> = {
  won: "WIN",
  "in-progress": "VS",
  filed: "K.O.",
};

const statusColor: Record<string, string> = {
  won: "text-accent",
  "in-progress": "text-fg",
  filed: "text-fg-dim",
};

export function Honours() {
  return (
    <section
      id="honours"
      className="relative px-6 sm:px-10 py-24 sm:py-32 border-t border-line overflow-hidden"
    >
      {/* CRT scan-line texture, very subtle */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.045]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0 2px, var(--fg) 2px 3px)",
        }}
      />

      <div className="relative grid grid-cols-12 gap-4 sm:gap-8 mb-12">
        <div className="col-span-12 sm:col-span-2 eyebrow">
          <Reveal>(Honours · Roll)</Reveal>
        </div>
        <div className="col-span-12 sm:col-span-10">
          <Reveal>
            <h2 className="display text-fg text-[10vw] sm:text-[7vw] leading-[0.9]">
              World of <span className="italic-serif text-accent">fighters</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 italic-serif text-xl sm:text-2xl text-fg-dim max-w-[42ch]">
              Competition rounds I&apos;ve entered, won, or am still fighting.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-5">
        {honours.map((h, idx) => (
          <Reveal key={h.title} delay={0.05 * idx}>
            <article className="relative border border-line bg-bg-elev/40 backdrop-blur-sm p-5 sm:p-6 flex flex-col gap-4 h-full">
              {/* corner crosshairs */}
              <span className="absolute -top-1 -left-1 w-3 h-3 border-t border-l border-accent" />
              <span className="absolute -top-1 -right-1 w-3 h-3 border-t border-r border-accent" />
              <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b border-l border-accent" />
              <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b border-r border-accent" />

              <header className="flex items-baseline justify-between font-mono text-[10px] tracking-[0.22em] uppercase">
                <span className="text-mute">round 0{idx + 1}</span>
                <span className={`${statusColor[h.status]} font-mono`}>
                  {statusLabel[h.status]}
                </span>
              </header>

              <div className="flex items-baseline gap-3">
                <span className="display text-accent text-5xl leading-none">
                  {h.rank}
                </span>
                <span className="eyebrow text-fg-dim">rank</span>
              </div>

              <h3 className="display text-fg text-2xl sm:text-3xl leading-tight">
                {h.title}
              </h3>

              <dl className="grid grid-cols-3 gap-1 font-mono text-[11px] tracking-[0.12em] uppercase mt-auto">
                <dt className="text-mute">arena</dt>
                <dd className="col-span-2 text-fg-dim">{h.arena}</dd>
                <dt className="text-mute">opp.</dt>
                <dd className="col-span-2 text-fg-dim">{h.opponents}</dd>
                <dt className="text-mute">year</dt>
                <dd className="col-span-2 text-fg-dim">{h.year}</dd>
              </dl>

              <footer className="pt-3 border-t border-line flex items-center justify-between font-mono text-[10px] tracking-[0.22em] uppercase">
                <span className="text-mute">result</span>
                <span className={`${statusColor[h.status]} text-base font-normal`}>
                  {h.result}
                </span>
              </footer>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="mt-10 eyebrow text-fg-dim max-w-[60ch]">
          Insert coin to continue. Three rounds shown, more on the cabinet.
        </div>
      </Reveal>
    </section>
  );
}
