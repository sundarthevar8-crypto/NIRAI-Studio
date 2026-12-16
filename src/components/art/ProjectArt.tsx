/* ==================================================================
   Concept-project imagery, drawn as SVG so every project has its own
   art direction without stock photography. Replace with real renders
   by giving a project `images` and swapping <ProjectArt> for <img>.
=================================================================== */
import type { ReactNode } from 'react';
import type { Motif, Project } from '../../data/site';

export type ArtView = 'cover' | 'browser' | 'phones' | 'stationery' | 'pattern';

const FONT = {
  serif: "'Fraunces Variable', Fraunces, Georgia, serif",
  sans: "'Inter Tight Variable', 'Inter Tight', Helvetica, Arial, sans-serif",
  mono: "'JetBrains Mono', Menlo, monospace",
};

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The project's graphic motif, filling a w×h box. */
export function MotifLayer({ motif, w, h, c, accent, seed = 7 }: { motif: Motif; w: number; h: number; c: string; accent: string; seed?: number }) {
  const r = rng(seed);
  const out: ReactNode[] = [];
  switch (motif) {
    case 'rain': {
      for (let i = 0; i < 140; i++) {
        const x = r() * w;
        const len = 20 + r() * (h * 0.35);
        const y = r() * h;
        out.push(<line key={i} x1={x} y1={y} x2={x} y2={y + len} stroke={i % 11 === 0 ? accent : c} strokeWidth={i % 11 === 0 ? 2.4 : 1.2} opacity={0.25 + r() * 0.6} strokeLinecap="round" />);
      }
      break;
    }
    case 'leaf': {
      for (let i = 0; i < 26; i++) {
        const x = r() * w, y = r() * h, s = 0.6 + r() * 1.4, a = r() * 360;
        out.push(
          <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} opacity={0.75}>
            <path d="M0 0C14 -20 46 -20 60 0C46 20 14 20 0 0Z" fill={i % 4 === 0 ? accent : c} />
            <path d="M4 0H56" stroke={i % 4 === 0 ? c : accent} strokeWidth="1.4" opacity=".5" />
          </g>,
        );
      }
      for (let i = 0; i < 3; i++) {
        const x = w * (0.25 + i * 0.25);
        out.push(<path key={`s${i}`} d={`M${x} ${h}c-30 -60 30 -100 0 -160s30 -100 0 -160`} fill="none" stroke={c} strokeWidth="3" opacity=".35" strokeLinecap="round" />);
      }
      break;
    }
    case 'orbit': {
      const cx = w * 0.62, cy = h * 0.5;
      for (let i = 1; i <= 9; i++) {
        const rad = i * Math.min(w, h) * 0.075;
        out.push(<circle key={`o${i}`} cx={cx} cy={cy} r={rad} fill="none" stroke={c} strokeWidth="1" opacity={0.15 + (i % 3) * 0.12} />);
        const a = r() * Math.PI * 2;
        out.push(<circle key={`d${i}`} cx={cx + Math.cos(a) * rad} cy={cy + Math.sin(a) * rad} r={i === 6 ? 9 : 4} fill={i === 6 ? accent : c} />);
      }
      out.push(<path key="arc" d={`M${cx - h * 0.45} ${cy}A${h * 0.45} ${h * 0.45} 0 0 1 ${cx} ${cy - h * 0.45}`} fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" />);
      break;
    }
    case 'grain': {
      for (let i = 0; i < 46; i++) {
        const y0 = (i / 46) * h * 1.1 - h * 0.05;
        const amp = 6 + r() * 18, f = 0.004 + r() * 0.004, ph = r() * 6;
        let d = `M0 ${y0}`;
        for (let x = 0; x <= w; x += 20) d += `L${x} ${(y0 + Math.sin(x * f + ph) * amp + Math.sin(x * f * 3.1) * amp * 0.25).toFixed(1)}`;
        out.push(<path key={i} d={d} fill="none" stroke={i % 9 === 0 ? accent : c} strokeWidth={i % 9 === 0 ? 2.2 : 1} opacity={0.35 + r() * 0.4} />);
      }
      const kx = w * 0.7, ky = h * 0.45;
      for (let k = 1; k < 7; k++) out.push(<ellipse key={`k${k}`} cx={kx} cy={ky} rx={k * 14} ry={k * 6} fill="none" stroke={c} strokeWidth="1" opacity=".5" />);
      break;
    }
    case 'arches': {
      const cols = 5, gap = w * 0.03, aw = (w - gap * (cols + 1)) / cols, ah = h * 0.62;
      for (let i = 0; i < cols; i++) {
        const x = gap + i * (aw + gap), y = h - ah - h * 0.08;
        const arch = (inset: number) => `M${x + inset} ${y + ah}V${y + aw / 2 + inset}A${aw / 2 - inset} ${aw / 2 - inset} 0 0 1 ${x + aw - inset} ${y + aw / 2 + inset}V${y + ah}`;
        out.push(<path key={`a${i}`} d={arch(0)} fill={i === 2 ? accent : 'none'} stroke={c} strokeWidth="1.6" opacity={i === 2 ? 0.9 : 0.8} />);
        out.push(<path key={`b${i}`} d={arch(aw * 0.14)} fill="none" stroke={i === 2 ? '#fff' : c} strokeWidth="1" opacity=".5" />);
        for (let j = 1; j < 4; j++) out.push(<line key={`j${i}${j}`} x1={x + (aw * j) / 4} y1={y + aw / 2 + 10} x2={x + (aw * j) / 4} y2={y + ah} stroke={i === 2 ? '#fff' : c} strokeWidth=".8" opacity=".35" />);
      }
      out.push(<line key="floor" x1={0} y1={h * 0.92} x2={w} y2={h * 0.92} stroke={c} strokeWidth="1.4" opacity=".6" />);
      break;
    }
    case 'verse':
    default: {
      let y = h * 0.14;
      for (let i = 0; i < 18; i++) {
        const lw = (0.25 + r() * 0.55) * w * 0.55;
        out.push(<rect key={i} x={w * 0.08 + (i % 5 === 0 ? w * 0.06 : 0)} y={y} width={lw} height={5} rx={2.5} fill={c} opacity={0.22 + r() * 0.3} />);
        y += i % 4 === 3 ? 34 : 18;
      }
      out.push(<path key="mark" d={`M${w * 0.7} ${h * 0.2}C${w * 0.86} ${h * 0.3} ${w * 0.62} ${h * 0.62} ${w * 0.8} ${h * 0.8}`} fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" />);
      break;
    }
  }
  return <g>{out}</g>;
}

const Name = ({ p, x, y, size, fill, anchor = 'start' }: { p: Project; x: number; y: number; size: number; fill: string; anchor?: 'start' | 'middle' }) => (
  <text x={x} y={y} fontFamily={FONT[p.font]} fontStyle={p.italic ? 'italic' : 'normal'} fontWeight={p.font === 'mono' ? 400 : 500} fontSize={size} fill={fill} textAnchor={anchor} letterSpacing={p.font === 'sans' ? -size * 0.04 : p.font === 'mono' ? -size * 0.02 : -size * 0.02}>
    {p.font === 'mono' ? p.name.toUpperCase() : p.name}
  </text>
);

export function ProjectArt({ p, view = 'cover', className = '', title }: { p: Project; view?: ArtView; className?: string; title?: string }) {
  const { bg, fg, accent, soft } = p.palette;
  const label = title ?? `${p.name} — concept ${view}`;

  if (view === 'pattern') {
    return (
      <svg viewBox="0 0 1200 800" className={className} role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
        <rect width="1200" height="800" fill={bg} />
        <MotifLayer motif={p.motif} w={1200} h={800} c={fg} accent={accent} seed={21} />
      </svg>
    );
  }

  if (view === 'browser') {
    return (
      <svg viewBox="0 0 1200 800" className={className} role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
        <rect width="1200" height="800" fill={soft} />
        <g transform="translate(110 90)">
          <rect width="980" height="640" rx="14" fill="#000" opacity=".18" transform="translate(0 18)" />
          <rect width="980" height="640" rx="14" fill={bg} />
          <rect width="980" height="38" rx="14" fill={fg} opacity=".08" />
          {[0, 1, 2].map((i) => <circle key={i} cx={22 + i * 18} cy={19} r={5} fill={fg} opacity=".35" />)}
          <rect x="380" y="12" width="220" height="14" rx="7" fill={fg} opacity=".12" />
          <svg x="0" y="38" width="980" height="602" viewBox="0 0 980 602">
            <rect width="980" height="602" fill={bg} />
            <g opacity=".9"><MotifLayer motif={p.motif} w={980} h={602} c={fg} accent={accent} seed={11} /></g>
            <rect width="980" height="602" fill={bg} opacity=".55" />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={560 + i * 90} y="34" width="60" height="8" rx="4" fill={fg} opacity=".5" />)}
            <Name p={p} x={48} y={50} size={22} fill={fg} />
            <Name p={p} x={48} y={330} size={132} fill={fg} />
            <rect x="52" y="372" width="380" height="10" rx="5" fill={fg} opacity=".4" />
            <rect x="52" y="394" width="300" height="10" rx="5" fill={fg} opacity=".4" />
            <rect x="52" y="440" width="150" height="44" rx="22" fill={accent} />
          </svg>
        </g>
      </svg>
    );
  }

  if (view === 'phones') {
    const phone = (x: number, y: number, rot: number, k: number) => (
      <g transform={`translate(${x} ${y}) rotate(${rot})`} key={k}>
        <rect width="260" height="540" rx="38" fill="#000" opacity=".22" transform="translate(10 20)" />
        <rect width="260" height="540" rx="38" fill="#0c0c0c" />
        <svg x="10" y="10" width="240" height="520" viewBox="0 0 240 520">
          <rect width="240" height="520" rx="30" fill={k === 1 ? accent : bg} />
          <g opacity={k === 1 ? 0.5 : 0.85}><MotifLayer motif={p.motif} w={240} h={520} c={fg} accent={k === 1 ? fg : accent} seed={k * 5 + 3} /></g>
          <rect y={330} width="240" height="190" fill={k === 1 ? accent : bg} opacity=".92" />
          <Name p={p} x={20} y={380} size={30} fill={fg} />
          <rect x="20" y="400" width="150" height="7" rx="3.5" fill={fg} opacity=".5" />
          <rect x="20" y="416" width="110" height="7" rx="3.5" fill={fg} opacity=".5" />
          <rect x="20" y="452" width="200" height="40" rx="20" fill={k === 1 ? bg : accent} />
          <rect x="90" y="12" width="60" height="14" rx="7" fill="#0c0c0c" />
        </svg>
      </g>
    );
    return (
      <svg viewBox="0 0 1200 800" className={className} role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
        <rect width="1200" height="800" fill={soft} />
        <circle cx="600" cy="420" r="330" fill={bg} opacity=".55" />
        {phone(200, 160, -8, 0)}
        {phone(470, 110, 0, 1)}
        {phone(740, 170, 8, 2)}
      </svg>
    );
  }

  if (view === 'stationery') {
    const card = (x: number, y: number, rot: number, fill: string, ink: string, k: number) => (
      <g key={k} transform={`translate(${x} ${y}) rotate(${rot})`}>
        <rect width="420" height="250" rx="6" fill="#000" opacity=".2" transform="translate(14 22)" />
        <rect width="420" height="250" rx="6" fill={fill} />
        {k === 0 ? (
          <svg width="420" height="250" viewBox="0 0 420 250"><MotifLayer motif={p.motif} w={420} h={250} c={ink} accent={accent} seed={4} /></svg>
        ) : (
          <>
            <Name p={p} x={30} y={70} size={40} fill={ink} />
            <rect x="32" y="180" width="160" height="6" rx="3" fill={ink} opacity=".5" />
            <rect x="32" y="196" width="120" height="6" rx="3" fill={ink} opacity=".5" />
            <rect x="32" y="212" width="140" height="6" rx="3" fill={ink} opacity=".5" />
          </>
        )}
      </g>
    );
    return (
      <svg viewBox="0 0 1200 800" className={className} role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
        <rect width="1200" height="800" fill={soft} />
        <rect x="0" y="560" width="1200" height="240" fill="#000" opacity=".04" />
        {card(170, 300, -14, bg, fg, 0)}
        {card(560, 210, 9, fg, bg, 1)}
        {card(420, 420, -3, bg, fg, 2)}
        <circle cx="1010" cy="600" r="64" fill={accent} />
        <circle cx="1010" cy="600" r="64" fill="#000" opacity=".12" transform="translate(6 10)" style={{ mixBlendMode: 'multiply' }} />
      </svg>
    );
  }

  // cover
  return (
    <svg viewBox="0 0 1200 800" className={className} role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <rect width="1200" height="800" fill={bg} />
      <MotifLayer motif={p.motif} w={1200} h={800} c={fg} accent={accent} seed={3} />
      <rect x="0" y="560" width="1200" height="240" fill={bg} opacity=".78" />
      <Name p={p} x={56} y={720} size={170} fill={fg} />
      <text x="1144" y="70" textAnchor="end" fontFamily={FONT.mono} fontSize="18" fill={fg} opacity=".75">CONCEPT · {p.sector.toUpperCase()}</text>
    </svg>
  );
}
