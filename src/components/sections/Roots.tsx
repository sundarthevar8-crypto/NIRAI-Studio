import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { principles } from '../../data/site';
import { Lines, Reveal, useScrollProgress } from '../../lib/motion';

/* A jaali (carved lattice screen) built entirely from the monogram's
   diagonal. Each tile is a slanted bar; as you scroll, alternate tiles
   rotate in opposite directions and the screen resolves from scattered
   strokes into an interlocking diamond lattice — Indian geometry, drawn
   with NIRAI's own line. */
function Jaali() {
  const box = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ cols: 12, rows: 7 });

  useEffect(() => {
    const set = () => setDims(innerWidth < 640 ? { cols: 7, rows: 8 } : innerWidth < 1024 ? { cols: 10, rows: 7 } : { cols: 14, rows: 7 });
    set();
    addEventListener('resize', set);
    return () => removeEventListener('resize', set);
  }, []);

  const ref = useScrollProgress<HTMLDivElement>((p) => {
    const e = Math.min(1, Math.max(0, (p - 0.15) / 0.55)); // settle in the middle of the pass
    box.current?.style.setProperty('--j', e.toFixed(3));
  });

  const tiles = [];
  for (let r = 0; r < dims.rows; r++)
    for (let c = 0; c < dims.cols; c++) {
      const flip = (r + c) % 2 === 0;
      const scatter = ((r * 7 + c * 13) % 9) - 4; // deterministic chaos
      tiles.push(
        <svg
          key={`${r}-${c}`}
          viewBox="0 0 100 100"
          className="aspect-square w-full overflow-visible"
          style={{ transform: `rotate(calc((1 - var(--j, 0)) * ${scatter * 22}deg + var(--j, 0) * ${flip ? 0 : 90}deg))` }}
          aria-hidden
        >
          <line x1="0" y1="0" x2="100" y2="100" stroke="#FBE1D3" strokeWidth="9" />
          <line x1="0" y1="100" x2="100" y2="0" stroke="#8D7E77" strokeWidth="3" style={{ opacity: 'var(--j, 0)' } as CSSProperties} />
          <circle cx="50" cy="50" r="7" fill="#151413" stroke="#FBE1D3" strokeWidth="2" style={{ opacity: 'var(--j, 0)' } as CSSProperties} />
        </svg>,
      );
    }

  return (
    <div ref={ref}>
      <div ref={box} className="grid gap-0" style={{ gridTemplateColumns: `repeat(${dims.cols}, minmax(0,1fr))` }}>
        {tiles}
      </div>
    </div>
  );
}

export function Roots() {
  return (
    <section aria-labelledby="roots-title" className="relative overflow-hidden bg-char py-24 sm:py-32">
      <div className="wrap grid gap-8 md:grid-cols-12 md:items-end">
        <p className="meta text-peach/55 md:col-span-2">(04) Roots</p>
        <h2 id="roots-title" className="text-[clamp(2.6rem,7vw,7rem)] leading-[0.9] font-medium tracking-[-0.05em] md:col-span-10">
          <Lines lines={['Rooted in India.', <span key="b" className="text-taupe">Built for everywhere.</span>]} />
        </h2>
      </div>
      <div className="wrap mt-14">
        <Jaali />
        <p className="meta mt-4 text-peach/45">A jaali screen drawn with a single stroke — the diagonal of our monogram. Scroll to see it settle.</p>
      </div>
      <div className="wrap mt-16 grid gap-10 md:grid-cols-3">
        {principles.map((pr, i) => (
          <Reveal key={pr.k} delay={i * 100} className="border-t border-peach/20 pt-5">
            <p className="meta text-peach/45">0{i + 1}</p>
            <p className="mt-3 text-2xl font-medium tracking-[-0.03em]">{pr.k}</p>
            <p className="mt-2 max-w-sm text-peach/65">{pr.t}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
