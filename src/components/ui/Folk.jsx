/*
 * Indian folk-art accents, drawn in the brand colours.
 *  - WarliBand: a strip of Warli-style figures (dancers, a woman carrying a pot, a tree).
 *  - Rangoli: a small kolam / rangoli flower used as a decorative mark.
 * Purely decorative: both are hidden from screen readers.
 */

const SKIN = "#faf0e6";

function Figure({ x, pose }) {
  const arms = {
    // Hands joined with the neighbours, as in a Tarpa dance circle
    hold: `M${x - 4} 18 L${x - 10} 23 M${x + 4} 18 L${x + 10} 23`,
    up: `M${x - 4} 18 L${x - 8} 14 L${x - 9} 9 M${x + 4} 18 L${x + 8} 14 L${x + 9} 9`,
    pot: `M${x - 4} 18 L${x - 6} 12 L${x - 3} 8 M${x + 4} 18 L${x + 8} 23`,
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

export function WarliBand({ className = "" }) {
  const zig = (y, dir) =>
    Array.from({ length: 14 }, (_, i) => {
      const x = i * 10;
      return <polygon key={`${y}-${i}`} points={`${x},${y} ${x + 10},${y} ${x + 5},${y + dir * 4}`} fill={SKIN} />;
    });

  return (
    <div className={`bg-red-dark ${className}`} aria-hidden="true">
      <svg width="100%" height="48" className="block">
        <defs>
          <pattern id="warli" width="140" height="48" patternUnits="userSpaceOnUse">
            {zig(0, 1)}
            {zig(48, -1)}
            <Figure x={15} pose="hold" />
            <Figure x={35} pose="hold" />
            <Figure x={55} pose="hold" />
            <Figure x={85} pose="pot" />
            <Tree x={117} />
          </pattern>
        </defs>
        <rect width="100%" height="48" fill="url(#warli)" />
      </svg>
    </div>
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
