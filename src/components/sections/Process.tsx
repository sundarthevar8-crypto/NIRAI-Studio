import { process } from '../../data/site';
import { Lines } from '../../lib/motion';
import { PARTS } from '../brand/Monogram';

/** Sticky stacking cards — each stage slides over the last. */
export function Process() {
  return (
    <section id="process" data-nav="light" aria-labelledby="process-title" className="relative bg-sand py-24 text-ink sm:py-32">
      <div className="wrap grid gap-6 md:grid-cols-12 md:items-end">
        <p className="meta text-ink/55 md:col-span-2">(05) Process</p>
        <h2 id="process-title" className="text-[clamp(2.6rem,7vw,7rem)] leading-[0.9] font-medium tracking-[-0.05em] md:col-span-10">
          <Lines lines={['Five steps,', <span key="b" className="text-taupe">one intent.</span>]} />
        </h2>
      </div>

      <ol className="wrap mt-16">
        {process.map((s, i) => (
          <li key={s.n} className="sticky mb-6" style={{ top: `calc(5.5rem + ${i * 1.4}rem)` }}>
            <article className={`grid min-h-[44vh] gap-8 p-7 shadow-[0_-20px_60px_-30px_rgba(21,20,19,0.35)] sm:p-10 md:grid-cols-12 ${i % 2 ? 'bg-ink text-peach' : 'bg-bone text-ink'}`}>
              <div className="flex items-start justify-between md:col-span-5 md:flex-col">
                <p className="meta opacity-60">Stage {s.n}</p>
                <p className="text-[clamp(3rem,8vw,7.5rem)] leading-[0.85] font-medium tracking-[-0.06em]">{s.title}</p>
              </div>
              <div className="flex flex-col justify-between gap-8 md:col-span-6 md:col-start-7">
                <p className="max-w-md text-[1.15rem] leading-relaxed opacity-80">{s.text}</p>
                {/* progress built from monogram bars: one more bar per stage */}
                <svg viewBox="0 0 200 200" className="size-16 self-end" aria-hidden>
                  {[...PARTS.lower, ...PARTS.upper.slice(1)].map((pts, k) => (
                    <polygon key={k} points={pts} fill="currentColor" opacity={k <= i ? 1 : 0.12} />
                  ))}
                  <polygon points={PARTS.diag} fill="currentColor" opacity={i === process.length - 1 ? 1 : 0.12} />
                </svg>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
