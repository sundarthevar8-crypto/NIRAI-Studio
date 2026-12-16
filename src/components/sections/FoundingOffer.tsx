import { foundingOffer } from '../../data/site';
import { goToContact } from '../../lib/enquiry';
import { Lines, Magnetic, Reveal, useInView } from '../../lib/motion';
import { PARTS } from '../brand/Monogram';

/* The three founding slots are drawn as three monogram bars.
   Open slots stand tall; taken slots are shown as outlines.
   The count comes only from config — no countdowns, no invented sign-ups. */
function SlotBars({ open, total, play }: { open: number; total: number; play: boolean }) {
  return (
    <svg viewBox="0 0 160 200" className="h-40 w-auto sm:h-52" role="img" aria-label={`${open} of ${total} founding-client slots open`}>
      {Array.from({ length: total }, (_, k) => {
        const x = k * 50;
        const available = k < open;
        return (
          <g key={k}>
            <rect
              x={x}
              y={0}
              width={30}
              height={200}
              fill={available ? '#151413' : 'none'}
              stroke="#151413"
              strokeWidth={available ? 0 : 1.5}
              style={{ transformBox: 'fill-box', transformOrigin: 'bottom', transform: play ? 'none' : 'scaleY(0)', transition: `transform 1s var(--ease-out) ${0.15 + k * 0.12}s` }}
            />
            {available && <polygon points={`${x},150 ${x + 30},176 ${x + 30},188 ${x},162`} fill="#8D7E77" style={{ opacity: play ? 1 : 0, transition: `opacity .6s ease ${0.9 + k * 0.1}s` }} />}
          </g>
        );
      })}
    </svg>
  );
}

export function FoundingOffer() {
  const cfg = foundingOffer;
  const open = Math.max(0, Math.min(cfg.totalSlots, cfg.slotsRemaining));
  const closed = open === 0;
  const { ref, inView } = useInView<HTMLDivElement>(0.25);

  return (
    <section id="founding-offer" data-nav="light" aria-labelledby="offer-title" className="relative overflow-hidden bg-sand py-24 text-ink sm:py-32">
      {/* oversized monogram diagonal as a quiet background stroke */}
      <svg aria-hidden viewBox="0 0 200 200" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05]">
        <polygon points={PARTS.diag} fill="#151413" />
      </svg>

      <div className="wrap relative">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <p className="meta text-ink/55 md:col-span-2">(07) NIRAI founding client offer</p>
          <h2 id="offer-title" className="text-[clamp(2.8rem,8vw,8.4rem)] leading-[0.86] font-medium tracking-[-0.055em] uppercase md:col-span-10">
            <Lines lines={['Be among', <span key="b" className="text-taupe">our first three.</span>]} />
          </h2>
        </div>

        <div ref={ref} className="mt-16 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[clamp(1.7rem,3.4vw,3.2rem)] leading-[1.05] font-medium tracking-[-0.04em] uppercase">
              <Lines play={inView} delay={0.1} lines={['The first 3 clients receive', <span key="m"><span className="underline decoration-taupe decoration-2 underline-offset-[0.18em]">30 days</span> of complimentary</span>, 'website maintenance.']} />
            </p>
            <Reveal delay={200} className="mt-8 max-w-xl text-[1.08rem] leading-relaxed text-ink/75">
              We’re introducing NIRAI with an exclusive founding-client offer for our first three businesses.
            </Reveal>
          </div>
          <div className="flex items-end gap-8 lg:col-span-4 lg:col-start-9 lg:justify-end">
            <SlotBars open={open} total={cfg.totalSlots} play={inView} />
            <div>
              <p className="text-[clamp(3.4rem,6vw,5.6rem)] leading-[0.8] font-medium tracking-[-0.06em]">
                {open}<span className="text-taupe">/{cfg.totalSlots}</span>
              </p>
              <p className="meta mt-2 text-ink/60">{closed ? 'All founding slots taken' : 'Founding slots open'}</p>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-10 border-t border-ink/15 pt-8 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="meta text-ink/50">How it works</p>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-ink/80">
              The first three qualifying clients who <strong className="font-medium text-ink">sign an agreement and pay their development advance</strong> receive 30 days of complimentary website maintenance.
            </p>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-ink/80">
              <strong className="font-medium text-ink">Website development itself is paid</strong> at the standard package price.
            </p>
          </Reveal>
          <Reveal delay={100} className="md:col-span-4">
            <p className="meta text-ink/50">Maintenance includes</p>
            <ul className="mt-3 border-t border-ink/12">
              {cfg.includes.map((x) => (
                <li key={x} className="flex items-baseline gap-3 border-b border-ink/12 py-2.5 text-[0.95rem]">
                  <span aria-hidden className="size-1.5 shrink-0 translate-y-[-2px] rotate-45 bg-ink" /> {x}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={200} className="md:col-span-4">
            <p className="meta text-ink/50">Not included</p>
            <ul className="mt-3 border-t border-ink/12">
              {cfg.excludes.map((x) => (
                <li key={x} className="flex items-baseline gap-3 border-b border-ink/12 py-2.5 text-[0.95rem] text-ink/60">
                  <span aria-hidden className="size-1.5 shrink-0 translate-y-[-2px] rotate-45 border border-ink/50" /> {x}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {!closed && (
          <div className="mt-14">
            <Magnetic>
              <button
                type="button"
                onClick={goToContact}
                className="group inline-flex h-14 items-center gap-4 rounded-full border border-ink px-8 text-[0.95rem] font-medium tracking-[0.06em] uppercase transition-colors duration-500 hover:bg-ink hover:text-peach"
              >
                Claim a founding slot
                <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </button>
            </Magnetic>
          </div>
        )}
      </div>
    </section>
  );
}
