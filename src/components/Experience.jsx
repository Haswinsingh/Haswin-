import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { experiences } from '../data/experience';
import CircleGallery from './CircleGallery';
import './Experience.css';

const Experience = () => {
  const [activeExperience, setActiveExperience] = useState(0);

  // Map experiences to visual logo/text cards for the gallery
  const images = experiences.map((exp, index) => {
    // Generate a clean text/icon treatment since we don't have image files for all of these
    return (
      <div className={`gallery-card-wrapper ${index === activeExperience ? 'is-active' : 'is-inactive'}`} key={exp.id || index}>
        {exp.logo && (
          <img
            className="experience-logo-background"
            src={exp.logo}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
        )}
        <div className="gallery-visual-card">
          <div className="gallery-visual-content">
            <span className="gallery-year">{exp.year.split('—')[0].trim()}</span>
            <h3 className="gallery-org-short">{exp.organization.split('-')[0].trim()}</h3>
            <p className="gallery-role-short">{exp.role}</p>
          </div>
        </div>
      </div>
    );
  });

  return (
    <section id="experience" className="section-padding relative overflow-x-clip">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-6 text-center"
        >
          <span className="section-eyebrow block mb-2">EXPERIENCE &amp; LEADERSHIP // 04</span>
          <h2 className="heading-2">
            Journey &amp; <span className="gta-gradient-text">Experience</span>
          </h2>
          <p className="text-[var(--text-secondary)] mt-2 font-medium tracking-wide text-sm sm:text-base">
            From learning → building → leading → contributing
          </p>
        </motion.div>

        {/* 3D Circular Gallery Area */}
        <div className="relative h-[400px] md:h-[500px] w-full flex flex-col items-center justify-center mb-8">

          <CircleGallery
            images={images}
            radiusPercent={35}
            itemWidth={260}
            itemHeight={340}
            itemScale={0.85}
            borderRadius={20}
            enableDrag={true}
            throwResistance={0.35}
            animationDuration={0.9}
            onItemClick={(index) => setActiveExperience(index)}
            className="journey-circle-gallery"
          />
        </div>

        {/* Fixed Height Details Area */}
        <div className="max-w-3xl mx-auto h-[220px] md:h-[180px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeExperience}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 p-6 md:p-8 glass-card rounded-2xl border border-[var(--border-glass)] shadow-lg text-center flex flex-col justify-center items-center backdrop-blur-xl bg-[var(--bg-card-glass)]"
            >
              <h3 className="text-xl md:text-2xl font-bold text-[var(--text-primary)] mb-1">
                {experiences[activeExperience]?.organization}
              </h3>
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 mb-4">
                <span className="text-[var(--accent)] font-semibold">{experiences[activeExperience]?.role}</span>
                <span className="hidden md:inline text-[var(--text-muted)]">•</span>
                <span className="text-[var(--text-secondary)] text-sm font-medium bg-[var(--pill-bg)] px-3 py-1 rounded-full">{experiences[activeExperience]?.year}</span>
              </div>
              <p className="text-sm md:text-base text-[var(--text-secondary)] max-w-2xl">
                {experiences[activeExperience]?.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Experience;
