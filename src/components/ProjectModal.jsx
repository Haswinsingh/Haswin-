import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, CheckCircle2 } from 'lucide-react';

const ProjectModal = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0D0517]/85 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="relative w-full max-w-4xl bg-[var(--bg-card)] border border-electric-cyan/40 rounded-2xl shadow-[0_32px_90px_rgba(0,0,0,0.65)] overflow-hidden my-auto z-10 max-h-[90vh] flex flex-col"
          >
            {/* Close Button */}
            <div className="absolute top-4 right-4 z-20">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="w-10 h-10 rounded-lg bg-[#0D0517]/80 hover:bg-[#2C1947] border border-white/20 hover:border-electric-cyan text-[#F5ECFF] flex items-center justify-center transition-colors backdrop-blur-md"
              >
                <X size={20} />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain">
              {/* Header Image */}
              <div className="w-full h-56 sm:h-72 relative bg-[#0D0517]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-[#12081F]/55 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="inline-block px-3 py-1 rounded-md bg-sunset-orange text-[#1A0700] font-label text-[11px] font-semibold uppercase tracking-[0.12em]">
                      {project.category}
                    </span>
                    <span className="inline-block px-2.5 py-1 rounded-md bg-[#0D0517]/80 border border-electric-cyan/45 text-[#D3FBFF] font-label text-[11px] tabular-nums">
                      {project.year || '[YEAR]'}
                    </span>
                  </div>
                  <h2
                    id="project-modal-title"
                    className="font-display text-4xl sm:text-6xl tracking-[0.04em] text-[#F5ECFF] leading-none"
                  >
                    {project.title}
                  </h2>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 sm:p-9">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Main Info */}
                  <div className="lg:col-span-2 space-y-7">
                    <div>
                      <h3 className="font-label text-xs uppercase tracking-[0.18em] text-[var(--accent-cyan)] mb-2">
                        Overview
                      </h3>
                      <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
                        {project.fullDescription}
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="bg-[var(--pill-bg)] border border-[var(--border-color)] p-5 rounded-xl">
                        <h4 className="font-bold text-sm uppercase tracking-wider text-coral-pink mb-2">
                          Problem
                        </h4>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {project.problem}
                        </p>
                      </div>
                      <div className="bg-[var(--pill-bg)] border border-[var(--border-color)] p-5 rounded-xl">
                        <h4 className="font-bold text-sm uppercase tracking-wider text-[var(--accent-cyan)] mb-2">
                          Solution
                        </h4>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-label text-xs uppercase tracking-[0.18em] text-[var(--accent)] mb-3.5">
                        Key Features
                      </h3>
                      <ul className="grid sm:grid-cols-2 gap-2.5">
                        {project.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <CheckCircle2
                              size={16}
                              className="text-electric-cyan flex-shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span className="text-[var(--text-secondary)] text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4 pt-2 border-t border-[var(--border-color)]">
                      <div>
                        <h4 className="font-bold text-sm text-[var(--text-primary)] mb-1">
                          Challenges Overcome
                        </h4>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {project.challenges}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-[var(--text-primary)] mb-1">
                          Key Learnings
                        </h4>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {project.learnings}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Sidebar */}
                  <div className="space-y-6">
                    <div className="bg-[var(--pill-bg)] border border-[var(--border-color)] p-5 rounded-xl">
                      <h3 className="font-label text-xs uppercase tracking-[0.16em] text-[var(--accent-cyan)] mb-3.5">
                        Technologies Used
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-primary)] font-label text-xs rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      {project.liveDemo === 'COMING SOON' ? (
                        <span className="btn-primary w-full opacity-55 cursor-not-allowed">
                          <ExternalLink size={16} aria-hidden="true" /> Live Demo (Coming Soon)
                        </span>
                      ) : (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary w-full"
                        >
                          <ExternalLink size={16} aria-hidden="true" /> View Live Demo
                        </a>
                      )}

                      {project.github === 'COMING SOON' ? (
                        <span className="btn-outline w-full opacity-55 cursor-not-allowed">
                          <Github size={16} aria-hidden="true" /> Source (Coming Soon)
                        </span>
                      ) : (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline w-full"
                        >
                          <Github size={16} aria-hidden="true" /> View Source Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
