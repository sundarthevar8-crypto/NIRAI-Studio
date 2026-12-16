import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';

export const reducedMotion = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
export const finePointer = () => typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: fine)').matches;

/** Fires once when the element enters the viewport. */
export function useInView<T extends Element>(threshold = 0.2, rootMargin = '0px 0px -10% 0px') {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (typeof IntersectionObserver === 'undefined') return setInView(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold, rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold, rootMargin]);
  return { ref, inView };
}

/** True while a section marked data-nav="light" sits under the top bar. */
export function useLightUnderNav(dep?: unknown) {
  const [light, setLight] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      const probe = 32; // px from the top — the nav's vertical centre
      const hit = [...document.querySelectorAll('[data-nav="light"]')].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom > probe;
      });
      setLight(hit);
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, [dep]);
  return light;
}

/** Pauses every CSS animation inside the element while it is off-screen. */
export function usePauseOffscreen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => el.toggleAttribute('data-paused', !e.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/**
 * Calls `onProgress(p)` with 0→1 as the element scrolls through its range —
 * directly, every frame, without React re-renders. `mode`:
 *  - 'through': from element top hitting viewport bottom to element bottom leaving top
 *  - 'pin': for tall sticky sections — 0 when top reaches viewport top, 1 when bottom reaches viewport bottom
 */
export function useScrollProgress<T extends HTMLElement>(onProgress: (p: number) => void, mode: 'through' | 'pin' = 'through') {
  const ref = useRef<T>(null);
  const cb = useRef(onProgress);
  cb.current = onProgress;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion()) {
      cb.current(1);
      return;
    }
    let raf = 0;
    let active = true;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = mode === 'pin' ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (r.height + vh);
      cb.current(Math.max(0, Math.min(1, p)));
    };
    const onScroll = () => {
      if (!active) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      active = e.isIntersecting;
      if (active) onScroll();
    }, { rootMargin: '200px' });
    io.observe(el);
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [mode]);
  return ref;
}

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div', style }: { children: ReactNode; delay?: number; className?: string; as?: ElementType; style?: CSSProperties }) {
  const { ref, inView } = useInView<HTMLElement>(0.15);
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'on' : ''} ${className}`} style={{ ['--rd' as string]: `${delay}ms`, ...style }}>
      {children}
    </Tag>
  );
}

/** Mask-reveals text line by line. Pass lines explicitly so breaks are designed, not accidental. */
export function Lines({ lines, className = '', delay = 0, stagger = 0.09, play, as: Tag = 'span' }: { lines: ReactNode[]; className?: string; delay?: number; stagger?: number; play?: boolean; as?: ElementType }) {
  const { ref, inView } = useInView<HTMLElement>(0.25);
  return (
    <Tag ref={ref} className={`lines ${(play ?? inView) ? 'on' : ''} ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="ln">
          <span style={{ ['--d' as string]: `${delay + i * stagger}s` }}>{l}</span>
        </span>
      ))}
    </Tag>
  );
}

/** Staggered character reveal — reserved for wordmarks and a few headings. */
export function Chars({ text, className = '', delay = 0, stagger = 0.045, play }: { text: string; className?: string; delay?: number; stagger?: number; play?: boolean }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.2);
  return (
    <span ref={ref} className={`chars ${(play ?? inView) ? 'on' : ''} ${className}`} aria-label={text}>
      {[...text].map((c, i) => (
        <span key={i} className="ch" aria-hidden>
          <span style={{ ['--d' as string]: `${delay + i * stagger}s` }}>{c === ' ' ? ' ' : c}</span>
        </span>
      ))}
    </span>
  );
}

/** Image/art revealed from an inset clip, scaling down into place. */
export function Clip({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15, '0px');
  return (
    <div ref={ref} className={className}>
      <div className={`clip h-full w-full ${inView ? 'on' : ''}`}>
        <div className="h-full w-full">{children}</div>
      </div>
    </div>
  );
}

/** Gently pulls its child toward the pointer (fine pointers only). */
export function Magnetic({ children, strength = 0.3, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || !finePointer()) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate3d(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px, 0)`;
    };
    const leave = () => (el.style.transform = '');
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [strength]);
  return <span ref={ref} className={`inline-block transition-transform duration-500 ease-out ${className}`}>{children}</span>;
}
