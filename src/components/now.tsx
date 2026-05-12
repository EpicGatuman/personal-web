import { nowItems } from "@/lib/data";
import { Reveal } from "./reveal";

export function Now() {
  return (
    <section
      id="now"
      className="relative px-6 sm:px-10 py-24 sm:py-32 border-t border-line"
    >
      <div className="grid grid-cols-12 gap-4 sm:gap-8">
        <div className="col-span-12 sm:col-span-2 eyebrow">
          <Reveal>(Right · Now)</Reveal>
        </div>

        <div className="col-span-12 sm:col-span-10">
          <Reveal>
            <h2 className="display text-fg text-[12vw] sm:text-[8vw] leading-[0.9] mb-12">
              <span className="italic-serif">/now</span>
              <span className="caret ml-2 align-baseline" />
            </h2>
          </Reveal>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10 max-w-4xl">
            {nowItems.map((item, idx) => (
              <Reveal key={item.label} delay={0.05 * idx}>
                <div className="border-l border-line pl-5">
                  <dt className="eyebrow text-fg-dim">{item.label}</dt>
                  <dd className="mt-2 italic-serif text-2xl sm:text-3xl text-fg leading-tight">
                    {item.value}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.2}>
            <div className="mt-14 eyebrow text-mute flex items-center gap-3">
              <span className="inline-block w-8 h-px bg-mute" />
              Updated automatically by a cron. Last refresh {newDate()}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function newDate() {
  return new Date().toISOString().slice(0, 10);
}
