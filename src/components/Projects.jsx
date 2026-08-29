import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectModal from './ProjectModal';
import GlowCard from './GlowCard';

const ProjectCard = ({ project, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="h-full group"
    >
      <GlowCard className="glass-card rounded-2xl overflow-hidden flex flex-col h-full" borderRadius={16} wrapperClassName="h-full">
        <div className="relative overflow-hidden aspect-video">
        <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
        <img 
          src={project.image} 
          alt={project.title} 
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute top-4 left-4 z-20">
          <span className="bg-[var(--bg-card)] backdrop-blur-sm text-[var(--accent)] text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
            {project.category}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2 hover:text-[var(--accent)] transition-colors">
          {project.title}
        </h3>
        
        <p className="text-[var(--text-secondary)] text-sm mb-4 line-clamp-2">
          {project.shortDescription}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.slice(0, 3).map(tech => (
            <span key={tech} className="text-xs font-medium text-[var(--text-secondary)] bg-[var(--pill-bg)] px-2.5 py-1 rounded-md">
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="text-xs font-medium text-[var(--text-secondary)] bg-[var(--pill-bg)] px-2.5 py-1 rounded-md">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>
        
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-[var(--border-color)]">
          <div className="flex space-x-3">
            {project.github === "COMING SOON" ? (
              <span className="text-[var(--text-muted)] p-1 cursor-not-allowed" title="Source code coming soon">
                <Github size={20} />
              </span>
            ) : (
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors p-1"
                aria-label="GitHub Repository"
              >
                <Github size={20} />
              </a>
            )}
            
            {project.liveDemo === "COMING SOON" ? (
              <span className="text-[var(--text-muted)] p-1 cursor-not-allowed" title="Live demo coming soon">
                <ExternalLink size={20} />
              </span>
            ) : (
              <a 
                href={project.liveDemo} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors p-1"
                aria-label="Live Demo"
              >
                <ExternalLink size={20} />
              </a>
            )}
          </div>
          
          <button 
            onClick={() => onClick(project)}
            className="text-[var(--accent)] text-sm font-semibold flex items-center group/btn"
          >
            View Details 
            <ArrowRight size={16} className="ml-1 transform group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
      </GlowCard>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-padding bg-[var(--bg-secondary)] relative">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="heading-2">Featured <span className="text-[var(--accent)]">Projects</span></h2>
          <p className="text-[var(--text-secondary)]">Building useful products with modern technologies.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(project => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onClick={setSelectedProject} 
            />
          ))}
        </div>
      </div>

      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
};

export default Projects;
