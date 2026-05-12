import { education } from "@/lib/data";
import { Reveal } from "./reveal";

export function Education() {
  return (
    <section
      id="education"
      className="relative px-6 sm:px-10 py-24 sm:py-32 border-t border-line"
    >
      <div className="grid grid-cols-12 gap-4 sm:gap-8 mb-12">
        <div className="col-span-12 sm:col-span-2 eyebrow">
          <Reveal>(Schooling · Notes)</Reveal>
        </div>
        <div className="col-span-12 sm:col-span-10">
          <Reveal>
            <h2 className="display text-fg text-[10vw] sm:text-[7vw] leading-[0.9]">
              Where the <span className="italic-serif">maths</span> came from.
            </h2>
          </Reveal>
        </div>
      </div>

      <ol className="relative grid grid-cols-12 gap-4 sm:gap-8">
        {education.map((e, idx) => (
          <li
            key={e.degree}
            className="col-span-12 grid grid-cols-12 gap-4 sm:gap-8 border-t border-line py-8 sm:py-10"
          >
            <Reveal as="div" className="col-span-12 sm:col-span-2 eyebrow text-fg-dim">
              [0{idx + 1}] · {e.period}
            </Reveal>
            <Reveal as="div" delay={0.05} className="col-span-12 sm:col-span-7">
              <h3 className="display text-fg text-3xl sm:text-5xl leading-[1.05]">
                {e.degree}
              </h3>
              <p className="mt-3 italic-serif text-xl sm:text-2xl text-fg-dim max-w-[44ch]">
                {e.school}
              </p>
            </Reveal>
            <Reveal as="div" delay={0.1} className="col-span-12 sm:col-span-3 font-mono text-[12px] tracking-[0.08em] text-mute leading-relaxed max-w-[36ch]">
              {e.note}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
