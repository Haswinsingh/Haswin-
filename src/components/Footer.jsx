import React from 'react';
import { Github, Linkedin, Instagram, Mail, ArrowUp } from 'lucide-react';
import { profileConfig } from '../data/profile';

const Footer = () => {
  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="bg-[#06070D]/95 border-t border-white/10 py-10">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-7">
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="font-display text-3xl tracking-[0.12em] text-[#F5F2FF] uppercase inline-block mb-1"
            >
              HASWIN<span className="text-[#FF7B29]">.</span>
            </a>
            <p className="text-xs sm:text-sm text-[#988EB8]">
              Building, learning, and creating with technology.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-x-3 gap-y-1 font-label text-xs uppercase tracking-[0.12em] text-[#D4CBE8]"
          >
            <a href="#home" className="py-2 px-1.5 inline-flex items-center min-h-[40px] hover:text-[#00F0FF] transition-colors">Home</a>
            <a href="#about" className="py-2 px-1.5 inline-flex items-center min-h-[40px] hover:text-[#00F0FF] transition-colors">About</a>
            <a href="#work" className="py-2 px-1.5 inline-flex items-center min-h-[40px] hover:text-[#00F0FF] transition-colors">Work</a>
            <a href="#projects" className="py-2 px-1.5 inline-flex items-center min-h-[40px] hover:text-[#00F0FF] transition-colors">Projects</a>
            <a href="#toolkit" className="py-2 px-1.5 inline-flex items-center min-h-[40px] hover:text-[#00F0FF] transition-colors">Toolkit</a>
            <a href="#credentials" className="py-2 px-1.5 inline-flex items-center min-h-[40px] hover:text-[#00F0FF] transition-colors">Credentials</a>
            <a href="#journey" className="py-2 px-1.5 inline-flex items-center min-h-[40px] hover:text-[#00F0FF] transition-colors">Journey</a>
            <a href="#contact" className="py-2 px-1.5 inline-flex items-center min-h-[40px] hover:text-[#00F0FF] transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={profileConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-[#D4CBE8] hover:text-[#00F0FF] hover:border-[#00F0FF]/50 transition-colors"
            >
              <Github size={16} aria-hidden="true" />
            </a>
            <a
              href={profileConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-[#D4CBE8] hover:text-[#00F0FF] hover:border-[#00F0FF]/50 transition-colors"
            >
              <Linkedin size={16} aria-hidden="true" />
            </a>
            <a
              href={profileConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-[#D4CBE8] hover:text-[#FF2E7E] hover:border-[#FF2E7E]/50 transition-colors"
            >
              <Instagram size={16} aria-hidden="true" />
            </a>
            <a
              href={`mailto:${profileConfig.email}`}
              aria-label="Email"
              className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-[#D4CBE8] hover:text-[#FF7B29] hover:border-[#FF7B29]/50 transition-colors"
            >
              <Mail size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-label text-xs text-[#988EB8]">
            © 2026 Haswin Singh A K. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 min-h-[44px] py-1.5 font-label text-xs uppercase tracking-[0.14em] text-[#D4CBE8] hover:text-[#00F0FF] transition-colors group"
          >
            <span>Back to top</span>
            <span className="w-8 h-8 rounded-full bg-[#0E1124] border border-white/15 group-hover:border-[#00F0FF] flex items-center justify-center transition-transform group-hover:-translate-y-0.5">
              <ArrowUp size={14} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
