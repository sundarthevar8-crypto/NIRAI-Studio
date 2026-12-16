import { useEffect, useRef, type CSSProperties } from 'react';
import { projects } from '../data/site';
import { projectHref } from '../lib/router';
import { Clip, Lines, Reveal, useInView, useScrollProgress } from '../lib/motion';
import { ProjectArt, type ArtView } from '../components/art/ProjectArt';
import { RollText } from '../components/sections/Work';

const FONT: Record<string, CSSProperties> = {
  serif: { fontFamily: 'var(--font-serif)', letterSpacing: '-0.03em', fontWeight: 400 },
  sans: { fontFamily: 'var(--font-sans)', letterSpacing: '-0.06em', fontWeight: 600 },
  mono: { fontFamily: 'var(--font-mono)', letterSpacing: '-0.04em', fontWeight: 400, textTransform: 'uppercase' },
};

const lightBg = (hex: string) => light(hex);
const light = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.6;
};

/** Full-bleed art that scales down into place as it scrolls through. */
function ScaleArt({ view, idx }: { view: ArtView; idx: number }) {
  const inner = useRef<HTMLDivElement>(null);
  const ref = useScrollProgress<HTMLDivElement>((p) => {
    if (inner.current) inner.current.style.transform = `scale(${1.22 - Math.min(1, p * 1.6) * 0.22}) translate3d(0, ${(p - 0.5) * -6}%, 0)`;
  });
  return (
    <div ref={ref} className="relative aspect-[3/2] overflow-hidden md:aspect-[16/9]">
      <div ref={inner} className="absolute inset-0 will-change-transform">
        <ProjectArt p={projects[idx]} view={view} className="h-full w-full" />
      </div>
    </div>
  );
}

function Swatches({ idx }: { idx: number }) {
  const p = projects[idx];
  const { ref, inView } = useInView<HTMLDivElement>(0.3);
  return (
    <div ref={ref} className="grid h-[52vh] min-h-[320px] grid-cols-4">
      {p.swatches.map((s, i) => (
        <div
          key={s.hex}
          className="flex origin-bottom flex-col justify-end p-3 transition-transform duration-[1.2s] ease-io sm:p-5"
          style={{ background: s.hex, transform: inView ? 'none' : 'scaleY(0)', transitionDelay: `${i * 0.1}s` }}
        >
          <span className="meta" style={{ color: light(s.hex) ? '#151413' : '#ffffff' }}>
            <span className="block">{s.name}</span>
            <span className="block opacity-75">{s.hex}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

export function ProjectPage({ id }: { id: string }) {
  const idx = projects.findIndex((p) => p.id === id);
  useEffect(() => {
    if (idx >= 0) document.title = `${projects[idx].name} — Concept by NIRAI`;
    return () => { document.title = 'NIRAI — Website Design & Development, Mumbai'; };
  }, [idx]);

  if (idx < 0) {
    return (
      <div className="wrap grid min-h-[80vh] place-items-center text-center">
        <div>
          <p className="giant text-[18vw]">404</p>
          <a href="#work" className="meta underline underline-offset-4">Back to work</a>
        </div>
      </div>
    );
  }

  const p = projects[idx];
  const next = projects[(idx + 1) % projects.length];
  const { bg, fg } = p.palette;
  const display = { ...FONT[p.font], fontStyle: p.italic ? 'italic' : 'normal' } as CSSProperties;

  return (
    <article style={{ background: bg, color: fg }} className="min-h-screen" data-nav={lightBg(bg) ? 'light' : undefined}>
      {/* Hero */}
      <header className="wrap pt-28 sm:pt-32">
        <div className="meta flex flex-wrap items-center gap-3">
          <a href="#work" className="underline-offset-4 hover:underline" style={{ color: fg }}>← All work</a>
          <span className="rounded-full border px-2.5 py-1" style={{ borderColor: fg }}>Concept project — not client work</span>
        </div>
        <h1 className="mt-8 text-[clamp(4rem,17vw,17rem)] leading-[0.82]" style={display}>
          <Lines play lines={[p.font === 'mono' ? p.name.toUpperCase() : p.name]} delay={0.15} />
        </h1>
        <div className="meta mt-8 grid grid-cols-2 gap-4 border-t pt-4 md:grid-cols-5" style={{ borderColor: `${fg}33` }}>
          {[['Sector', p.sector], ['Services', p.services], ['Year', p.year], ['City', p.city], ['Status', 'Concept']].map(([k, v], i) => (
            <Reveal key={k} delay={300 + i * 60}>
              <span className="block opacity-55">{k}</span>
              {v}
            </Reveal>
          ))}
        </div>
        <p className="mt-10 max-w-3xl text-[clamp(1.6rem,3.2vw,3rem)] leading-[1.08] tracking-[-0.03em]" style={p.font === 'serif' ? { fontFamily: 'var(--font-serif)' } : undefined}>
          <Lines lines={[p.line]} delay={0.4} play />
        </p>
      </header>

      <Clip className="mt-14 aspect-[3/2] w-full md:aspect-[16/8]">
        <ProjectArt p={p} view="cover" className="h-full w-full" />
      </Clip>

      {/* Story */}
      <section className="wrap grid gap-10 py-24 md:grid-cols-3" aria-label="Project story">
        {[['The brief', p.brief], ['Our approach', p.approach], ['The outcome', p.outcome]].map(([k, v], i) => (
          <Reveal key={k} delay={i * 120}>
            <p className="meta opacity-55">0{i + 1} — {k}</p>
            <p className="mt-4 text-[1.15rem] leading-relaxed">{v}</p>
          </Reveal>
        ))}
      </section>

      <ScaleArt view="browser" idx={idx} />

      {/* Palette + type */}
      <section className="wrap grid gap-10 py-24 lg:grid-cols-12" aria-label="Design system">
        <div className="lg:col-span-7">
          <p className="meta mb-4 opacity-55">Colour</p>
          <Swatches idx={idx} />
        </div>
        <Reveal className="lg:col-span-5">
          <p className="meta mb-4 opacity-55">Typography</p>
          <p className="text-[clamp(7rem,16vw,15rem)] leading-[0.8]" style={display}>Aa</p>
          <p className="mt-6 text-2xl leading-snug break-words" style={display}>ABCDEFGHIJKLM<br />nopqrstuvwxyz<br />0123456789</p>
          <p className="meta mt-6 opacity-60">{p.font === 'serif' ? 'Fraunces — a soft, literary serif' : p.font === 'mono' ? 'JetBrains Mono — engineered, instrument-like' : 'Inter Tight — compact and confident'}</p>
        </Reveal>
      </section>

      <div className="grid md:grid-cols-2">
        <Clip className="aspect-[4/3]"><ProjectArt p={p} view="phones" className="h-full w-full" /></Clip>
        <Clip className="aspect-[4/3]"><ProjectArt p={p} view="stationery" className="h-full w-full" /></Clip>
      </div>

      <ScaleArt view="pattern" idx={idx} />

      <p className="wrap meta py-8 opacity-60">This is a self-initiated concept project created by NIRAI to explore art direction. It is not affiliated with any real company of the same name.</p>

      {/* Next project */}
      <a href={projectHref(next.id)} className="group block border-t px-4 py-16 sm:px-6 lg:px-8" style={{ borderColor: `${fg}26`, background: next.palette.bg, color: next.palette.fg }}>
        <span className="meta opacity-60">Next project →</span>
        <span className="mt-4 block text-[clamp(3.4rem,13vw,13rem)] leading-[0.85]" style={{ ...FONT[next.font], fontStyle: next.italic ? 'italic' : 'normal' }}>
          <RollText text={next.font === 'mono' ? next.name.toUpperCase() : next.name} />
        </span>
        <span className="mt-4 block h-1 w-0 transition-[width] duration-700 ease-out group-hover:w-full" style={{ background: next.palette.accent }} />
      </a>
    </article>
  );
}
