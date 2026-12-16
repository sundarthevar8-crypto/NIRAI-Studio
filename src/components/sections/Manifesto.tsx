import { useRef } from 'react';
import { manifesto } from '../../data/site';
import { useScrollProgress } from '../../lib/motion';
import { Mark } from '../brand/Monogram';

/** Immersive typography: words light up one by one as you scroll. */
export function Manifesto() {
  const words = manifesto.split(' ');
  const refs = useRef<(HTMLSpanElement | null)[]>([]);
  const lit = useRef(0);
  const ref = useScrollProgress<HTMLElement>((p) => {
    const n = Math.round(Math.min(1, p * 1.15) * words.length);
    if (n === lit.current) return;
    const [a, b] = n > lit.current ? [lit.current, n] : [n, lit.current];
    for (let i = a; i < b; i++) refs.current[i]?.classList.toggle('text-peach', i < n);
    lit.current = n;
  }, 'pin');

  return (
    <section ref={ref} id="studio" aria-label="Our manifesto" className="relative h-[220vh] bg-ink">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center">
        <div className="wrap grid gap-8 md:grid-cols-12">
          <div className="meta flex items-center gap-3 text-peach/60 md:col-span-2">
            <Mark className="size-5" />
            <span>(01) Studio</span>
          </div>
          <p className="text-[clamp(1.9rem,4.4vw,4.6rem)] leading-[1.04] font-medium tracking-[-0.04em] text-ash md:col-span-10">
            {words.map((w, i) => (
              <span key={i} ref={(el) => { refs.current[i] = el; }} className="transition-colors duration-300">
                {w}{' '}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
