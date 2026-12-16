import { useState } from 'react';
import { secondaryServices, services } from '../../data/site';
import { Lines, Reveal } from '../../lib/motion';

/* Each service re-arranges the five bars and the diagonal of the
   monogram into a new figure: the brand graphic becomes the diagram. */
type Pose = { bars: [number, number][]; diag: number; diagY: number };
const POSES: Pose[] = [
  { bars: [[0.1, 0.8], [0.1, 0.8], [0.1, 0.8], [0.1, 0.8], [0.1, 0.8]], diag: 0, diagY: -80 }, // Design — a page grid
  { bars: [[0, 1], [0.33, 0.67], [0, 1], [0, 0.67], [0, 1]], diag: 40.4, diagY: 0 }, // Development — the N, fully built
  { bars: [[0.6, 0.4], [0.45, 0.55], [0.3, 0.7], [0.15, 0.85], [0, 1]], diag: -36, diagY: 10 }, // Business sites — a street of storefronts
  { bars: [[0.5, 0.5], [0.2, 0.8], [0.4, 0.6], [0.1, 0.9], [0.3, 0.7]], diag: 12, diagY: 36 }, // E-commerce — a chart
  { bars: [[0.2, 0.3], [0.4, 0.3], [0.6, 0.3], [0.4, 0.3], [0.2, 0.3]], diag: 90, diagY: 0 }, // UI/UX — a flow
];

function Figure({ pose }: { pose: Pose }) {
  const xs = [0, 44.25, 88.5, 132.75, 177];
  return (
    <svg viewBox="-20 -20 240 240" className="h-full w-full overflow-visible" aria-hidden>
      {xs.map((x, k) => {
        const [y, h] = pose.bars[k];
        return (
          <rect
            key={k}
            x={x}
            y={0}
            width={23}
            height={200}
            fill="#FBE1D3"
            style={{ transformBox: 'view-box', transformOrigin: '0 0', transform: `translateY(${y * 200}px) scaleY(${h})`, transition: `transform 0.9s var(--ease-io) ${k * 0.05}s` }}
          />
        );
      })}
      <g style={{ transformBox: 'view-box', transformOrigin: '100px 100px', transform: `translateY(${pose.diagY}px) rotate(${pose.diag}deg)`, transition: 'transform 1s var(--ease-io) .1s' }}>
        <rect x={-42} y={85} width={284} height={23} fill="#8D7E77" opacity=".95" />
      </g>
    </svg>
  );
}

export function Services() {
  const [active, setActive] = useState(0);
  return (
    <section id="services" data-nav="light" aria-labelledby="services-title" className="relative bg-sand py-24 text-ink sm:py-32">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <p className="meta text-ink/55 md:col-span-2">(02) Services</p>
          <h2 id="services-title" className="text-[clamp(2.6rem,7vw,7rem)] leading-[0.9] font-medium tracking-[-0.05em] md:col-span-10">
            <Lines lines={['Websites first.', <span key="b" className="text-taupe">Built to grow.</span>]} />
          </h2>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <ol className="lg:col-span-7">
            {services.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.n} className="border-t border-ink/15 last:border-b">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => matchMedia('(pointer: fine)').matches && setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-expanded={on}
                    aria-controls={`svc-${s.n}`}
                    className="group grid w-full grid-cols-[3rem_1fr_auto] items-baseline gap-2 py-5 text-left sm:grid-cols-[4rem_1fr_auto] sm:py-6"
                  >
                    <span className="meta text-ink/45">{s.n}</span>
                    <span className={`text-[clamp(1.8rem,4vw,3.6rem)] leading-none font-medium tracking-[-0.045em] transition-[color,transform] duration-700 ease-out ${on ? 'translate-x-3 text-ink' : 'text-ink/35 group-hover:text-ink/70'}`}>
                      {s.title}
                    </span>
                    <span className={`meta transition-transform duration-500 ${on ? 'rotate-45' : ''}`} aria-hidden>+</span>
                  </button>
                  <div id={`svc-${s.n}`} className={`grid transition-[grid-template-rows] duration-700 ease-io ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <div className="grid gap-4 pb-8 pl-12 sm:grid-cols-2 sm:pl-16">
                        <p className="text-[1.02rem] leading-relaxed text-ink/75">{s.text}</p>
                        <ul className="meta space-y-1.5 text-ink/70">
                          {s.items.map((x) => <li key={x}>— {x}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
            <li className="list-none pt-6">
              <p className="meta text-ink/50">
                Also available alongside your website: {secondaryServices.join(' · ')}
              </p>
            </li>
          </ol>

          <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <Reveal className="sticky top-28">
              <div className="relative aspect-square bg-ink p-14">
                <Figure pose={POSES[active]} />
                <p className="meta absolute bottom-4 left-4 text-peach/60">Fig. {services[active].n} — {services[active].title}</p>
              </div>
              <p className="meta mt-3 text-ink/50">The monogram rearranges itself for each discipline.</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
