import { projects } from "@/lib/data";
import { Reveal } from "./reveal";

const swatches = [
  "linear-gradient(135deg, oklch(0.66 0.22 30) 0%, oklch(0.30 0.10 30) 100%)",
  "linear-gradient(135deg, oklch(0.55 0.10 260) 0%, oklch(0.22 0.05 270) 100%)",
  "linear-gradient(135deg, oklch(0.75 0.13 140) 0%, oklch(0.30 0.07 150) 100%)",
  "linear-gradient(135deg, oklch(0.78 0.12 75) 0%, oklch(0.32 0.05 70) 100%)",
  "linear-gradient(135deg, oklch(0.70 0.16 330) 0%, oklch(0.28 0.08 340) 100%)",
  "linear-gradient(135deg, oklch(0.62 0.10 200) 0%, oklch(0.24 0.05 210) 100%)",
];

export function Work() {
  return (
    <section
      id="work"
      className="relative px-6 sm:px-10 py-24 sm:py-32 border-t border-line"
    >
      <div className="grid grid-cols-12 gap-4 sm:gap-8 mb-16">
        <div className="col-span-12 sm:col-span-2 eyebrow">
          <Reveal>(Selected · Work)</Reveal>
        </div>
        <div className="col-span-12 sm:col-span-10">
          <Reveal>
            <h2 className="display text-fg text-[10vw] sm:text-[7vw] leading-[0.9]">
              Things I&apos;ve <span className="italic-serif">made</span>.
            </h2>
          </Reveal>
        </div>
      </div>

      <ul className="border-t border-line">
        {projects.map((p, idx) => (
          <li key={p.index} className="proj-row group border-b border-line">
            <Reveal>
              <a
                href={p.href ?? "#"}
                target={p.href ? "_blank" : undefined}
                rel={p.href ? "noopener noreferrer" : undefined}
                className="grid grid-cols-12 gap-4 sm:gap-8 items-baseline py-8 sm:py-10"
              >
                <div className="col-span-2 sm:col-span-1 eyebrow text-fg-dim flex items-center gap-2">
                  <span
                    aria-hidden
                    className="inline-block size-2.5 rounded-sm shrink-0"
                    style={{ background: swatches[idx % swatches.length] }}
                  />
                  <span>[{p.index}]</span>
                </div>
                <div className="col-span-10 sm:col-span-5 flex items-baseline gap-3">
                  <h3 className="proj-title display text-[7vw] sm:text-[3.6vw] leading-[1]">
                    {p.title}
                  </h3>
                  {p.accent && (
                    <span className="hidden sm:inline-block size-2 rounded-full bg-accent translate-y-[-1.4em]" />
                  )}
                </div>
                <p className="col-span-12 sm:col-span-4 text-fg-dim text-base sm:text-lg max-w-[42ch]">
                  {p.blurb}
                </p>
                <div className="col-span-12 sm:col-span-2 sm:text-right eyebrow text-fg-dim">
                  <div>{p.year}</div>
                  {p.award && (
                    <div className="mt-1 text-accent">★ {p.award}</div>
                  )}
                  <div className="mt-1 text-mute">↗ open</div>
                </div>

                {/* hover preview block (decorative gradient) */}
                <div
                  className="proj-image"
                  style={{
                    background: swatches[idx % swatches.length],
                  }}
                >
                  <div className="absolute inset-0 grid place-items-center font-mono text-[11px] tracking-[0.18em] uppercase text-fg">
                    {p.tags.join(" · ")}
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-fg/80">
                    <span>{p.role}</span>
                    <span>{p.index}</span>
                  </div>
                </div>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="mt-10 eyebrow text-fg-dim max-w-[60ch]">
        <Reveal>
          Six of the public ones. Email for the boring ones, there is wisdom in
          those too.
        </Reveal>
      </div>
    </section>
  );
}
