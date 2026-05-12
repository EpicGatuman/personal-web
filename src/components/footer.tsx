export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative px-6 sm:px-10 py-10 border-t border-line">
      <div className="grid grid-cols-12 gap-4 sm:gap-8 font-mono text-[11px] tracking-[0.18em] uppercase text-mute">
        <div className="col-span-6 sm:col-span-4 flex items-center gap-2">
          <span className="inline-block size-1.5 rounded-full bg-accent" />
          <span>© {year} Matías. All rights, all wrongs.</span>
        </div>
        <div className="col-span-6 sm:col-span-4 sm:text-center">
          Hand-typed in Barcelona · 41.39° N
        </div>
        <div className="col-span-12 sm:col-span-4 sm:text-right text-fg-dim">
          ↻ Built with Next.js · deployed on autopilot
        </div>
      </div>
    </footer>
  );
}
