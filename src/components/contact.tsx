import { profile } from "@/lib/data";
import { Reveal } from "./reveal";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  {
    label: "GitHub",
    value: `@${profile.github}`,
    href: `https://github.com/${profile.github}`,
  },
  { label: "Telegram", value: profile.telegram, href: "https://t.me/" },
  { label: "Location", value: profile.location },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="relative px-6 sm:px-10 py-32 sm:py-48 border-t border-line"
    >
      <div className="grid grid-cols-12 gap-4 sm:gap-8">
        <div className="col-span-12 sm:col-span-2 eyebrow">
          <Reveal>(Get · In Touch)</Reveal>
        </div>
        <div className="col-span-12 sm:col-span-10 space-y-12">
          <Reveal>
            <h2 className="display text-fg text-[14vw] sm:text-[10vw] leading-[0.9]">
              Let&apos;s build something
              <br />
              <span className="italic-serif text-accent">improbable</span>.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="italic-serif text-2xl sm:text-3xl text-fg-dim max-w-[34ch]">
              Open to: agentic systems, internal tools, ops automation, weird
              ideas with a clear constraint.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-baseline gap-4 group"
            >
              <span className="display text-fg text-5xl sm:text-7xl link-fancy">
                {profile.email}
              </span>
              <span className="display text-accent text-5xl sm:text-7xl transition-transform group-hover:translate-x-2">
                ↗
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-12 border-t border-line">
              {channels.map((c) => (
                <div key={c.label}>
                  <dt className="eyebrow text-mute">{c.label}</dt>
                  <dd className="mt-2 font-mono text-sm text-fg">
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          c.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="link-fancy"
                      >
                        {c.value}
                      </a>
                    ) : (
                      c.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
