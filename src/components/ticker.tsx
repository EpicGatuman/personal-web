"use client";

import { useEffect, useState } from "react";

export function Ticker() {
  const [time, setTime] = useState("");
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const fmt = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "Europe/Madrid",
      }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => {
      setTime(fmt());
      setUptime(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-line bg-bg/85 backdrop-blur-sm">
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 py-2 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] uppercase text-mute">
        <div className="flex items-center gap-5">
          <span className="flex items-center gap-2 text-accent">
            <span className="inline-block size-1.5 rounded-full bg-accent animate-pulse" />
            <span>Live</span>
          </span>
          <span className="hidden sm:inline text-fg-dim">
            sys: noir.matias.dev
          </span>
          <span className="hidden md:inline">load · 0.41 · 0.38 · 0.40</span>
          <span className="hidden lg:inline">mem · 1.7 / 4.0 GiB</span>
        </div>
        <div className="flex items-center gap-5">
          <span className="hidden sm:inline">build · #0231</span>
          <span className="hidden md:inline">uptime · {uptime}s</span>
          <span className="text-fg">{time || "··:··:··"} CET</span>
        </div>
      </div>
    </div>
  );
}
