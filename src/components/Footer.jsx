import React from 'react';
import { Github, Linkedin, Instagram, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="relative bg-[var(--bg-nav-glass)] backdrop-blur-md border-t border-[var(--border-color)] py-12 transition-colors duration-300">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-display text-3xl tracking-[0.12em] text-[var(--text-primary)] uppercase mb-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-sunset-orange" aria-hidden="true" />
              HASWIN<span className="text-sunset-orange">.</span>
            </a>
            <p className="text-[var(--text-secondary)] text-sm">
              Building, learning, and creating with technology.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-label text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)]"
          >
            <a href="#home" className="hover:text-[#FFE066] transition-colors">Home</a>
            <a href="#projects" className="hover:text-[#FFE066] transition-colors">Projects</a>
            <a href="#arena" className="hover:text-[#FFE066] transition-colors">Arena</a>
            <a href="#about" className="hover:text-[#FFE066] transition-colors">About</a>
            <a href="#experience" className="hover:text-[#FFE066] transition-colors">Experience</a>
            <a href="#achievements" className="hover:text-[#FFE066] transition-colors">Achievements</a>
            <a href="#certifications" className="hover:text-[#FFE066] transition-colors">Certifications</a>
            <a href="#skills" className="hover:text-[#FFE066] transition-colors">Skills</a>
            <a href="#contact" className="hover:text-[#FFE066] transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/Haswinsingh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-lg border border-[var(--border-color)] flex items-center justify-center text-[var(--text-secondary)] hover:text-electric-cyan hover:border-electric-cyan/60 transition-colors"
            >
              <Github size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/haswin-singh-a-k-33266a328"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg border border-[var(--border-color)] flex items-center justify-center text-[var(--text-secondary)] hover:text-electric-cyan hover:border-electric-cyan/60 transition-colors"
            >
              <Linkedin size={17} />
            </a>
            <a
              href="https://www.instagram.com/_haswin_812_"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-lg border border-[var(--border-color)] flex items-center justify-center text-[var(--text-secondary)] hover:text-coral-pink hover:border-coral-pink/60 transition-colors"
            >
              <Instagram size={17} />
            </a>
            <a
              href="mailto:haswinsinghak@gmail.com"
              aria-label="Email"
              className="w-9 h-9 rounded-lg border border-[var(--border-color)] flex items-center justify-center text-[var(--text-secondary)] hover:text-sunset-orange hover:border-sunset-orange/60 transition-colors"
            >
              <Mail size={17} />
            </a>
          </div>
        </div>

        <div className="pt-7 border-t border-[var(--border-color)] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-label text-xs text-[var(--text-muted)] tracking-[0.06em]">
            © 2026 HASWIN SINGH A K. ALL RIGHTS RESERVED.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2.5 font-label text-xs uppercase tracking-[0.14em] text-[var(--text-secondary)] hover:text-sunset-orange transition-colors group"
          >
            <span>Back to Top</span>
            <span className="w-8 h-8 rounded-full bg-[var(--pill-bg)] border border-[var(--border-color)] group-hover:border-sunset-orange/60 flex items-center justify-center transition-transform group-hover:-translate-y-0.5">
              <ArrowUp size={15} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
