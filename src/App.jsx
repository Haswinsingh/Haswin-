import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Technologies from './components/Technologies';
import About from './components/About';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Projects from './components/Projects';
import CodingArena from './components/CodingArena';
import Posts from './components/Posts';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorGrid from './components/CursorGrid';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') return false;
    return true;
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app min-h-screen bg-[var(--bg-primary)] transition-colors duration-300 text-[var(--text-primary)]">
        <div className="global-background" aria-hidden="true">
          <div className="cursor-grid-layer">
            <CursorGrid
              cellSize={isMobile ? 110 : 76}
              color={darkMode ? '#FF8A2B' : '#FF2E7E'}
              radius={isMobile ? 95 : 170}
              falloff="smooth"
              holdTime={360}
              fadeDuration={isMobile ? 350 : 700}
              lineWidth={1}
              maxOpacity={darkMode ? (isMobile ? 0.14 : 0.22) : (isMobile ? 0.12 : 0.18)}
              fillOpacity={darkMode ? 0.014 : 0.014}
              gridOpacity={darkMode ? 0.025 : 0.028}
              cellRadius={8}
              clickPulse={true}
              pulseSpeed={650}
            />
          </div>
          <div className="absolute inset-0 film-grain opacity-[0.18] pointer-events-none" />
        </div>

        <div className="site-content">
          <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
          <main id="main-content">
            <Hero />
            <Technologies />
            <Projects />
            <CodingArena />
            <About />
            <Experience />
            <Achievements />
            <Certifications />
            <Posts />
            <Skills />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
