import React, { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'HOME', href: '#home', id: 'home' },
  { label: 'PROJECTS', href: '#projects', id: 'projects' },
  { label: 'ARENA', href: '#arena', id: 'arena' },
  { label: 'ABOUT', href: '#about', id: 'about' },
  { label: 'EXPERIENCE', href: '#experience', id: 'experience' },
  { label: 'SKILLS', href: '#skills', id: 'skills' },
  { label: 'CONTACT', href: '#contact', id: 'contact' },
];

const Navbar = ({ darkMode, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(100, Math.max(0, (y / max) * 100)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? 'bg-[var(--bg-nav-glass)] backdrop-blur-xl border-b border-[var(--border-color)] shadow-[0_10px_35px_rgba(7,2,16,0.35)] py-3'
          : 'bg-gradient-to-b from-[#0D0517]/75 via-[#0D0517]/35 to-transparent py-4'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-md focus:bg-sunset-orange focus:text-[#1A0700] focus:font-bold"
      >
        Skip to content
      </a>

      <div className="container-custom flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={closeMenu}
          className="inline-flex items-center gap-2.5 group rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan"
        >
          <span
            className="w-2.5 h-2.5 rounded-full bg-sunset-orange shadow-[0_0_12px_rgba(255,123,41,0.9)] group-hover:bg-electric-cyan group-hover:shadow-[0_0_12px_rgba(0,240,255,0.9)] transition-all"
            aria-hidden="true"
          />
          <span
            className={`font-display text-2xl sm:text-[26px] tracking-[0.12em] uppercase leading-none transition-colors ${
              scrolled || isOpen
                ? 'text-[var(--text-primary)]'
                : 'text-[#F5ECFF]'
            }`}
          >
            HASWIN<span className="text-sunset-orange">.</span>
          </span>
        </a>

        {/* Desktop Minimal Cinematic Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-1.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${
                  isActive
                    ? 'text-sunset-orange'
                    : scrolled
                    ? 'text-[var(--nav-text)] hover:text-[var(--accent-cyan)]'
                    : 'text-[#F5ECFF]/85 hover:text-electric-cyan'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FFE066] via-[#FF8A2B] to-[#FF2E7E]"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right HUD Controls */}
        <div className="hidden lg:flex items-center gap-3">
          <span
            role="status"
            className="hidden xl:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#240B34]/85 border border-[#FFE066]/45 text-[#FFE066] font-label text-[11px] tracking-[0.12em] uppercase"
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#FFE066] shadow-[0_0_8px_#FFE066]"
              aria-hidden="true"
            />
            ONLINE
          </span>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors ${
              scrolled
                ? 'border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] hover:border-electric-cyan/60 bg-[var(--bg-card-glass)]'
                : 'border-white/25 text-[#F5ECFF] hover:text-electric-cyan hover:border-electric-cyan/60 bg-[#190D2B]/65'
            }`}
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href="#contact"
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#FF7B29] to-[#FF2E7E] hover:from-[#FFA042] hover:to-[#FF4D94] text-[#180512] font-label text-[11px] font-bold uppercase tracking-[0.14em] transition-all shadow-[0_0_20px_rgba(255,46,126,0.3)]"
          >
            RESUME SOON
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#240B34]/85 border border-[#FFE066]/45 text-[#FFE066] font-label text-[10px] tracking-[0.12em] uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFE066]" aria-hidden="true" />
            ONLINE
          </span>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors ${
              scrolled || isOpen
                ? 'border-[var(--border-color)] text-[var(--text-primary)] bg-[var(--bg-card-glass)]'
                : 'border-white/25 text-[#F5ECFF] bg-[#190D2B]/70'
            }`}
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-pause-menu"
            className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors ${
              scrolled || isOpen
                ? 'border-[var(--border-color)] text-[var(--text-primary)] bg-[var(--bg-card-glass)]'
                : 'border-white/25 text-[#F5ECFF] bg-[#190D2B]/75'
            }`}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Pause-Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-pause-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-[var(--border-color)] bg-[var(--bg-nav-glass)] backdrop-blur-xl"
          >
            <div className="container-custom py-5 flex flex-col gap-3">
              <div className="flex items-center justify-between text-[11px] font-label uppercase tracking-[0.14em] text-[var(--accent-cyan)] pb-1">
                <span>ONLINE — OPEN FOR OPPORTUNITIES</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {navLinks.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={closeMenu}
                      className={`px-4 py-3 rounded-lg text-xs font-bold uppercase tracking-[0.15em] border transition-colors text-center ${
                        isActive
                          ? 'bg-sunset-orange text-[#1A0700] border-sunset-orange'
                          : 'bg-[var(--bg-card-glass)] text-[var(--text-primary)] border-[var(--border-color)] hover:border-electric-cyan/60'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>

              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-1 w-full py-3 rounded-lg border border-electric-cyan/50 text-center font-label text-xs uppercase tracking-[0.14em] text-[var(--accent-cyan)] bg-electric-cyan/5"
              >
                Resume — Coming Soon
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
      {/* GTA 6 Scroll Depth Progress Bar */}
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/5 pointer-events-none" aria-hidden="true">
        <div
          className="h-full transition-[width] duration-75"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, #4E328C 0%, #FF2E7E 45%, #FF8A2B 78%, #FFE066 100%)',
          }}
        />
      </div>
    </header>
  );
};

export default Navbar;
