import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { brand, projects } from '../../data/site';
import { projectHref } from '../../lib/router';
import { Chars, Lines, finePointer, reducedMotion, usePauseOffscreen, useScrollProgress } from '../../lib/motion';
import { Monogram } from '../brand/Monogram';
import { ProjectArt } from '../art/ProjectArt';

/** Sizes its text so it spans the container exactly, edge to edge. */
function useFitWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    const fit = () => {
      el.style.fontSize = '100px';
      const natural = el.scrollWidth;
      const avail = box.clientWidth;
      if (natural > 0) el.style.fontSize = `${(avail / natural) * 100}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);
  return ref;
}

export function Hero({ ready }: { ready: boolean }) {
  const stage = useRef<HTMLElement>(null);
  const fitRef = useFitWidth<HTMLSpanElement>();

  /* Pointer → CSS vars (--mx, --my in −0.5…0.5). No React re-renders. */
  useEffect(() => {
    const el = stage.current;
    if (!el || reducedMotion() || !finePointer()) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(3));
        el.style.setProperty('--my', (e.clientY / innerHeight - 0.5).toFixed(3));
      });
    };
    el.addEventListener('pointermove', move);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', move);
    };
  }, []);

  /* Wordmark drifts up and the monogram rotates slightly as you leave the hero. */
  const words = useRef<HTMLDivElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const scrollRef = useScrollProgress<HTMLDivElement>((p) => {
    if (words.current) words.current.style.transform = `translate3d(0, ${-p * 18}vh, 0)`;
    if (bg.current) bg.current.style.transform = `translate3d(-50%, calc(-50% + ${p * 20}vh), 0) rotate(${p * -6}deg)`;
  });

  return (
    <section ref={stage} id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-ink">
      <div ref={scrollRef} className="relative flex min-h-[100svh] flex-col pt-20 sm:pt-24">
        {/* Oversized monogram in the background */}
        <div ref={bg} aria-hidden className="pointer-events-none absolute top-[55%] left-[62%] w-[min(130vh,120vw)] opacity-[0.08] will-change-transform" style={{ transform: 'translate3d(-50%,-50%,0)' }}>
          <Monogram className="w-full" play={ready} delay={0.2} interactive />
        </div>

        <div ref={words} className="relative will-change-transform">
          <h1 id="hero-title" className="wrap">
            <span className="sr-only">NIRAI — {brand.descriptor}. {brand.tagline}</span>
            <span className="block">
              <span ref={fitRef} aria-hidden className="giant inline-block text-[26vw] whitespace-nowrap">
                <Chars text="NIRAI" play={ready} stagger={0.07} />
              </span>
            </span>
          </h1>

          {/* Meta row */}
          <div className="wrap mt-4 grid grid-cols-2 gap-x-4 gap-y-5 text-[0.9rem] sm:mt-6 md:grid-cols-12" style={ready ? { animation: 'fade-up 1s var(--ease-out) .7s both' } : { opacity: 0 }}>
            <p className="md:col-span-3">
              {brand.name} Studio
              <span className="block text-peach/50">{brand.descriptor}</span>
            </p>
            <p className="col-span-2 max-w-md text-peach/80 md:col-span-5 md:col-start-5">
              We design and develop modern, fast websites for local businesses — clinics, restaurants, salons, gyms and growing brands — with clear packages and honest pricing.
            </p>
            <p className="meta md:col-span-2 md:col-start-10">
              Based in {brand.cityShort}
              <span className="block text-peach/50">Working with businesses across India</span>
            </p>
            <a href="#work" className="meta group flex items-start justify-end gap-2 text-right md:col-span-1 md:col-start-12">
              Index
              <span className="relative mt-0.5 block h-8 w-px overflow-hidden bg-peach/20">
                <span className="absolute inset-0 bg-peach" style={{ animation: 'pulse-line 2.2s var(--ease-io) infinite' }} />
              </span>
            </a>
          </div>
        </div>

        {/* Tagline */}
        <div className="wrap mt-auto pt-8 pb-8 sm:pb-10">
          <h2 className="ml-auto max-w-[16ch] text-right text-[clamp(2.2rem,4.8vw,5rem)] leading-[0.92] font-medium tracking-[-0.045em]">
            <Lines play={ready} delay={0.9} lines={['Designed', <span key="i" className="text-taupe">with intent.</span>, 'Built to grow.']} />
          </h2>
        </div>
      </div>

      <Showreel />
    </section>
  );
}

/* ---------- Sticky showreel: inset frame grows to full-bleed on scroll ---------- */
function Showreel() {
  const [i, setI] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const pauseRef = usePauseOffscreen<HTMLDivElement>();
  const pinRef = useScrollProgress<HTMLDivElement>((p) => {
    const e = Math.min(1, p * 1.6);
    if (frame.current) {
      frame.current.style.clipPath = `inset(${(1 - e) * 14}% ${(1 - e) * 16}% ${(1 - e) * 14}% ${(1 - e) * 16}% round ${(1 - e) * 18}px)`;
      (frame.current.firstElementChild as HTMLElement).style.transform = `scale(${1.18 - e * 0.18})`;
    }
  }, 'pin');

  useEffect(() => {
    if (reducedMotion()) return;
    const t = setInterval(() => {
      const paused = pauseRef.current?.hasAttribute('data-paused');
      if (!paused && !document.hidden) setI((x) => (x + 1) % projects.length);
    }, 3200);
    return () => clearInterval(t);
  }, [pauseRef]);

  const p = projects[i];
  return (
    <div ref={pinRef} className="relative h-[190vh]">
      <div ref={pauseRef} className="sticky top-0 flex h-[100svh] flex-col justify-end">
        {/* ATIO-style meta strip */}
        <div className="wrap meta absolute top-20 z-10 grid w-full grid-cols-2 gap-2 sm:top-24 md:grid-cols-5" aria-live="polite">
          {[p.name, p.services, p.year, p.sector, `${p.city} · Concept`].map((m, k) => (
            <span key={`${p.id}-${k}`} className={`block overflow-hidden ${k > 1 ? 'hidden md:block' : ''}`}>
              <span className="block" style={{ animation: `rise .8s var(--ease-out) ${k * 0.05}s both` }}>{m}</span>
            </span>
          ))}
        </div>
        <div ref={frame} className="absolute inset-0 overflow-hidden will-change-[clip-path]" style={{ clipPath: 'inset(14% 16% 14% 16% round 18px)' }}>
          <div className="absolute inset-0 will-change-transform">
            {projects.map((pr, k) => (
              <a
                key={pr.id}
                href={projectHref(pr.id)}
                tabIndex={k === i ? 0 : -1}
                aria-hidden={k !== i}
                aria-label={`${pr.name} — view concept project`}
                className="absolute inset-0 block transition-[clip-path] duration-[1.1s] ease-io"
                style={{ clipPath: k === i ? 'inset(0 0 0 0)' : 'inset(0 0 0 100%)', zIndex: k === i ? 2 : 1 }}
              >
                <ProjectArt p={pr} view={k % 2 ? 'browser' : 'cover'} className="h-full w-full" />
              </a>
            ))}
          </div>
        </div>
        <div className="wrap relative z-10 flex items-end justify-between pb-6 text-peach mix-blend-difference">
          <p className="meta">Selected concept work · {String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</p>
          <div className="flex gap-1.5">
            {projects.map((pr, k) => (
              <button key={pr.id} type="button" onClick={() => setI(k)} aria-label={`Show ${pr.name}`} className="grid h-6 w-7 place-items-center">
                <span className={`block h-[2px] w-full transition-colors ${k === i ? 'bg-peach' : 'bg-peach/30'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
