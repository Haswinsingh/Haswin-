import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Technologies from './components/Technologies';
import About from './components/About';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorGrid from './components/CursorGrid';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return savedTheme === 'dark' || (!savedTheme && prefersDark);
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

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className="app min-h-screen bg-[var(--bg-primary)] transition-colors duration-300 text-[var(--text-primary)]">
      <div className="global-background">
        <div className="cursor-grid-layer">
          <CursorGrid
            cellSize={isMobile ? 110 : 70}
            color={darkMode ? "#3B82F6" : "#2563EB"}
            radius={isMobile ? 100 : 180}
            falloff="smooth"
            holdTime={400}
            fadeDuration={isMobile ? 400 : 800}
            lineWidth={1.2}
            maxOpacity={darkMode ? (isMobile ? 0.25 : 0.35) : (isMobile ? 0.35 : 0.45)}
            fillOpacity={darkMode ? 0.015 : 0.025}
            gridOpacity={darkMode ? 0.025 : 0.04}
            cellRadius={8}
            clickPulse={true}
            pulseSpeed={600}
          />
        </div>
      </div>

      <div className="site-content">
        <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
        <main>
          <Hero />
          <Technologies />
          <About />
          <Experience />
          <Achievements />
          <Certifications />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
