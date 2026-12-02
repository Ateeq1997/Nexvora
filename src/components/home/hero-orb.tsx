/**
 * Decorative AI "core": tilted orbit rings spinning at different speeds
 * around a glowing nucleus, with twinkling particles. Pure SVG + CSS, so it
 * costs nothing to load compared with a video or WebGL scene.
 */

// Deterministic particle positions (no Math.random, so SSR and client match).
const PARTICLES = Array.from({ length: 34 }, (_, i) => {
  const angle = (i * 137.508 * Math.PI) / 180; // golden angle spiral
  const radius = 60 + ((i * 47) % 190);
  return {
    x: 250 + Math.cos(angle) * radius,
    y: 250 + Math.sin(angle) * radius,
    r: i % 5 === 0 ? 1.8 : 1.1,
    delay: (i % 9) * 0.37,
  };
});

const RINGS = [
  { rx: 220, ry: 70, tilt: -18, speed: "spin-slow", width: 1.2 },
  { rx: 190, ry: 190, tilt: 0, speed: "spin-mid", width: 0.8, dashed: true },
  { rx: 205, ry: 95, tilt: 52, speed: "spin-fast", width: 1.4 },
  { rx: 150, ry: 150, tilt: 0, speed: "spin-slow", width: 0.6, dashed: true },
  { rx: 175, ry: 55, tilt: -64, speed: "spin-mid", width: 1 },
];

function HeroOrb({ className, id = "orb" }: { className?: string; id?: string }) {
  const core = `${id}-core`;
  const halo = `${id}-halo`;
  const ring = `${id}-ring`;
  return (
    <div aria-hidden="true" className={className}>
      <svg viewBox="0 0 500 500" className="size-full overflow-visible">
        <defs>
          <radialGradient id={core} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="0.18" stopColor="#5ee2ff" stopOpacity="0.85" />
            <stop offset="0.5" stopColor="#4f7dff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#9b6bff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={halo} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#4f7dff" stopOpacity="0.28" />
            <stop offset="0.6" stopColor="#9b6bff" stopOpacity="0.08" />
            <stop offset="1" stopColor="#05070d" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={ring} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#5ee2ff" stopOpacity="0.9" />
            <stop offset="0.5" stopColor="#4f7dff" stopOpacity="0.25" />
            <stop offset="1" stopColor="#9b6bff" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        <circle cx="250" cy="250" r="250" fill={`url(#${halo})`} />

        {RINGS.map((r, i) => (
          <g key={i} transform={`rotate(${r.tilt} 250 250)`}>
            <g className={r.speed} style={{ transformOrigin: "250px 250px" }}>
              <ellipse
                cx="250"
                cy="250"
                rx={r.rx}
                ry={r.ry}
                fill="none"
                stroke={`url(#${ring})`}
                strokeWidth={r.width}
                strokeDasharray={r.dashed ? "2 7" : undefined}
              />
              {!r.dashed ? (
                <circle cx={250 + r.rx} cy="250" r="3.5" fill="#5ee2ff" />
              ) : null}
            </g>
          </g>
        ))}

        <g className="orb-breathe" style={{ transformOrigin: "250px 250px" }}>
          <circle cx="250" cy="250" r="92" fill={`url(#${core})`} />
        </g>
        <circle
          cx="250"
          cy="250"
          r="54"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.35"
          strokeWidth="0.8"
        />

        {PARTICLES.map((p, i) => (
          <circle
            key={i}
            cx={p.x.toFixed(1)}
            cy={p.y.toFixed(1)}
            r={p.r}
            fill={i % 3 === 0 ? "#9b6bff" : "#cfeeff"}
            className="twinkle"
            style={{ animationDelay: `${p.delay}s` }}
          />
        ))}
      </svg>
    </div>
  );
}

export { HeroOrb };
