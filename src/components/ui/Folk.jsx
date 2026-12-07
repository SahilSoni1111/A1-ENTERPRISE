/*
 * Indian folk-art accents, drawn in the brand colours.
 *  - WarliBand: a strip of Warli-style figures (dancers, a woman carrying a pot, a tree).
 *  - Toran: a marigold garland laid across the top of a section.
 *  - Rangoli: a small kolam / rangoli flower used as a decorative mark.
 * Purely decorative: all are hidden from screen readers.
 */

const SKIN = "#faf0e6";

function Figure({ x, pose }) {
  const arms = {
    // Hands joined with the neighbours, as in a Tarpa dance circle
    hold: `M${x - 4} 18 L${x - 10} 23 M${x + 4} 18 L${x + 10} 23`,
    up: `M${x - 4} 18 L${x - 8} 14 L${x - 9} 9 M${x + 4} 18 L${x + 8} 14 L${x + 9} 9`,
    pot: `M${x - 4} 18 L${x - 6} 12 L${x - 3} 8 M${x + 4} 18 L${x + 8} 23`,
    // Both hands forward on the plough handle
    plough: `M${x - 4} 18 L${x + 4} 23 L${x + 9} 22 M${x + 4} 18 L${x + 9} 22`,
  }[pose];

  return (
    <g>
      <circle cx={x} cy={13} r={2.6} fill={SKIN} />
      <polygon points={`${x - 5},17 ${x + 5},17 ${x},24`} fill={SKIN} />
      <polygon points={`${x},24 ${x - 5},31 ${x + 5},31`} fill={SKIN} />
      <path d={`${arms} M${x - 3} 31 L${x - 5} 38 M${x + 3} 31 L${x + 5} 38`} stroke={SKIN} strokeWidth={1.3} fill="none" strokeLinecap="round" />
      {pose === "pot" && <ellipse cx={x} cy={7} rx={3.6} ry={2.6} fill={SKIN} />}
    </g>
  );
}

function Tree({ x }) {
  // Trunk with forked branches, leaves as small dots at the tips (Warli style)
  const tips = [
    [-9, 10], [-11, 16], [-8, 22], [-4, 6], [0, 4], [4, 6], [8, 22], [11, 16], [9, 10],
  ];
  return (
    <g>
      <path
        d={`M${x} 38 L${x} 8 M${x} 26 L${x - 8} 22 M${x} 20 L${x - 11} 16 M${x} 15 L${x - 9} 10 M${x} 11 L${x - 4} 6 M${x} 26 L${x + 8} 22 M${x} 20 L${x + 11} 16 M${x} 15 L${x + 9} 10 M${x} 11 L${x + 4} 6`}
        stroke={SKIN}
        strokeWidth={1.2}
        strokeLinecap="round"
      />
      {tips.map(([dx, y]) => (
        <circle key={`${dx}-${y}`} cx={x + dx} cy={y} r={1.9} fill={SKIN} />
      ))}
    </g>
  );
}

function Bull({ x }) {
  return (
    <g fill={SKIN}>
      <polygon points={`${x},17 ${x + 22},17 ${x + 18},26 ${x + 4},26`} />
      <polygon points={`${x + 3},17 ${x + 9},17 ${x + 5},12`} />
      <polygon points={`${x + 21},15 ${x + 28},19 ${x + 21},23`} />
      <path
        d={`M${x + 22} 15 Q${x + 23} 10 ${x + 27} 10 M${x + 5} 26 L${x + 4} 35 M${x + 8} 26 L${x + 9} 35 M${x + 14} 26 L${x + 13} 35 M${x + 17} 26 L${x + 18} 35 M${x} 18 Q${x - 4} 22 ${x - 2} 29`}
        stroke={SKIN}
        strokeWidth={1.3}
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

function Sun({ x }) {
  const rays = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);
  return (
    <g stroke={SKIN} strokeWidth={1.2} strokeLinecap="round">
      <circle cx={x} cy={18} r={4.5} fill={SKIN} />
      {rays.map((a, i) => (
        <line key={i} x1={x + Math.cos(a) * 7} y1={18 + Math.sin(a) * 7} x2={x + Math.cos(a) * 10} y2={18 + Math.sin(a) * 10} />
      ))}
    </g>
  );
}

/* Warli-style strip. scene="dance": a dance circle, a woman carrying water, a tree.
   scene="farm": a farmer ploughing behind a bullock, a tree and the sun. */
export function WarliBand({ scene = "dance", className = "" }) {
  const width = scene === "farm" ? 160 : 140;
  const id = `warli-${scene}`;
  const zig = (y, dir) =>
    Array.from({ length: width / 10 }, (_, i) => {
      const x = i * 10;
      return <polygon key={`${y}-${i}`} points={`${x},${y} ${x + 10},${y} ${x + 5},${y + dir * 4}`} fill={SKIN} />;
    });

  return (
    <div className={`bg-red-dark ${className}`} aria-hidden="true">
      <svg width="100%" height="48" className="block">
        <defs>
          <pattern id={id} width={width} height="48" patternUnits="userSpaceOnUse">
            {zig(0, 1)}
            {zig(48, -1)}
            {scene === "farm" ? (
              <>
                <Figure x={18} pose="plough" />
                {/* plough: handle down to the share, beam forward to the yoke */}
                <path d="M27 22 L36 37 M32 30 L49 21" stroke={SKIN} strokeWidth={1.4} strokeLinecap="round" />
                <Bull x={48} />
                <Tree x={106} />
                <Sun x={138} />
              </>
            ) : (
              <>
                <Figure x={15} pose="hold" />
                <Figure x={35} pose="hold" />
                <Figure x={55} pose="hold" />
                <Figure x={85} pose="pot" />
                <Tree x={117} />
              </>
            )}
          </pattern>
        </defs>
        <rect width="100%" height="48" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}

/* Toran: a marigold garland with hanging leaves, as hung over Indian doorways.
   Marigolds alternate yellow and red; laid across the top of a section. */
export function Toran({ className = "" }) {
  const p0 = [0, 3];
  const p1 = [36, 24];
  const p2 = [72, 3];
  const at = (t) => [
    (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0],
    (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1],
  ];
  const flowers = [0.08, 0.2, 0.32, 0.44, 0.56, 0.68, 0.8, 0.92].map(at);

  return (
    <svg width="100%" height="44" className={`block ${className}`} aria-hidden="true">
      <defs>
        <pattern id="toran" width="72" height="44" patternUnits="userSpaceOnUse">
          <path d="M0 3 Q36 24 72 3" stroke="#b0262c" strokeWidth={1.2} fill="none" />
          {/* mango-leaf drop from the lowest point */}
          <path d="M36 16 C42 23 41 31 36 40 C31 31 30 23 36 16Z" fill="#b0262c" />
          <path d="M36 18 L36 37" stroke="#f2c418" strokeWidth={0.8} />
          {flowers.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={4.4} fill={i % 2 ? "#d2343b" : "#f2c418"} />
              <circle cx={x} cy={y} r={4.4} fill="none" stroke={i % 2 ? "#b0262c" : "#d9a90f"} strokeWidth={0.8} strokeDasharray="1.6 1.2" />
              <circle cx={x} cy={y} r={1.4} fill={i % 2 ? "#f2c418" : "#b0262c"} />
            </g>
          ))}
          {/* bead where two swags meet */}
          <circle cx={0} cy={6} r={2.2} fill="#2f5f8f" />
          <circle cx={72} cy={6} r={2.2} fill="#2f5f8f" />
        </pattern>
      </defs>
      <rect width="100%" height="44" fill="url(#toran)" />
    </svg>
  );
}

export function Rangoli({ className = "" }) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  const dots = Array.from({ length: 16 }, (_, i) => (i * Math.PI) / 8);

  return (
    <svg viewBox="-30 -30 60 60" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.4}>
      {petals.map((a) => (
        <path key={a} d="M0 -4 C4 -9 4 -16 0 -21 C-4 -16 -4 -9 0 -4Z" transform={`rotate(${a})`} />
      ))}
      <circle r={3} fill="currentColor" stroke="none" />
      {dots.map((a, i) => (
        <circle key={i} cx={Math.cos(a) * 26} cy={Math.sin(a) * 26} r={1.3} fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}
