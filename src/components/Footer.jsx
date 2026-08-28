import React from 'react';
import { Github, Linkedin, Instagram, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-white/50 dark:bg-slate-950/50 backdrop-blur-sm border-t border-slate-200 dark:border-slate-800 py-12 transition-colors duration-300">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <a href="#home" className="text-xl font-bold tracking-tight text-slate-900 dark:text-white group inline-block mb-2">
              <span className="text-primary-600 dark:text-primary-400">&lt;</span>
              Haswin.
              <span className="text-primary-600 dark:text-primary-400">/&gt;</span>
            </a>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              Building, learning, and creating with technology.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mb-6 md:mb-0 text-sm font-medium text-slate-600 dark:text-slate-400">
            <a href="#about" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">About</a>
            <a href="#projects" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Experience</a>
            <a href="#contact" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Contact</a>
          </div>

          <div className="flex space-x-4">
            <a href="https://github.com/Haswinsingh" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/haswin-singh-a-k-33266a328" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="https://www.instagram.com/_haswin_812_" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors" aria-label="Instagram">
              <Instagram size={20} />
            </a>
            <a href="mailto:haswinsinghak@gmail.com" className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 md:mb-0">
            © 2026 Haswin Singh A K. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-sm font-medium text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors group"
          >
            <span>Back to Top</span>
            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:-translate-y-1 transition-transform">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
