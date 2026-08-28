import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, CheckCircle2 } from 'lucide-react';

const ProjectModal = ({ project, isOpen, onClose }) => {
  // Prevent body scroll when modal is open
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

  // Handle escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto pt-20 pb-20">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          ></motion.div>

          {/* Modal Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden my-auto z-10 max-h-full flex flex-col"
          >
            {/* Close Button - Sticky Top */}
            <div className="absolute top-4 right-4 z-20">
              <button 
                onClick={onClose}
                className="p-2 bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-700 backdrop-blur-md rounded-full shadow-sm text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain">
              {/* Header Image */}
              <div className="w-full h-64 sm:h-80 relative">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block px-3 py-1 bg-primary-600 text-white text-xs font-bold rounded-full mb-3">
                    {project.category}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                    {project.title}
                  </h2>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 sm:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  
                  {/* Main Info */}
                  <div className="lg:col-span-2 space-y-8">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Overview</h3>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {project.fullDescription}
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl">
                        <h4 className="font-bold text-slate-900 dark:text-white mb-2">Problem</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {project.problem}
                        </p>
                      </div>
                      <div className="bg-primary-50 dark:bg-primary-900/20 p-5 rounded-2xl">
                        <h4 className="font-bold text-slate-900 dark:text-white mb-2">Solution</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Key Features</h3>
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {project.features.map(feature => (
                          <li key={feature} className="flex items-start">
                            <CheckCircle2 size={18} className="text-primary-500 mr-2 flex-shrink-0 mt-0.5" />
                            <span className="text-slate-600 dark:text-slate-300 text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-1">Challenges Overcome</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{project.challenges}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-1">Key Learnings</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{project.learnings}</p>
                      </div>
                    </div>
                  </div>

                  {/* Sidebar Info */}
                  <div className="space-y-8">
                    <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Technologies Used</h3>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map(tech => (
                          <span key={tech} className="px-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-lg shadow-sm">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col space-y-3">
                      {project.liveDemo === "COMING SOON" ? (
                        <span className="btn-primary w-full opacity-60 cursor-not-allowed flex items-center justify-center">
                          <ExternalLink size={18} className="mr-2" /> Live Demo (Coming Soon)
                        </span>
                      ) : (
                        <a 
                          href={project.liveDemo} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn-primary w-full"
                        >
                          <ExternalLink size={18} /> View Live Demo
                        </a>
                      )}
                      
                      {project.github === "COMING SOON" ? (
                        <span className="btn-outline w-full opacity-60 cursor-not-allowed flex items-center justify-center">
                          <Github size={18} className="mr-2" /> Source (Coming Soon)
                        </span>
                      ) : (
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="btn-outline w-full"
                        >
                          <Github size={18} /> View Source Code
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
