import { comparison, customNote, packages, paymentStages, pricingNote } from '../../data/site';
import { goToContact, inr, selectPackage } from '../../lib/enquiry';
import { Chars, Lines, Magnetic, Reveal, useInView } from '../../lib/motion';
import { PARTS } from '../brand/Monogram';

/* Editorial pricing — two packages set like a spread, not SaaS cards.
   Prices use the same character reveal as the hero wordmark. */

function GetStarted({ id, label }: { id: 'starter' | 'professional' | 'custom'; label: string }) {
  return (
    <Magnetic>
      <button
        type="button"
        onClick={() => { selectPackage(id); goToContact(); }}
        className="group inline-flex h-14 items-center gap-4 rounded-full border border-peach px-8 text-[0.95rem] font-medium tracking-[0.06em] uppercase transition-colors duration-500 hover:bg-peach hover:text-ink"
        aria-label={label}
      >
        Get started
        <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
      </button>
    </Magnetic>
  );
}

function PackageColumn({ i }: { i: number }) {
  const p = packages[i];
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  return (
    <article ref={ref} className="flex flex-col border-t border-peach/20 pt-6" aria-labelledby={`pkg-${p.id}`}>
      <div className="flex items-baseline justify-between">
        <p className="meta text-peach/50">Package {p.n}</p>
        {/* monogram-bar marker: one bar for Starter, the full N for Professional */}
        <svg viewBox="0 0 200 200" className="size-8" aria-hidden>
          {i === 0 ? (
            <polygon points={PARTS.lower[0]} fill="#FBE1D3" />
          ) : (
            <>
              {PARTS.lower.map((pts, k) => <polygon key={`l${k}`} points={pts} fill="#FBE1D3" />)}
              {PARTS.upper.map((pts, k) => <polygon key={`u${k}`} points={pts} fill="#FBE1D3" />)}
              <polygon points={PARTS.diag} fill="#FBE1D3" />
            </>
          )}
        </svg>
      </div>
      <h3 id={`pkg-${p.id}`} className="mt-4 text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.9] font-medium tracking-[-0.05em]">{p.name}</h3>
      <p className="mt-6 text-[clamp(4rem,11vw,9.5rem)] leading-[0.8] font-medium tracking-[-0.06em]" aria-label={`${inr(p.price)} one-time`}>
        <Chars text={inr(p.price)} play={inView} stagger={0.05} delay={0.15} />
      </p>
      <p className="meta mt-3 text-peach/50">One-time · website development</p>
      <p className="mt-6 max-w-md text-[1.08rem] leading-relaxed text-peach/80">{p.description}</p>

      <ul className="mt-8 grid border-t border-peach/12 sm:grid-cols-2 sm:gap-x-8">
        {p.includes.map((x, k) => (
          <Reveal as="li" key={x} delay={k * 35} className="flex items-baseline gap-3 border-b border-peach/12 py-2.5 text-[0.95rem] text-peach/85">
            <span className="meta shrink-0 text-taupe">{String(k + 1).padStart(2, '0')}</span>
            {x}
          </Reveal>
        ))}
      </ul>

      <div className="mt-10">
        <GetStarted id={p.id} label={`Get started with the ${p.name} package, ${inr(p.price)}`} />
      </div>
    </article>
  );
}

/** Two-stage payment explainer: 50% advance → 50% before launch. */
function PaymentPolicy() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  return (
    <div ref={ref} className="mt-28" aria-labelledby="payment-title">
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <p className="meta text-peach/55 md:col-span-2">Payment</p>
        <h3 id="payment-title" className="text-[clamp(2.2rem,5.4vw,5.4rem)] leading-[0.9] font-medium tracking-[-0.05em] md:col-span-10">
          <Lines play={inView} lines={['Transparent from', <span key="b" className="text-taupe">start to finish.</span>]} />
        </h3>
      </div>

      {/* the timeline: a single line, split in two, drawn in stages */}
      <div className="mt-14 md:grid md:grid-cols-12">
        <div className="md:col-span-10 md:col-start-3">
          <div className="relative grid grid-cols-2 gap-6">
            <div aria-hidden className="absolute top-[7px] right-0 left-0 h-px bg-peach/15">
              <span className="block h-full origin-left bg-peach transition-transform duration-[1.6s] ease-io" style={{ transform: inView ? 'scaleX(1)' : 'scaleX(0)' }} />
            </div>
            {paymentStages.map((s, i) => (
              <div key={s.title} className="relative pt-8">
                <span aria-hidden className="absolute top-0 left-0 size-[15px] rotate-45 border border-peach bg-ink transition-colors duration-500" style={{ transitionDelay: `${0.4 + i * 0.8}s`, background: inView ? '#FBE1D3' : undefined }} />
                <p className="text-[clamp(3rem,7vw,6rem)] leading-[0.85] font-medium tracking-[-0.06em]">{Math.round(s.share * 100)}%</p>
                <p className="mt-3 text-xl font-medium tracking-[-0.02em]">{s.title}</p>
                <p className="meta mt-1 text-peach/55">{s.when}</p>
              </div>
            ))}
          </div>

          {/* worked examples */}
          <div className="mt-14 overflow-hidden border-t border-peach/20">
            <table className="w-full text-left">
              <caption className="sr-only">Payment examples for each package</caption>
              <thead>
                <tr className="meta text-peach/50">
                  <th scope="col" className="py-3 pr-3 font-normal">Package</th>
                  <th scope="col" className="py-3 pr-3 text-right font-normal">Total</th>
                  <th scope="col" className="py-3 pr-3 text-right font-normal">Advance</th>
                  <th scope="col" className="py-3 text-right font-normal">Before launch</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((p) => (
                  <tr key={p.id} className="border-t border-peach/12">
                    <th scope="row" className="py-4 pr-3 text-lg font-medium tracking-[-0.02em] sm:text-xl">{p.name}</th>
                    <td className="py-4 pr-3 text-right text-[0.95rem] whitespace-nowrap tabular-nums sm:text-lg">{inr(p.price)}</td>
                    <td className="py-4 pr-3 text-right text-[0.95rem] whitespace-nowrap text-peach/80 tabular-nums sm:text-lg">{inr(p.price * paymentStages[0].share)}</td>
                    <td className="py-4 text-right text-[0.95rem] whitespace-nowrap text-peach/80 tabular-nums sm:text-lg">{inr(p.price * paymentStages[1].share)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative bg-ink py-24 sm:py-32">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <p className="meta text-peach/55 md:col-span-2">(06) Our packages</p>
          <h2 id="pricing-title" className="text-[clamp(2.8rem,8vw,8.4rem)] leading-[0.86] font-medium tracking-[-0.055em] uppercase md:col-span-10">
            <Lines lines={['Good design.', <span key="b" className="text-taupe">Clear pricing.</span>]} />
          </h2>
        </div>
        <div className="mt-8 grid md:grid-cols-12">
          <Reveal className="max-w-xl text-xl leading-snug text-peach/75 md:col-span-6 md:col-start-3">
            Thoughtfully designed websites for businesses ready to build a stronger digital presence.
          </Reveal>
        </div>

        {/* The two packages */}
        <div className="mt-20 grid gap-20 lg:grid-cols-2 lg:gap-12">
          {packages.map((_, i) => <PackageColumn key={packages[i].id} i={i} />)}
        </div>

        {/* At-a-glance comparison — easy to scan on a phone */}
        <Reveal className="mt-24">
          <p className="meta text-peach/50">At a glance</p>
          <table className="mt-4 w-full text-left">
            <caption className="sr-only">Comparison of Starter and Professional packages</caption>
            <thead>
              <tr className="border-b border-peach/20">
                <th scope="col" className="py-3 pr-3 font-normal"><span className="sr-only">Feature</span></th>
                {packages.map((p) => (
                  <th key={p.id} scope="col" className="w-[30%] py-3 pr-2 text-right text-lg font-medium tracking-[-0.02em] sm:w-[22%] sm:text-xl">
                    {p.name}
                    <span className="meta block text-peach/55">{inr(p.price)}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label} className="border-b border-peach/12">
                  <th scope="row" className="py-3 pr-3 text-[0.95rem] font-normal text-peach/75">{row.label}</th>
                  <td className="py-3 pr-2 text-right text-[0.95rem]">{row.starter === '—' ? <span className="text-peach/30" aria-label="Not included">—</span> : row.starter}</td>
                  <td className="py-3 pr-2 text-right text-[0.95rem]">{row.professional === '—' ? <span className="text-peach/30" aria-label="Not included">—</span> : row.professional}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Conditions + custom quote */}
        <div className="mt-14 grid gap-10 border-t border-peach/20 pt-8 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="meta text-peach/50">Please note</p>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-peach/80">{pricingNote}</p>
          </Reveal>
          <Reveal delay={100} className="md:col-span-6 md:col-start-7">
            <p className="meta text-peach/50">Custom projects</p>
            <p className="mt-3 text-[1.02rem] leading-relaxed text-peach/80">{customNote}</p>
            <button type="button" onClick={() => { selectPackage('custom'); goToContact(); }} className="group mt-5 inline-flex items-center gap-3 text-lg font-medium">
              <span className="relative">
                Request a custom quote
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-100 bg-peach/40 transition-colors group-hover:bg-peach" />
              </span>
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </button>
          </Reveal>
        </div>

        <PaymentPolicy />
      </div>
    </section>
  );
}
