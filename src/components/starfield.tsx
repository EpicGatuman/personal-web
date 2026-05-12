/* Subtle starfield: 80 deterministic points + accent constellations.
   Server-rendered (no hydration), pinned to <body>, behind grain. */

const POINTS = (() => {
  // Deterministic PRNG so SSR/CSR match
  let s = 12345;
  const r = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: 90 }, () => ({
    x: r() * 100,
    y: r() * 100,
    radius: 0.4 + r() * 1.1,
    o: 0.25 + r() * 0.6,
    accent: r() < 0.06,
  }));
})();

export function Starfield() {
  return (
    <svg
      className="fixed inset-0 -z-10 w-full h-full pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <radialGradient id="vign" cx="50%" cy="35%" r="80%">
          <stop offset="0%" stopColor="oklch(0.66 0.22 30 / 0.07)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <rect width="100" height="100" fill="url(#vign)" />
      {POINTS.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={p.radius / 4}
          fill={p.accent ? "oklch(0.66 0.22 30)" : "oklch(0.95 0.012 82)"}
          opacity={p.o}
        />
      ))}
      {/* a few connecting lines for constellation feel */}
      <g stroke="oklch(0.95 0.012 82 / 0.12)" strokeWidth="0.05">
        <line x1={POINTS[3].x} y1={POINTS[3].y} x2={POINTS[7].x} y2={POINTS[7].y} />
        <line x1={POINTS[7].x} y1={POINTS[7].y} x2={POINTS[14].x} y2={POINTS[14].y} />
        <line x1={POINTS[14].x} y1={POINTS[14].y} x2={POINTS[22].x} y2={POINTS[22].y} />
        <line x1={POINTS[30].x} y1={POINTS[30].y} x2={POINTS[41].x} y2={POINTS[41].y} />
        <line x1={POINTS[41].x} y1={POINTS[41].y} x2={POINTS[55].x} y2={POINTS[55].y} />
      </g>
    </svg>
  );
}
