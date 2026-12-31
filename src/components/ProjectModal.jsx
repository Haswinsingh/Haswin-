import React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, Github, ExternalLink, CheckCircle2 } from 'lucide-react';
import { useDialogFocus } from '../hooks/useDialogFocus';

const ProjectModal = ({ project, isOpen, onClose }) => {
  const prefersReduced = useReducedMotion();
  const dialogRef = useDialogFocus(Boolean(isOpen && project), onClose);

  if (!project || typeof document === 'undefined') return null;

  const hasGithub = project.github && project.github !== 'COMING SOON';
  const hasLiveDemo = project.liveDemo && project.liveDemo !== 'COMING SOON';

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          ref={dialogRef}
          tabIndex={-1}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto focus:outline-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#06070D]/85 backdrop-blur-md"
          />

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 18 }}
            transition={prefersReduced ? { duration: 0.01 } : { type: 'spring', damping: 28, stiffness: 320 }}
            className="relative w-full max-w-4xl bg-[#0E1124] border border-[#00F0FF]/35 rounded-2xl shadow-[0_32px_90px_rgba(0,0,0,0.75)] overflow-hidden my-auto z-10 max-h-[90vh] flex flex-col"
          >
            <div className="absolute top-4 right-4 z-20">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="w-11 h-11 rounded-lg bg-[#06070D]/90 hover:bg-[#161A36] border border-white/20 hover:border-[#00F0FF] text-[#F5F2FF] flex items-center justify-center transition-colors"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain">
              <div className="w-full h-56 sm:h-72 relative bg-[#06070D]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1124] via-[#06070D]/55 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6">
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
                    <span className="inline-block px-3 py-1 rounded-md bg-[#FF7B29] text-[#06070D] font-label text-[11px] font-bold uppercase tracking-[0.12em]">
                      {project.category}
                    </span>
                    {project.role && (
                      <span className="inline-block px-2.5 py-1 rounded-md bg-[#06070D]/85 border border-[#00F0FF]/40 text-[#D3FBFF] font-label text-[11px]">
                        {project.role}
                      </span>
                    )}
                  </div>
                  <h2
                    id="project-modal-title"
                    className="font-display text-4xl sm:text-6xl tracking-[0.04em] text-[#F5F2FF] leading-none"
                  >
                    {project.title}
                  </h2>
                </div>
              </div>

              <div className="p-6 sm:p-9">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-7">
                    <div>
                      <h3 className="font-label text-xs uppercase tracking-[0.18em] text-[#00F0FF] mb-2">
                        Overview
                      </h3>
                      <p className="text-[#D4CBE8] leading-relaxed text-sm sm:text-base">
                        {project.fullDescription}
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="bg-[#06070D]/65 border border-white/10 p-5 rounded-xl">
                        <h3 className="font-bold text-xs uppercase tracking-wider text-[#FF2E7E] mb-2">
                          Problem Solved
                        </h3>
                        <p className="text-sm text-[#D4CBE8] leading-relaxed">
                          {project.problem}
                        </p>
                      </div>
                      <div className="bg-[#06070D]/65 border border-white/10 p-5 rounded-xl">
                        <h3 className="font-bold text-xs uppercase tracking-wider text-[#00F0FF] mb-2">
                          Solution
                        </h3>
                        <p className="text-sm text-[#D4CBE8] leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-label text-xs uppercase tracking-[0.18em] text-[#FF7B29] mb-3.5">
                        Key Features
                      </h3>
                      <ul className="grid sm:grid-cols-2 gap-2.5">
                        {project.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <CheckCircle2
                              size={16}
                              className="text-[#00F0FF] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span className="text-[#D4CBE8] text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4 pt-3 border-t border-white/10">
                      <div>
                        <h3 className="font-bold text-sm text-[#F5F2FF] mb-1">
                          Challenges Overcome
                        </h3>
                        <p className="text-sm text-[#D4CBE8] leading-relaxed">
                          {project.challenges}
                        </p>
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-[#F5F2FF] mb-1">
                          Key Learnings
                        </h3>
                        <p className="text-sm text-[#D4CBE8] leading-relaxed">
                          {project.learnings}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-[#06070D]/65 border border-white/10 p-5 rounded-xl">
                      <h3 className="font-label text-xs uppercase tracking-[0.16em] text-[#00F0FF] mb-3.5">
                        Technologies Used
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 bg-[#0E1124] border border-white/12 text-[#F5F2FF] font-label text-xs rounded-md"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      {hasLiveDemo ? (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary w-full"
                        >
                          <ExternalLink size={16} aria-hidden="true" /> View Live Demo
                        </a>
                      ) : (
                        <span className="px-5 py-3 rounded-xl bg-[#06070D]/70 border border-white/10 text-center font-label text-xs uppercase tracking-wider text-[#988EB8]">
                          Case study coming soon
                        </span>
                      )}

                      {hasGithub ? (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline w-full"
                        >
                          <Github size={16} aria-hidden="true" /> View Source Code
                        </a>
                      ) : (
                        <span className="px-5 py-3 rounded-xl bg-[#06070D]/70 border border-white/10 text-center font-label text-xs uppercase tracking-wider text-[#988EB8]">
                          Source code being prepared
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ProjectModal;
