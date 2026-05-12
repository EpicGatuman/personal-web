import { manifesto } from "@/lib/data";
import { Reveal } from "./reveal";

export function Manifesto() {
  return (
    <section className="relative px-6 sm:px-10 py-32 sm:py-48 border-t border-line overflow-hidden">
      {/* Decorative dot grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, var(--fg) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative grid grid-cols-12 gap-4 sm:gap-8">
        <div className="col-span-12 sm:col-span-2 font-mono text-[11px] tracking-[0.18em] uppercase text-mute">
          <Reveal>
            <div>(A · Note)</div>
            <div className="mt-1 text-fg-dim">On the way of working</div>
          </Reveal>
        </div>
        <div className="col-span-12 sm:col-span-10">
          <Reveal delay={0.05}>
            <p className="italic-serif text-3xl sm:text-6xl text-fg leading-[1.05] max-w-[20ch]">
              <span className="text-accent">“</span>
              {manifesto}
              <span className="text-accent">”</span>
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-mute">
              <span className="inline-block w-8 h-px bg-mute" />
              <span>Filed under: working principles</span>
              <span className="text-fg-dim">·</span>
              <span className="text-fg-dim">no. 001</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
