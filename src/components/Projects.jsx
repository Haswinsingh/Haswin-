import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight, Github, ExternalLink, CheckCircle2 } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';

const ProjectCardBody = ({ project, isActive, onOpenDetails }) => {
  const hasGithub = project.github && project.github !== 'COMING SOON';
  const hasLiveDemo = project.liveDemo && project.liveDemo !== 'COMING SOON';

  return (
    <div
      className={`rounded-2xl glass-card overflow-hidden flex flex-col h-full transition-all duration-300 ${
        isActive
          ? 'border-[#00F0FF]/45 shadow-[0_28px_70px_rgba(3,4,12,0.88)]'
          : 'border-white/15 brightness-[0.76] hover:brightness-95'
      }`}
    >
      <div className="relative aspect-[16/8.6] overflow-hidden bg-[#06070D] shrink-0">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0E1124] via-[#0E1124]/35 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
          <span className="font-label text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-md bg-[#06070D]/85 border border-[#00F0FF]/40 text-[#D3FBFF]">
            {project.category}
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-grow gap-3 text-left">
        <div>
          <h3 className="font-display text-3xl sm:text-4xl tracking-[0.04em] text-[#F5F2FF] leading-none mb-1">
            {project.title}
          </h3>
          <p className="text-xs sm:text-sm font-medium text-[#FF7B29]">
            {project.shortDescription}
          </p>
        </div>

        <dl className="space-y-1.5 text-xs text-[#D4CBE8] bg-[#06070D]/55 border border-white/8 rounded-xl p-3">
          <div>
            <dt className="font-label text-[10px] uppercase tracking-[0.14em] text-[#988EB8] inline mr-1.5">
              Role:
            </dt>
            <dd className="inline text-[#F5F2FF] font-medium">{project.role}</dd>
          </div>
          <div className="line-clamp-2">
            <dt className="font-label text-[10px] uppercase tracking-[0.14em] text-[#988EB8] inline mr-1.5">
              Problem solved:
            </dt>
            <dd className="inline">{project.problem}</dd>
          </div>
        </dl>

        {/* Key Features Preview */}
        <ul className="space-y-1 text-xs text-[#D4CBE8]">
          {project.features.slice(0, 2).map((feat) => (
            <li key={feat} className="flex items-center gap-1.5 truncate">
              <CheckCircle2 size={13} className="text-[#00F0FF] shrink-0" aria-hidden="true" />
              <span className="truncate">{feat}</span>
            </li>
          ))}
        </ul>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="font-label text-[10px] px-2 py-0.5 rounded-md bg-[var(--pill-bg)] border border-white/10 text-[#E4DCF4]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="font-label text-[10px] px-2 py-0.5 rounded-md bg-[var(--pill-bg)] border border-[#00F0FF]/25 text-[#00F0FF]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Honest Link Status + View Details */}
        <div className="mt-auto pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-label text-[#988EB8]">
            {hasGithub ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isActive ? 0 : -1}
                className="inline-flex items-center gap-1 hover:text-[#00F0FF] transition-colors"
              >
                <Github size={13} aria-hidden="true" /> GitHub
              </a>
            ) : (
              <span title="Source code being prepared">Source code being prepared</span>
            )}
            <span aria-hidden="true">•</span>
            {hasLiveDemo ? (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isActive ? 0 : -1}
                className="inline-flex items-center gap-1 hover:text-[#FF7B29] transition-colors"
              >
                <ExternalLink size={13} aria-hidden="true" /> Live Demo
              </a>
            ) : (
              <span title="Case study coming soon">Case study coming soon</span>
            )}
          </div>

          <button
            type="button"
            tabIndex={isActive ? 0 : -1}
            aria-label={`View details for ${project.title}`}
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(project);
            }}
            className="btn-primary min-h-[40px] px-4 py-2 text-[11px] rounded-lg"
          >
            View Details
            <ArrowUpRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);

  const count = projects.length;
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -50) goNext();
    else if (info.offset.x > 50) goPrev();
  };

  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-padding relative overflow-x-clip bg-[#080C1D]">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <SectionHeader
          headingId="projects-heading"
          eyebrow="FEATURED WORK // PROJECTS"
          titleLead="THINGS I'VE"
          titleAccent="BUILT."
          description="Spin through my featured builds—spanning embedded IoT safety, smart traffic systems, and creative web tools."
        />

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects showcase"
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') goPrev();
            if (e.key === 'ArrowRight') goNext();
          }}
        >
        {/* DESKTOP: 3D Rotating Ring */}
        <div className="hidden lg:block relative py-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[940px] h-[360px] rounded-full border border-[#00F0FF]/18 shadow-[0_0_50px_rgba(0,240,255,0.06)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[740px] h-[270px] rounded-full border border-[#FF2E7E]/18"
          />

          <motion.div
            drag={prefersReduced ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={handleDragEnd}
            tabIndex={0}
            aria-label="Featured projects 3D carousel. Use left and right arrow keys or buttons to navigate."
            className="relative h-[640px] flex items-center justify-center cursor-grab active:cursor-grabbing rounded-3xl focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
            style={{ perspective: '1450px' }}
          >
            {projects.map((project, index) => {
              let offset = index - activeIndex;
              if (offset > count / 2) offset -= count;
              if (offset < -count / 2) offset += count;

              const isActive = offset === 0;
              const xOffset = offset * 380;
              const zOffset = isActive ? 0 : -220;
              const rotateY = offset * -24;
              const scale = isActive ? 1 : 0.84;

              return (
                <motion.div
                  key={project.id}
                  animate={{
                    x: xOffset,
                    z: zOffset,
                    rotateY: prefersReduced ? 0 : rotateY,
                    scale,
                    opacity: isActive ? 1 : 0.65,
                  }}
                  transition={{ type: 'spring', stiffness: 210, damping: 26 }}
                  style={{
                    zIndex: isActive ? 30 : 10,
                    transformStyle: 'preserve-3d',
                  }}
                  className="absolute w-[440px] min-h-[580px]"
                >
                  {!isActive && (
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Focus ${project.title} project card`}
                      className="absolute inset-0 z-40 rounded-2xl cursor-pointer bg-transparent"
                    />
                  )}
                  <div
                    inert={!isActive ? '' : undefined}
                    aria-hidden={!isActive}
                    className="h-full"
                  >
                    <ProjectCardBody
                      project={project}
                      isActive={isActive}
                      onOpenDetails={setSelectedProject}
                    />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* MOBILE / TABLET: Swipeable Carousel */}
        <div className="lg:hidden">
          <div className="overflow-hidden">
            <motion.div
              animate={{ x: `-${activeIndex * 100}%` }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              drag={prefersReduced ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              style={{ touchAction: 'pan-y' }}
              className="flex"
            >
              {projects.map((project, index) => {
                const isActive = index === activeIndex;
                return (
                  <div
                    key={project.id}
                    inert={!isActive ? '' : undefined}
                    aria-hidden={!isActive}
                    className="w-full shrink-0 px-1"
                  >
                    <ProjectCardBody
                      project={project}
                      isActive={isActive}
                      onOpenDetails={setSelectedProject}
                    />
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-6 flex items-center justify-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            className="w-11 h-11 rounded-full bg-[#0E1124] border border-white/15 hover:border-[#00F0FF] text-[#F5F2FF] hover:text-[#00F0FF] flex items-center justify-center transition-colors"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>

          <div className="flex flex-col items-center gap-1 min-w-[160px]">
            <span
              aria-live="polite"
              className="font-label text-xs uppercase tracking-[0.16em] text-[#F5F2FF]"
            >
              {projects[activeIndex]?.title}
            </span>
            <div className="flex items-center gap-1">
              {projects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select ${p.title}`}
                  aria-current={idx === activeIndex ? 'true' : 'false'}
                  className="min-w-[28px] min-h-[28px] flex items-center justify-center rounded-full"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-6 bg-gradient-to-r from-[#FF7B29] to-[#00F0FF]'
                        : 'w-2.5 bg-white/30 hover:bg-white/55'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="w-11 h-11 rounded-full bg-[#0E1124] border border-white/15 hover:border-[#FF7B29] text-[#F5F2FF] hover:text-[#FF7B29] flex items-center justify-center transition-colors"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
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
