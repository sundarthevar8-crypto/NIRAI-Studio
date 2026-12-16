import { useEffect, useRef, useState } from 'react';
import { projects } from '../../data/site';
import { projectHref } from '../../lib/router';
import { Lines, Reveal, finePointer, reducedMotion, useScrollProgress } from '../../lib/motion';
import { ProjectArt } from '../art/ProjectArt';

/** Title that rolls up to a copy of itself on hover. */
export function RollText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`relative inline-block overflow-hidden align-top ${className}`}>
      <span className="block transition-transform duration-700 ease-out group-hover:-translate-y-full group-focus-visible:-translate-y-full">{text}</span>
      <span aria-hidden className="absolute inset-0 block translate-y-full italic transition-transform duration-700 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">{text}</span>
    </span>
  );
}

function useIsDesktop() {
  const [d, setD] = useState(() => typeof window !== 'undefined' && matchMedia('(min-width: 900px)').matches);
  useEffect(() => {
    const m = matchMedia('(min-width: 900px)');
    const on = () => setD(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return d;
}

function Card({ i }: { i: number }) {
  const p = projects[i];
  return (
    <a href={projectHref(p.id)} className="group block w-[78vw] shrink-0 snap-start md:w-[58vw] lg:w-[52vw]" aria-label={`${p.name} — ${p.line} (concept project)`}>
      <div className="relative aspect-[3/2] overflow-hidden bg-char">
        <div className="h-full w-full transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]">
          <ProjectArt p={p} view={(['cover', 'browser', 'phones', 'stationery'] as const)[i % 4]} className="h-full w-full" />
        </div>
        <span className="meta absolute top-3 left-3 bg-ink/80 px-2 py-1 text-peach backdrop-blur-sm">Concept</span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-6">
        <div>
          <p className="text-[clamp(1.8rem,3.4vw,3.2rem)] leading-none font-medium tracking-[-0.045em]">
            <RollText text={p.name} />
          </p>
          <p className="mt-2 max-w-md text-peach/60">{p.line}</p>
        </div>
        <p className="meta shrink-0 text-right text-peach/50">
          {String(i + 1).padStart(2, '0')}
          <span className="block">{p.services}</span>
        </p>
      </div>
    </a>
  );
}

/** Desktop: vertical scroll drives a pinned horizontal track. Mobile: native swipe. */
export function Work() {
  const desktop = useIsDesktop();
  const track = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const pinRef = useScrollProgress<HTMLElement>((p) => {
    const el = track.current;
    if (!el || !desktop) return;
    const max = el.scrollWidth - innerWidth;
    el.style.transform = `translate3d(${-p * max}px,0,0)`;
    if (count.current) count.current.textContent = String(Math.min(projects.length, Math.floor(p * projects.length) + 1)).padStart(2, '0');
  }, 'pin');

  return (
    <section ref={pinRef} id="work" aria-labelledby="work-title" className="relative bg-ink" style={{ height: desktop && !reducedMotion() ? `${projects.length * 70 + 60}vh` : undefined }}>
      <div className={desktop && !reducedMotion() ? 'sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden' : 'py-24'}>
        <div className="wrap mb-10 flex items-end justify-between gap-6">
          <h2 id="work-title" className="text-[clamp(2.6rem,7vw,7rem)] leading-[0.9] font-medium tracking-[-0.05em]">
            <Lines lines={['Selected', <span key="w" className="text-taupe">concept work</span>]} />
          </h2>
          <p className="meta hidden text-right text-peach/55 sm:block">
            (03) Work
            <span className="block">
              <span ref={count}>01</span> / {String(projects.length).padStart(2, '0')}
            </span>
          </p>
        </div>
        <div
          ref={track}
          className={`flex gap-6 will-change-transform ${desktop && !reducedMotion() ? 'pl-8' : 'no-scrollbar snap-x snap-mandatory overflow-x-auto px-4 sm:px-6'}`}
          style={desktop && !reducedMotion() ? { paddingRight: '8vw' } : undefined}
        >
          {projects.map((_, i) => <Card key={projects[i].id} i={i} />)}
        </div>
        <p className="wrap meta mt-8 text-peach/45">All projects shown are self-initiated concepts by NIRAI, not commissioned client work.</p>
      </div>
    </section>
  );
}

/* ---------- Index: ATIO-style rows with a cursor-following preview ---------- */
export function ProjectIndex() {
  const [hover, setHover] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0 });

  useEffect(() => {
    if (!finePointer() || reducedMotion()) return;
    const s = pos.current;
    const tick = () => {
      s.x += (s.tx - s.x) * 0.18;
      s.y += (s.ty - s.y) * 0.18;
      if (preview.current) preview.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) translate(-50%, -50%)`;
      if (Math.abs(s.tx - s.x) > 0.2 || Math.abs(s.ty - s.y) > 0.2) s.raf = requestAnimationFrame(tick);
      else s.raf = 0;
    };
    const move = (e: PointerEvent) => {
      s.tx = e.clientX;
      s.ty = e.clientY;
      if (!s.raf) s.raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(s.raf);
    };
  }, []);

  return (
    <section aria-labelledby="index-title" className="relative bg-ink pt-10 pb-28">
      <div className="wrap">
        <div className="meta grid grid-cols-[1fr_auto] gap-4 border-b border-peach/15 pb-3 text-peach/45 md:grid-cols-12">
          <h2 id="index-title" className="md:col-span-4">Index — concept projects</h2>
          <span className="hidden md:col-span-3 md:block">Services</span>
          <span className="hidden md:col-span-2 md:block">Sector</span>
          <span className="hidden md:col-span-2 md:block">City</span>
          <span className="text-right md:col-span-1">Year</span>
        </div>
        <ul onMouseLeave={() => setHover(null)}>
          {projects.map((p, i) => (
            <li key={p.id} className="border-b border-peach/15">
              <a
                href={projectHref(p.id)}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className={`group grid grid-cols-[1fr_auto] items-baseline gap-4 py-4 transition-opacity duration-500 md:grid-cols-12 ${hover !== null && hover !== i ? 'opacity-35' : ''}`}
              >
                <span className="text-[clamp(1.6rem,3vw,2.6rem)] leading-tight font-medium tracking-[-0.04em] md:col-span-4">
                  <RollText text={p.name} />
                </span>
                <span className="meta hidden text-peach/70 md:col-span-3 md:block">{p.services}</span>
                <span className="meta hidden text-peach/70 md:col-span-2 md:block">{p.sector}</span>
                <span className="meta hidden text-peach/70 md:col-span-2 md:block">{p.city}</span>
                <span className="meta text-right text-peach/70 md:col-span-1">{p.year}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* floating preview (desktop pointers only) */}
      <div
        ref={preview}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden aspect-[3/2] w-[26vw] max-w-[420px] overflow-hidden transition-[opacity,scale] duration-500 ease-out lg:block ${hover === null ? 'scale-75 opacity-0' : 'scale-100 opacity-100'}`}
      >
        {projects.map((p, i) => (
          <div key={p.id} className="absolute inset-0 transition-[clip-path] duration-700 ease-io" style={{ clipPath: hover === i ? 'inset(0)' : 'inset(100% 0 0 0)' }}>
            <ProjectArt p={p} view="cover" className="h-full w-full" />
          </div>
        ))}
      </div>
    </section>
  );
}
