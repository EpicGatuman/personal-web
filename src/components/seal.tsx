"use client";

/* Rotating circular seal — editorial classic */
export function Seal({
  text = "MATÍAS MORA · BARCELONA · MMXXVI · ",
  size = 180,
  className = "",
}: {
  text?: string;
  size?: number;
  className?: string;
}) {
  const radius = size / 2 - 18;
  return (
    <div
      className={`relative grid place-items-center select-none ${className}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        className="animate-[spin_28s_linear_infinite]"
      >
        <defs>
          <path
            id="seal-circle"
            d={`M ${size / 2}, ${size / 2}
              m -${radius}, 0
              a ${radius},${radius} 0 1,1 ${radius * 2},0
              a ${radius},${radius} 0 1,1 -${radius * 2},0`}
          />
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={size / 2 - 1}
          fill="none"
          stroke="var(--line)"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius - 4}
          fill="none"
          stroke="var(--line)"
        />
        <text
          fill="currentColor"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            letterSpacing: "0.22em",
          }}
        >
          <textPath href="#seal-circle" startOffset="0">
            {text + text}
          </textPath>
        </text>
      </svg>
      {/* center glyph */}
      <span
        className="absolute display text-accent text-4xl"
        style={{ transform: "translateY(-2px)" }}
      >
        ✻
      </span>
    </div>
  );
}
