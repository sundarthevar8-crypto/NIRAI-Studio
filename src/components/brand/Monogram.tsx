import type { CSSProperties } from 'react';

/* ==================================================================
   The NIRAI “N”: five vertical bars woven under a single diagonal.
   Left bars rise from the floor to the diagonal; right bars hang from
   the top down to it; the middle bar does both. Each bar casts a taupe
   shadow where it passes beneath the diagonal.
   Geometry lives in a 200×200 box.
=================================================================== */

const W = 23; // bar width
const M = 0.85; // diagonal slope
const T = 30; // diagonal thickness (vertical)
const S = 12; // shadow depth
const xs = [0, 44.25, 88.5, 132.75, 177];

const poly = (pts: number[][]) => pts.map((p) => p.map((v) => Math.round(v * 100) / 100).join(',')).join(' ');
const yTop = (x: number) => M * x;
const yBot = (x: number) => M * x + T;

export const PARTS = (() => {
  const lower = xs.slice(0, 3).map((x) => poly([[x, yBot(x)], [x + W, yBot(x + W)], [x + W, 200], [x, 200]]));
  const upper = xs.slice(2).map((x) => poly([[x, 0], [x + W, 0], [x + W, yTop(x + W)], [x, yTop(x)]]));
  const lowerShade = xs.slice(0, 3).map((x) => poly([[x, yBot(x)], [x + W, yBot(x + W)], [x + W, yBot(x + W) + S], [x, yBot(x) + S]]));
  const upperShade = xs.slice(2).map((x) => poly([[x, yTop(x) - S], [x + W, yTop(x + W) - S], [x + W, yTop(x + W)], [x, yTop(x)]]));
  const diag = poly([[0, 0], [200, 200 - T], [200, 200], [0, T]]);
  return { lower, upper, lowerShade, upperShade, diag };
})();

interface MonogramProps {
  className?: string;
  /** 'solid' assembles bar by bar; 'outline' draws itself as line work. */
  variant?: 'solid' | 'outline';
  play?: boolean;
  delay?: number;
  color?: string;
  shade?: string;
  strokeWidth?: number;
  /** When true, bars drift with --mx/--my set on an ancestor (pointer parallax). */
  interactive?: boolean;
  title?: string;
}

export function Monogram({ className = '', variant = 'solid', play = true, delay = 0, color = '#FBE1D3', shade = '#8D7E77', strokeWidth = 0.8, interactive, title }: MonogramProps) {
  const drift = (k: number): CSSProperties | undefined =>
    interactive ? { transform: `translate(calc(var(--mx, 0) * ${(k - 2) * 7}px), calc(var(--my, 0) * ${(k - 2) * -4}px))`, transition: 'transform .6s var(--ease-out)' } : undefined;
  const d = (s: number): CSSProperties => ({ ['--d' as string]: `${delay + s}s` });

  if (variant === 'outline') {
    const all = [...PARTS.lower, ...PARTS.upper, PARTS.diag];
    return (
      <svg viewBox="-2 -2 204 204" className={`mono ${play ? 'on' : ''} ${className}`} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
        {all.map((pts, i) => (
          <polygon key={i} className="outline" points={pts} fill="none" stroke={color} strokeWidth={strokeWidth} pathLength={1} vectorEffect="non-scaling-stroke" style={d(i * 0.08)} />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 200" className={`mono ${play ? 'on' : ''} ${className}`} role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {PARTS.lower.map((pts, k) => (
        <g key={`l${k}`} style={drift(k)}>
          <polygon className="bar down" points={pts} fill={color} style={d(k * 0.09)} />
          <polygon className="shade" points={PARTS.lowerShade[k]} fill={shade} style={d(0.85 + k * 0.05)} />
        </g>
      ))}
      {PARTS.upper.map((pts, i) => {
        const k = i + 2;
        return (
          <g key={`u${k}`} style={drift(k)}>
            <polygon className="bar up" points={pts} fill={color} style={d(0.15 + i * 0.09)} />
            <polygon className="shade" points={PARTS.upperShade[i]} fill={shade} style={d(0.9 + i * 0.05)} />
          </g>
        );
      })}
      <polygon className="diag" points={PARTS.diag} fill={color} style={d(0.4)} />
    </svg>
  );
}

/** Small static mark for navigation and favicons. */
export function Mark({ className = '', color = '#FBE1D3', shade = '#8D7E77' }: { className?: string; color?: string; shade?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      {PARTS.lower.map((p, k) => <polygon key={`l${k}`} points={p} fill={color} />)}
      {PARTS.upper.map((p, k) => <polygon key={`u${k}`} points={p} fill={color} />)}
      {PARTS.lowerShade.map((p, k) => <polygon key={`ls${k}`} points={p} fill={shade} />)}
      {PARTS.upperShade.map((p, k) => <polygon key={`us${k}`} points={p} fill={shade} />)}
      <polygon points={PARTS.diag} fill={color} />
    </svg>
  );
}
