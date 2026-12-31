import React, { useState, useEffect } from 'react';
import { motion, MotionConfig, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhatIBuild from './components/WhatIBuild';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import RecentHighlights from './components/RecentHighlights';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorGrid from './components/CursorGrid';

function ScrollRail() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  return (
    <div
      aria-hidden="true"
      className="fixed left-0 top-0 bottom-0 w-[3px] z-40 pointer-events-none bg-white/[0.04] hidden sm:block"
    >
      <motion.div
        style={{
          scaleY: prefersReduced ? scrollYProgress : scaleY,
          originY: 0,
          background: 'linear-gradient(180deg, #6E38B8 0%, #FF2E7E 40%, #FF7B29 74%, #00F0FF 100%)',
        }}
        className="w-full h-full"
      />
    </div>
  );
}

function App() {
  const [isMobile, setIsMobile] = useState(false);
  const [replayTrigger, setReplayTrigger] = useState(0);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleReplayOpening = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    setReplayTrigger((n) => n + 1);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="app min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <div className="global-background" aria-hidden="true">
          <div className="cursor-grid-layer">
            <CursorGrid
              cellSize={isMobile ? 120 : 80}
              color="#00F0FF"
              radius={isMobile ? 90 : 150}
              falloff="smooth"
              holdTime={320}
              fadeDuration={isMobile ? 320 : 650}
              lineWidth={0.9}
              maxOpacity={isMobile ? 0.08 : 0.14}
              fillOpacity={0.01}
              gridOpacity={0.018}
              cellRadius={8}
              clickPulse={false}
            />
          </div>
          <div className="absolute inset-0 film-grain opacity-[0.16] pointer-events-none" />
        </div>

        <div className="site-content">
          <ScrollRail />
          <Navbar onReplayOpening={handleReplayOpening} />
          <main id="main-content" tabIndex={-1} className="focus:outline-none">
            <Hero
              replayTrigger={replayTrigger}
              onReplayOpening={handleReplayOpening}
            />
            <About />
            <WhatIBuild />
            <Projects />
            <Skills />
            <Achievements />
            <RecentHighlights />
            <Certifications />
            <Experience />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
