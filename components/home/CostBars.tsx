'use client';

/**
 * Two stacked-slab columns for the cost-of-waiting comparison, drawn in SVG.
 * Replaces the second WebGL scene: the page keeps a single 3D moment (the plan
 * stack), and this block stays light, sharp and identical on every device.
 *
 * Heights are proportional to the two figures (both in today's money), against
 * a fixed cap, so the gap the visitor sees is the gap in the numbers.
 */
const SLABS = 26;

export default function CostBars({ cash, grown, cap }: { cash: number; grown: number; cap: number }) {
  const W = 400;
  const H = 500;
  const base = 452;
  const top = 40;
  const slabH = (base - top) / SLABS;
  const col = (frac: number) => Math.max(1, Math.round(Math.min(1, frac) * SLABS));
  const cashN = col(cash / cap);
  const grownN = col(grown / cap);

  const column = (x: number, n: number, stroke: string, fill: string) =>
    Array.from({ length: SLABS }, (_, i) => {
      const on = i < n;
      const y = base - (i + 1) * slabH;
      return (
        <rect
          key={i}
          x={x}
          y={y + 2}
          width={120}
          height={slabH - 4}
          rx={1.5}
          fill={on ? fill : 'transparent'}
          stroke={stroke}
          strokeOpacity={on ? 0.9 : 0}
          strokeWidth={1}
          style={{ transition: `stroke-opacity .35s ease ${on ? i * 12 : 0}ms, fill .35s ease ${on ? i * 12 : 0}ms` }}
        />
      );
    });

  return (
    <div className="relative order-first aspect-[4/5] max-h-[560px] w-full overflow-hidden rounded-md lg:aspect-square">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(70% 60% at 50% 70%, rgba(200,164,92,.10), rgba(0,0,0,0) 70%)' }}
      />
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
        <ellipse cx={W / 2} cy={base + 14} rx={170} ry={18} fill="#0e3a2a" opacity=".85" />
        <line x1={40} x2={W - 40} y1={base} y2={base} stroke="#c8a45c" strokeOpacity=".35" />
        {column(60, cashN, '#7d8f85', 'rgba(125,143,133,.10)')}
        {column(220, grownN, '#c8a45c', 'rgba(200,164,92,.14)')}
        <text x={120} y={base + 40} textAnchor="middle" fill="#8aa094" fontSize="13" letterSpacing="1.5">
          CASH
        </text>
        <text x={280} y={base + 40} textAnchor="middle" fill="#c8a45c" fontSize="13" letterSpacing="1.5">
          STRUCTURED
        </text>
      </svg>
    </div>
  );
}
