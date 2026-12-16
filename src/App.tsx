import { useCallback, useEffect, useState } from 'react';
import { useRoute } from './lib/router';
import { reducedMotion } from './lib/motion';
import { Intro, PageWipe } from './components/fx/Intro';
import { Nav, ScrollIndicator } from './components/layout/Nav';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Manifesto } from './components/sections/Manifesto';
import { Services } from './components/sections/Services';
import { ProjectIndex, Work } from './components/sections/Work';
import { Roots } from './components/sections/Roots';
import { Process } from './components/sections/Process';
import { Contact } from './components/sections/Contact';
import { Pricing } from './components/sections/Pricing';
import { FoundingOffer } from './components/sections/FoundingOffer';
import { ProjectPage } from './pages/ProjectPage';

const SECTIONS = [
  { id: 'top', label: 'Intro' },
  { id: 'studio', label: 'Studio' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'founding-offer', label: 'Founding offer' },
  { id: 'contact', label: 'Contact' },
];

const KEY = 'nirai-intro-seen';
const seen = () => {
  try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; }
};

export default function App() {
  const { route, phase } = useRoute();
  const [intro, setIntro] = useState(() => !reducedMotion() && !seen() && route.page === 'home' && !route.section);
  const done = useCallback(() => {
    try { sessionStorage.setItem(KEY, '1'); } catch { /* storage unavailable */ }
    setIntro(false);
  }, []);

  /* Deep links to a home section on first load. */
  useEffect(() => {
    if (route.page === 'home' && route.section) requestAnimationFrame(() => document.getElementById(route.section!)?.scrollIntoView());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      {intro && <Intro onDone={done} />}
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }} className="sr-only z-[110] bg-peach px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Nav route={route} />
      <main id="main" tabIndex={-1} className="outline-none">
        {route.page === 'home' ? (
          <>
            <Hero ready={!intro} />
            <Manifesto />
            <Services />
            <Work />
            <ProjectIndex />
            <Roots />
            <Process />
            <Pricing />
            <FoundingOffer />
            <Contact />
          </>
        ) : (
          <ProjectPage id={route.id} />
        )}
      </main>
      <Footer />
      {route.page === 'home' && <ScrollIndicator sections={SECTIONS} />}
      <PageWipe phase={phase} />
    </>
  );
}
