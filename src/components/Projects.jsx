import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectModal from './ProjectModal';
import GlowCard from './GlowCard';

const ProjectCard = ({ project, index, onClick }) => {
  const cardRef = useRef(null);

  const handleMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (e.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    el.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (el) el.style.transform = '';
  };

  const accentHover = [
    'hover:border-[#FFE066]/70',
    'hover:border-[#FF2E7E]/75',
    'hover:border-[#FF8A2B]/75',
  ][index % 3];

  const badgeTone = [
    'text-[#FFE066] border-[#FFE066]/45',
    'text-[#FF9EC4] border-[#FF2E7E]/45',
    'text-[#FFB59D] border-[#FF8A2B]/45',
  ][index % 3];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className={`billboard-3d h-full rounded-2xl transition-transform duration-300 ease-card-tilt border border-transparent ${accentHover}`}
      >
        <GlowCard
          className="glass-card rounded-2xl overflow-hidden flex flex-col h-full group"
          borderRadius={16}
          wrapperClassName="h-full"
        >
          {/* Billboard Visual */}
          <div className="relative overflow-hidden aspect-video bg-[#0D0517]">
            <img
              src={project.image}
              alt={`${project.title} project preview`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 ease-parallax-drift group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#190D2B] via-[#190D2B]/25 to-transparent"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-tr from-[#4A0E2E]/40 via-transparent to-[#00F0FF]/15 opacity-70 group-hover:opacity-40 transition-opacity duration-500"
              aria-hidden="true"
            />

            {/* Top HUD Row */}
            <div className="absolute top-3.5 inset-x-3.5 z-10 flex items-center justify-between gap-2">
              <span className="font-label text-[10px] sm:text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-md bg-[#0D0517]/80 backdrop-blur-md border border-white/15 text-[#F5ECFF]">
                {String(index + 1).padStart(2, '0')} // BILLBOARD
              </span>
              <span
                className={`font-label text-[10px] sm:text-[11px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-md bg-[#0D0517]/80 backdrop-blur-md border tabular-nums ${badgeTone}`}
                title="Editable placeholder year in src/data/projects.js"
              >
                {project.year || '[YEAR]'}
              </span>
            </div>
          </div>

          {/* Billboard Content */}
          <div className="p-6 flex flex-col flex-grow">
            <span className="font-label text-[11px] uppercase tracking-[0.14em] text-[var(--accent-cyan)] mb-2 block">
              {project.category}
            </span>

            <h3 className="font-display text-4xl tracking-[0.03em] text-[var(--text-primary)] leading-none mb-2.5 group-hover:text-sunset-orange transition-colors">
              {project.title}
            </h3>

            <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5 line-clamp-3">
              {project.fullDescription || project.shortDescription}
            </p>

            {/* Technologies */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="font-label text-[11px] text-[var(--text-primary)] bg-[var(--pill-bg)] border border-[var(--border-color)] px-2.5 py-1 rounded-md"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 4 && (
                <span className="font-label text-[11px] text-[var(--accent-cyan)] bg-[var(--pill-bg)] border border-electric-cyan/25 px-2.5 py-1 rounded-md">
                  +{project.technologies.length - 4}
                </span>
              )}
            </div>

            {/* Footer Actions */}
            <div className="mt-auto pt-4 border-t border-[var(--border-color)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {project.github === 'COMING SOON' ? (
                  <span
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-color)] text-[var(--text-muted)] cursor-not-allowed opacity-70"
                    title="Source code coming soon"
                    aria-label={`${project.title} GitHub repository coming soon`}
                  >
                    <Github size={17} />
                  </span>
                ) : (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-electric-cyan hover:border-electric-cyan/60 transition-colors"
                    aria-label={`${project.title} GitHub Repository`}
                  >
                    <Github size={17} />
                  </a>
                )}

                {project.liveDemo === 'COMING SOON' ? (
                  <span
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-color)] text-[var(--text-muted)] cursor-not-allowed opacity-70"
                    title="Live demo coming soon"
                    aria-label={`${project.title} live demo coming soon`}
                  >
                    <ExternalLink size={17} />
                  </span>
                ) : (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-sunset-orange hover:border-sunset-orange/60 transition-colors"
                    aria-label={`${project.title} Live Demo`}
                  >
                    <ExternalLink size={17} />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => onClick(project)}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-sunset-orange hover:text-electric-cyan transition-colors group/btn"
              >
                View Case Study
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                />
              </button>
            </div>
          </div>
        </GlowCard>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section-padding relative overflow-x-clip">
      <div
        className="absolute inset-x-0 top-0 vice-divider"
        aria-hidden="true"
      />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[var(--border-color)]"
        >
          <div>
            <span className="section-eyebrow block mb-2">SELECTED WORKS // 02</span>
            <h2 className="heading-2 mb-0">
              Featured <span className="gta-gradient-text">Projects</span>
            </h2>
          </div>
          <p className="text-[var(--text-secondary)] max-w-md text-sm sm:text-base leading-relaxed">
            Real-world builds spanning embedded IoT safety systems, smart city traffic tools, and creative full-stack platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 perspective-stage items-stretch">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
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
