import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { brand, businessCategories, contact, contactEndpoint, packageOptions, type PackageId } from '../../data/site';
import { useSelectedPackage } from '../../lib/enquiry';
import { Lines, Magnetic, useInView, useScrollProgress } from '../../lib/motion';
import { Monogram } from '../brand/Monogram';

type Status = 'idle' | 'sending' | 'done' | 'not-configured' | 'error';

interface Form {
  name: string;
  business: string;
  email: string;
  phone: string;
  category: string;
  pkg: PackageId | '';
  requirements: string;
  message: string;
}
type Key = keyof Form;
const EMPTY: Form = { name: '', business: '', email: '', phone: '', category: '', pkg: '', requirements: '', message: '' };
const ORDER: Key[] = ['name', 'business', 'email', 'phone', 'category', 'pkg', 'requirements', 'message'];

function validate(f: Form) {
  const e: Partial<Record<Key, string>> = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (f.business.trim().length < 2) e.business = 'Please enter your business name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  const d = f.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
  if (!/^[6-9]\d{9}$/.test(d)) e.phone = 'Please enter a valid 10-digit Indian mobile number.';
  if (!f.category) e.category = 'Please choose your business category.';
  if (!f.pkg) e.pkg = 'Please choose a package (or Custom project).';
  if (f.requirements.trim().length < 15) e.requirements = 'Tell us a little about what the website needs (15+ characters).';
  return e;
}

/** A contact method that is a link only once it has been configured. */
function ContactLink({ href, children, className = '', external }: { href: string | null; children: ReactNode; className?: string; external?: boolean }) {
  if (!href) {
    return (
      <span aria-disabled="true" className={`${className} cursor-not-allowed opacity-45`}>
        {children}
      </span>
    );
  }
  return (
    <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );
}

const WA_ICON = (
  <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden><path d="M12.04 2a9.9 9.9 0 0 0-8.53 14.94L2 22l5.2-1.47A9.9 9.9 0 1 0 12.04 2Zm5.8 14.08c-.24.69-1.42 1.32-1.96 1.38-.5.06-1.13.09-1.83-.12a16.7 16.7 0 0 1-1.66-.61c-2.92-1.26-4.82-4.2-4.97-4.4-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.26-.29.57-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.14.31-.29.48l-.43.5c-.14.15-.29.3-.12.6.17.29.75 1.24 1.61 2 1.1.98 2.04 1.29 2.33 1.43.29.15.46.12.63-.07.17-.2.72-.84.92-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.21.55.33.07.12.07.69-.17 1.37Z" /></svg>
);

export function Contact() {
  const [f, setF] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [flash, setFlash] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const [chosen, version] = useSelectedPackage();
  const live = !!contactEndpoint;

  /* “Get started” in Pricing preselects the package here. */
  useEffect(() => {
    if (!chosen) return;
    setF((v) => ({ ...v, pkg: chosen }));
    setErrors((e) => ({ ...e, pkg: undefined }));
    setStatus((s) => (s === 'done' || s === 'not-configured' ? 'idle' : s));
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 1600);
    return () => clearTimeout(t);
  }, [chosen, version]);

  /* The monogram's diagonal stretches into a line that leads the eye from headline to form. */
  const line = useRef<HTMLSpanElement>(null);
  const lineRef = useScrollProgress<HTMLDivElement>((p) => {
    const el = line.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    const w = box.clientWidth, h = box.clientHeight;
    el.style.width = `${Math.hypot(w, h)}px`;
    el.style.transform = `rotate(${Math.atan2(h, w)}rad) scaleX(${Math.min(1, p * 1.8)})`;
  });
  const { ref: headRef, inView } = useInView<HTMLDivElement>(0.3);

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (status === 'sending') return;
    const e = validate(f);
    setErrors(e);
    const first = ORDER.find((k) => e[k]);
    if (first) return formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    setStatus('sending');
    if (!live) {
      // No backend configured: be honest — nothing is sent.
      await new Promise((r) => setTimeout(r, 600));
      setStatus('not-configured');
      return;
    }
    try {
      const pkgLabel = packageOptions.find((o) => o.id === f.pkg)?.label;
      const res = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, packageLabel: pkgLabel, sentAt: new Date().toISOString() }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  const pkgLabel = packageOptions.find((o) => o.id === f.pkg)?.label;
  const waLink = contact.whatsapp(
    `Hi NIRAI — I'd like to discuss a website${f.business ? ` for ${f.business}` : ''}${pkgLabel ? ` (${pkgLabel})` : ''}.`,
  );
  const bind = (k: Key) => ({
    id: `c-${k}`,
    name: k,
    value: f[k],
    onChange: (e: { target: { value: string } }) => {
      setF({ ...f, [k]: e.target.value } as Form);
      if (errors[k]) setErrors({ ...errors, [k]: undefined });
    },
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `c-${k}-err` : undefined,
  });
  const Err = ({ k }: { k: Key }) => (errors[k] ? <p id={`c-${k}-err`} className="mt-2 text-sm text-[#e8907a]">{errors[k]}</p> : null);
  const Label = ({ k, children, optional }: { k: Key; children: string; optional?: boolean }) => (
    <label htmlFor={`c-${k}`} className="meta text-peach/50">
      {children}
      {optional ? <span className="text-peach/35"> (optional)</span> : ' *'}
    </label>
  );

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-ink pt-28 pb-20 sm:pt-36">
      <div ref={headRef} className="wrap relative">
        <p className="meta text-peach/55">(08) Contact</p>
        <h2 id="contact-title" className="mt-6 text-[clamp(3.2rem,11.5vw,12.5rem)] leading-[0.84] font-medium tracking-[-0.06em] uppercase">
          <Lines play={inView} stagger={0.12} lines={['Good ideas', <span key="b" className="text-taupe">deserve to be</span>, 'built.']} />
        </h2>
        <div aria-hidden className="pointer-events-none absolute -top-8 right-8 hidden w-[15vw] max-w-[240px] xl:block">
          <Monogram variant="outline" play={inView} delay={0.4} strokeWidth={1} className="w-full" />
        </div>
      </div>

      {/* connecting line */}
      <div ref={lineRef} aria-hidden className="wrap my-10">
        <div className="relative h-24">
          <span ref={line} className="absolute top-0 left-0 block h-px origin-left bg-peach/70" style={{ transform: 'scaleX(0)' }} />
        </div>
      </div>

      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-xl leading-snug text-peach/80">Tell us about your business and the website you need. We’ll come back with a clear plan and quote.</p>
          <div className="mt-8 flex flex-col items-start gap-3">
            {waLink ? (
              <Magnetic>
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center gap-3 rounded-full bg-peach px-7 font-medium text-ink transition-transform hover:-translate-y-0.5">
                  {WA_ICON}
                  Chat on WhatsApp
                </a>
              </Magnetic>
            ) : (
              <span aria-disabled="true" title="WhatsApp number not configured yet" className="inline-flex h-14 cursor-not-allowed items-center gap-3 rounded-full border border-peach/25 px-7 font-medium text-peach/45">
                {WA_ICON}
                WhatsApp — coming soon
              </span>
            )}
            <ContactLink href={contact.email ? `mailto:${contact.email}` : null} className="group text-2xl font-medium tracking-[-0.03em]">
              {contact.email ?? 'Email — coming soon'}
              {contact.email && <span className="block h-px origin-left scale-x-0 bg-peach transition-transform duration-500 group-hover:scale-x-100" />}
            </ContactLink>
            <ContactLink href={contact.phoneHref} className="meta text-peach/60 hover:text-peach">
              {contact.phone ?? 'Phone — coming soon'}
            </ContactLink>
            <p className="meta mt-2 text-peach/45">{brand.city}</p>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          {status === 'done' ? (
            <div role="status" className="border border-peach/20 p-8 sm:p-12" style={{ animation: 'fade-up .8s var(--ease-out) both' }}>
              <Monogram className="size-14" />
              <p className="mt-8 text-5xl font-medium tracking-[-0.05em]">Thank you, {f.name.split(' ')[0]}.</p>
              <p className="mt-4 max-w-md text-peach/70">Your enquiry for {f.business} has been sent. We’ll reply to {f.email} soon.</p>
              <button type="button" onClick={() => { setStatus('idle'); setF(EMPTY); }} className="meta mt-8 underline underline-offset-4">Send another</button>
            </div>
          ) : status === 'not-configured' ? (
            <div role="status" className="border border-dashed border-peach/35 p-8 sm:p-12" style={{ animation: 'fade-up .8s var(--ease-out) both' }}>
              <p className="meta text-peach/55">Awaiting backend configuration</p>
              <p className="mt-6 text-4xl leading-[1.05] font-medium tracking-[-0.045em]">Your enquiry was <span className="text-taupe">not sent.</span></p>
              <p className="mt-4 max-w-lg text-peach/70">
                The details are valid, but this form isn’t connected to an enquiry service yet, so nothing has been delivered.
                {waLink ? ' Please send it to us on WhatsApp instead.' : ' Please reach us through our official channels once they are listed on this page.'}
              </p>
              <dl className="meta mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-peach/70">
                <dt className="text-peach/45">Business</dt><dd>{f.business}</dd>
                <dt className="text-peach/45">Package</dt><dd>{pkgLabel}</dd>
                <dt className="text-peach/45">Category</dt><dd>{f.category}</dd>
              </dl>
              <div className="mt-8 flex flex-wrap gap-4">
                {waLink && (
                  <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-3 rounded-full bg-peach px-6 font-medium text-ink">{WA_ICON} Send on WhatsApp</a>
                )}
                <button type="button" onClick={() => setStatus('idle')} className="meta underline underline-offset-4">Back to the form</button>
              </div>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submit} noValidate className="grid gap-8 sm:grid-cols-2">
              {!live && (
                <p className="meta border border-dashed border-peach/25 px-4 py-3 text-peach/60 sm:col-span-2">
                  Note: the enquiry form is awaiting backend configuration — submissions are not delivered yet.
                </p>
              )}
              <div>
                <Label k="name">Full name</Label>
                <input {...bind('name')} autoComplete="name" className="field" />
                <Err k="name" />
              </div>
              <div>
                <Label k="business">Business name</Label>
                <input {...bind('business')} autoComplete="organization" className="field" />
                <Err k="business" />
              </div>
              <div>
                <Label k="email">Email</Label>
                <input {...bind('email')} type="email" inputMode="email" autoComplete="email" className="field" />
                <Err k="email" />
              </div>
              <div>
                <Label k="phone">Phone</Label>
                <input {...bind('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className="field" />
                <Err k="phone" />
              </div>
              <div>
                <Label k="category">Business category</Label>
                <select {...bind('category')} className={`field cursor-pointer bg-ink ${f.category ? '' : 'text-peach/35'}`}>
                  <option value="">Choose a category</option>
                  {businessCategories.map((c) => <option key={c} value={c} className="text-peach">{c}</option>)}
                </select>
                <Err k="category" />
              </div>
              <div>
                <Label k="pkg">Selected package</Label>
                <select
                  {...bind('pkg')}
                  className={`field cursor-pointer bg-ink transition-[background-color] duration-700 ${f.pkg ? '' : 'text-peach/35'} ${flash ? 'bg-peach/15' : ''}`}
                >
                  <option value="">Choose a package</option>
                  {packageOptions.map((o) => <option key={o.id} value={o.id} className="text-peach">{o.label}</option>)}
                </select>
                <Err k="pkg" />
              </div>
              <div className="sm:col-span-2">
                <Label k="requirements">Project requirements</Label>
                <textarea {...bind('requirements')} rows={3} placeholder="Pages, features, references, timeline…" className="field resize-none" />
                <Err k="requirements" />
              </div>
              <div className="sm:col-span-2">
                <Label k="message" optional>Additional message</Label>
                <textarea {...bind('message')} rows={2} className="field resize-none" />
              </div>
              {status === 'error' && <p role="alert" className="text-sm text-[#e8907a] sm:col-span-2">We couldn’t send that. Please try again{waLink ? ', or reach us on WhatsApp' : ''}.</p>}
              <div className="sm:col-span-2">
                <Magnetic>
                  <button type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'} className="group inline-flex h-16 items-center gap-4 rounded-full border border-peach px-9 text-lg font-medium transition-colors duration-500 hover:bg-peach hover:text-ink disabled:opacity-60">
                    {status === 'sending' ? (live ? 'Sending…' : 'Checking…') : 'Send enquiry'}
                    <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                  </button>
                </Magnetic>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
