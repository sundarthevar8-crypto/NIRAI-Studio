import { useEffect, useState } from 'react';
import { brand } from '../../data/site';
import { Monogram } from '../brand/Monogram';
import { Chars, Lines } from '../../lib/motion';

/* Short, skippable intro (~2.8s):
   monogram draws as line work → bars fill in → wordmark → tagline →
   the screen splits along the monogram's diagonal. */
export function Intro({ onDone }: { onDone: () => void }) {
  const [split, setSplit] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const t1 = setTimeout(() => setSplit(true), 2500);
    const t2 = setTimeout(finish, 3300);
    const onKey = (e: KeyboardEvent) => (e.key === 'Escape' || e.key === 'Enter') && finish();
    window.addEventListener('keydown', onKey);
    function finish() {
      document.body.style.overflow = '';
      onDone();
    }
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onDone]);

  const half = (clip: string, anim: string) => (
    <div className="absolute inset-0 bg-ink" style={{ clipPath: clip, animation: split ? `${anim} .8s var(--ease-io) forwards` : undefined }} />
  );

  return (
    <div className="fixed inset-0 z-[100]" role="status" aria-label="Loading NIRAI">
      {half('polygon(0 0, 100% 0, 0 100%)', 'split-a')}
      {half('polygon(100% 0, 100% 100%, 0 100%)', 'split-b')}
      {/* hairline along the split */}
      <div aria-hidden className="absolute inset-0" style={{ opacity: split ? 0 : 1, transition: 'opacity .3s' }}>
        <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          <line x1="100" y1="0" x2="0" y2="100" stroke="#FBE1D3" strokeOpacity=".12" strokeWidth=".15" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <div className="absolute inset-0 grid place-items-center" style={{ opacity: split ? 0 : 1, transition: 'opacity .35s ease' }}>
        <div className="flex flex-col items-center text-center">
          <div className="relative size-24 sm:size-28">
            <Monogram variant="outline" className="absolute inset-0 h-full w-full" strokeWidth={1} />
            <div className="absolute inset-0" style={{ animation: 'fade .6s ease .9s both' }}>
              <Monogram className="h-full w-full" delay={0.9} />
            </div>
          </div>
          <p className="mt-8 text-5xl font-medium tracking-[-0.04em] sm:text-6xl">
            <Chars text={brand.name} play delay={1.35} stagger={0.06} />
          </p>
          <Lines as="p" className="meta mt-4 text-peach/60" lines={[brand.tagline]} play delay={1.9} />
        </div>
      </div>

      <button
        type="button"
        onClick={() => { document.body.style.overflow = ''; onDone(); }}
        className="meta absolute right-5 bottom-5 text-peach/50 hover:text-peach"
        style={{ opacity: split ? 0 : 1 }}
      >
        Skip intro →
      </button>
    </div>
  );
}

/** Diagonal wipe used between home and project pages. */
export function PageWipe({ phase }: { phase: 'idle' | 'cover' | 'reveal' }) {
  if (phase === 'idle') return null;
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90] grid place-items-center bg-peach"
      style={{ animation: phase === 'cover' ? 'wipe-in .55s var(--ease-io) both' : 'wipe-out .7s var(--ease-io) both' }}
    >
      <Monogram className="size-16" color="#151413" shade="#8D7E77" play={phase === 'cover'} />
    </div>
  );
}
