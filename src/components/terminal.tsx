"use client";

import { useEffect, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

const lines = [
  { prompt: "matias@noir", path: "~", cmd: "whoami" },
  { out: "matias.mendez · operator · barcelona" },
  { prompt: "matias@noir", path: "~", cmd: "uptime" },
  { out: " 02:47:12  up  61 days, 14:22,  load average: 0.41, 0.38, 0.40" },
  { prompt: "matias@noir", path: "~/projects", cmd: "ls -t | head" },
  { out: "personal-web/" },
  { out: "damm-smart-truck/" },
  { out: "claude-dotfiles/" },
  { out: "telegram-bot/" },
  { prompt: "matias@noir", path: "~", cmd: "cat now.md" },
  { out: "shipping agents that survive Tuesdays." },
  { prompt: "matias@noir", path: "~", cmd: "_", blink: true },
];

export function Terminal() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [visible, setVisible] = useState(reduce ? lines.length : 0);

  useEffect(() => {
    if (reduce || !inView) return;
    if (visible >= lines.length) return;
    const t = setTimeout(() => setVisible((v) => v + 1), 180);
    return () => clearTimeout(t);
  }, [visible, inView, reduce]);

  return (
    <section className="relative px-6 sm:px-10 py-24 sm:py-32 border-t border-line">
      <div className="grid grid-cols-12 gap-4 sm:gap-8 mb-10">
        <div className="col-span-12 sm:col-span-2 eyebrow">(Field · Log)</div>
        <div className="col-span-12 sm:col-span-10">
          <p className="italic-serif text-2xl sm:text-4xl text-fg-dim max-w-[36ch]">
            A peek at the machine on the other side of this site.
          </p>
        </div>
      </div>

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-4xl mx-auto"
      >
        {/* top chrome */}
        <div className="flex items-center justify-between border border-line border-b-0 px-4 py-2 bg-bg-elev font-mono text-[10px] tracking-[0.18em] uppercase text-mute">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-accent" />
            <span className="size-2 rounded-full bg-fg-dim" />
            <span className="size-2 rounded-full bg-mute" />
          </div>
          <span className="text-fg-dim">noir · zsh · 80x24</span>
          <span>ssh matias@noir.matias.dev</span>
        </div>

        <div className="border border-line bg-bg-elev/60 backdrop-blur-sm font-mono text-[13px] sm:text-[14px] leading-[1.55] p-5 sm:p-7 min-h-[280px] sm:min-h-[340px]">
          {lines.slice(0, visible).map((l, i) =>
            "cmd" in l ? (
              <div key={i} className="flex flex-wrap gap-2">
                <span className="text-accent">{l.prompt}</span>
                <span className="text-mute">:</span>
                <span className="text-fg-dim">{l.path}</span>
                <span className="text-mute">$</span>
                <span className="text-fg">
                  {l.cmd}
                  {l.blink && <span className="caret ml-1" />}
                </span>
              </div>
            ) : (
              <div key={i} className="text-fg-dim pl-0">
                {l.out}
              </div>
            ),
          )}
        </div>
      </motion.div>
    </section>
  );
}
