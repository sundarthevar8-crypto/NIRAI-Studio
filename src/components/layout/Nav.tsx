import { useEffect, useRef, useState } from 'react';
import { brand, contact, navLinks } from '../../data/site';
import type { Route } from '../../lib/router';
import { Magnetic, useLightUnderNav } from '../../lib/motion';
import { Mark } from '../brand/Monogram';

export function Nav({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);
  const light = useLightUnderNav(route) && !open;
  const c = light ? '#151413' : '#FBE1D3';

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);
  useEffect(() => setOpen(false), [route]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className={`wrap flex h-16 items-center justify-between transition-colors duration-500 sm:h-20 ${light ? 'text-ink' : 'text-peach'}`} aria-label="Main">
        <a href="#" className="group flex items-center gap-3" aria-label="NIRAI — home">
          <Mark className="size-7 transition-transform duration-700 ease-out group-hover:rotate-[-8deg]" color={c} shade="#8D7E77" />
          <span className="text-lg font-semibold tracking-[-0.03em]">{brand.name}</span>
        </a>
        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((l, i) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="group relative flex items-baseline gap-1.5 text-[0.92rem]">
                <span className="meta opacity-45">{String(i + 1).padStart(2, '0')}</span>
                <span className="relative">
                  {l.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-out group-hover:origin-left group-hover:scale-x-100" />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Magnetic className="hidden sm:inline-block">
            <a href="#contact" className={`inline-flex h-11 items-center rounded-full border px-5 text-[0.9rem] transition-colors ${light ? 'border-ink/30 hover:bg-ink hover:text-peach' : 'border-peach/40 hover:bg-peach hover:text-ink'}`}>
              Let’s talk
            </a>
          </Magnetic>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} className="relative grid size-11 place-items-center md:hidden">
            <span className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-out ${open ? 'rotate-[40deg]' : '-translate-y-1'}`} />
            <span className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-out ${open ? '-rotate-[40deg]' : 'translate-y-1'}`} />
          </button>
        </div>
      </nav>

      <div
        id="menu"
        aria-hidden={!open}
        className={`fixed inset-0 -z-10 bg-ink transition-[clip-path] duration-700 ease-io md:hidden ${open ? '[clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]' : 'pointer-events-none [clip-path:polygon(0_0,100%_0,100%_0,0_0)]'}`}
      >
        <div className="wrap flex h-full flex-col pt-24 pb-8">
          <ul>
            {[...navLinks].map((l, i) => (
              <li key={l.id} className="overflow-hidden border-b border-peach/10">
                <a
                  href={`#${l.id}`}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-3 text-[clamp(2.6rem,13vw,4rem)] leading-none font-medium tracking-[-0.05em] transition-transform duration-700 ease-out"
                  style={{ transform: open ? 'none' : 'translateY(105%)', transitionDelay: open ? `${180 + i * 60}ms` : '0ms' }}
                >
                  {l.label}
                  <span className="meta text-peach/40">{String(i + 1).padStart(2, '0')}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="meta mt-auto flex justify-between text-peach/50">
            <span>{brand.cityShort}</span>
            {contact.email ? <a href={`mailto:${contact.email}`} tabIndex={open ? 0 : -1}>{contact.email}</a> : <a href="#pricing" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>See pricing →</a>}
          </div>
        </div>
      </div>
    </header>
  );
}

/** Right-edge scroll indicator: section number rolls as you move through the page. */
export function ScrollIndicator({ sections }: { sections: { id: string; label: string }[] }) {
  const light = useLightUnderNav(sections);
  const bar = useRef<HTMLSpanElement>(null);
  const mobileBar = useRef<HTMLSpanElement>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const p = max > 0 ? scrollY / max : 0;
        if (bar.current) bar.current.style.transform = `scaleY(${p})`;
        if (mobileBar.current) mobileBar.current.style.transform = `scaleX(${p})`;
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setIdx(sections.findIndex((s) => s.id === e.target.id))),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', on);
      io.disconnect();
    };
  }, [sections]);

  const cur = Math.max(0, idx);
  return (
    <>
      <div aria-hidden className="fixed top-0 left-0 z-[60] h-[2px] w-full md:hidden">
        <span ref={mobileBar} className={`block h-full origin-left scale-x-0 ${light ? 'bg-ink' : 'bg-peach'}`} />
      </div>
      <div aria-hidden className={`pointer-events-none fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-3 transition-colors duration-500 lg:flex ${light ? 'text-ink' : 'text-peach'}`}>
        <span className="meta relative block h-4 overflow-hidden">
          <span className="block transition-transform duration-700 ease-out" style={{ transform: `translateY(-${cur * 1}rem)` }}>
            {sections.map((s, i) => <span key={s.id} className="block h-4 leading-4">{String(i + 1).padStart(2, '0')}</span>)}
          </span>
        </span>
        <span className="relative block h-28 w-px bg-current/20">
          <span ref={bar} className="absolute inset-0 origin-top scale-y-0 bg-current" />
        </span>
        <span className="meta opacity-50">{String(sections.length).padStart(2, '0')}</span>
      </div>
    </>
  );
}
