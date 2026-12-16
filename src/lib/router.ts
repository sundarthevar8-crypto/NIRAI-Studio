import { useEffect, useState } from 'react';

/* Hash routes: #work-kaavya opens a project page; any other hash is a
   section on the home page (#work, #services, #contact …). */
export type Route = { page: 'home'; section?: string } | { page: 'project'; id: string };

export function parse(hash: string): Route {
  const h = hash.replace(/^#/, '');
  if (h.startsWith('work-')) return { page: 'project', id: h.slice(5) };
  return { page: 'home', section: h || undefined };
}

export const projectHref = (id: string) => `#work-${id}`;

/**
 * Returns the route to render plus a `phase` for the page-transition
 * overlay: 'cover' while the wipe closes, 'reveal' while it opens.
 */
export function useRoute(transitionMs = 550) {
  const [route, setRoute] = useState<Route>(() => parse(location.hash));
  const [phase, setPhase] = useState<'idle' | 'cover' | 'reveal'>('idle');

  useEffect(() => {
    let t1 = 0, t2 = 0;
    let current = parse(location.hash);
    const onHash = () => {
      const next = parse(location.hash);
      const changesPage = next.page !== current.page || (next.page === 'project' && current.page === 'project' && next.id !== current.id);
      current = next;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!changesPage) {
        setRoute(next);
        if (next.page === 'home' && next.section) document.getElementById(next.section)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
        return;
      }
      if (reduce) {
        setRoute(next);
        requestAnimationFrame(() => (next.page === 'home' && next.section ? document.getElementById(next.section)?.scrollIntoView() : window.scrollTo(0, 0)));
        return;
      }
      clearTimeout(t1);
      clearTimeout(t2);
      setPhase('cover');
      t1 = window.setTimeout(() => {
        setRoute(next);
        requestAnimationFrame(() => {
          if (next.page === 'home' && next.section) document.getElementById(next.section)?.scrollIntoView();
          else window.scrollTo(0, 0);
        });
        setPhase('reveal');
        t2 = window.setTimeout(() => setPhase('idle'), 700);
      }, transitionMs);
    };
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener('hashchange', onHash);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [transitionMs]);

  return { route, phase };
}
