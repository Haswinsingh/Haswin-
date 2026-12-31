import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Toolkit', href: '#toolkit', id: 'toolkit' },
  { label: 'Credentials', href: '#credentials', id: 'credentials' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

const mobileNavLinks = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Toolkit', href: '#toolkit', id: 'toolkit' },
  { label: 'Credentials', href: '#credentials', id: 'credentials' },
  { label: 'Journey', href: '#journey', id: 'credentials' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

const orderedSections = [
  { id: 'home', nav: 'home' },
  { id: 'about', nav: 'about' },
  { id: 'work', nav: 'work' },
  { id: 'projects', nav: 'projects' },
  { id: 'toolkit', nav: 'toolkit' },
  { id: 'credentials', nav: 'credentials' },
  { id: 'recent-highlights', nav: 'credentials' },
  { id: 'certifications', nav: 'credentials' },
  { id: 'journey', nav: 'credentials' },
  { id: 'contact', nav: 'contact' },
];

const Navbar = ({ onReplayOpening }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('home');
  const toggleBtnRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(100, Math.max(0, (y / max) * 100)));

      const scrollBottom = y + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 60) {
        setActiveId('contact');
        return;
      }

      const triggerY = window.innerHeight * 0.34;
      let current = 'home';
      for (const item of orderedSections) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = item.nav;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on Escape or outside click and restore focus cleanly
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header ref={headerRef} className="fixed top-3 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#FF7B29] focus:text-[#06070D] focus:font-bold"
      >
        Skip to main content
      </a>

      <div
        className={`pointer-events-auto max-w-6xl mx-auto rounded-2xl transition-all duration-300 border relative overflow-hidden ${
          scrolled || isOpen
            ? 'bg-[#06070D]/95 backdrop-blur-xl border-[#00F0FF]/25 shadow-[0_16px_45px_rgba(3,4,12,0.82)]'
            : 'bg-[#06070D]/80 backdrop-blur-lg border-white/15 shadow-[0_10px_30px_rgba(3,4,12,0.5)]'
        }`}
      >
        <div className="px-3.5 sm:px-6 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {onReplayOpening && (
              <button
                type="button"
                data-replay-trigger
                onClick={() => {
                  closeMenu();
                  onReplayOpening();
                }}
                title="Play the opening again"
                aria-label="Play the opening again"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#00F0FF]/40 bg-[#080C1D]/90 hover:border-[#FF7B29] hover:text-[#FF7B29] text-[#00F0FF] flex items-center justify-center transition-colors shrink-0"
              >
                <RotateCcw size={15} aria-hidden="true" />
              </button>
            )}

            <a
              href="#home"
              onClick={closeMenu}
              className="py-1.5 px-1 font-display text-2xl tracking-[0.12em] text-[#F5F2FF] uppercase leading-none hover:text-[#FF7B29] transition-colors inline-flex items-center min-h-[40px]"
            >
              HASWIN<span className="text-[#FF7B29]">.</span>
            </a>
          </div>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? 'text-[#06070D]'
                      : 'text-[#D4CBE8] hover:text-[#00F0FF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FF7B29] to-[#FF2E7E] -z-10"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0E1124] border border-[#00F0FF]/40 hover:border-[#00F0FF] text-[#D3FBFF] font-label text-[11px] uppercase tracking-[0.12em] transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF]" aria-hidden="true" />
              Open to work
            </a>

            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-white/15 bg-[#0E1124] text-[#F5F2FF] hover:border-[#00F0FF] transition-colors"
            >
              {isOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden border-t border-white/10 bg-[#06070D]/95 px-4 pb-4 pt-3"
            >
              <div className="grid grid-cols-2 gap-2.5">
                {mobileNavLinks.map((link) => {
                  const isActive = activeId === link.id && link.href === `#${link.id}`;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={isActive ? 'location' : undefined}
                      className={`px-3 py-3 min-h-[44px] flex items-center justify-center rounded-xl text-xs font-bold uppercase tracking-[0.14em] text-center border transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-[#FF7B29] to-[#FF2E7E] text-[#06070D] border-transparent'
                          : 'bg-[#0E1124] text-[#D4CBE8] border-white/10 hover:border-[#00F0FF]/60'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        <div className="h-[2px] w-full bg-white/5" aria-hidden="true">
          <div
            className="h-full transition-[width] duration-75"
            style={{
              width: `${scrollProgress}%`,
              background: 'linear-gradient(90deg, #6E38B8 0%, #FF2E7E 40%, #FF7B29 72%, #00F0FF 100%)',
            }}
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
