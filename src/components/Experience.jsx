import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { experiences } from '../data/experience';
import SectionHeader from './SectionHeader';

const chronologicalExperiences = [...experiences].reverse();

const Experience = () => {
  const prefersReduced = useReducedMotion();
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  return (
    <section id="journey" aria-labelledby="journey-heading" className="section-padding relative overflow-x-clip bg-[#080C1D]">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <SectionHeader
          headingId="journey-heading"
          eyebrow="JOURNEY & LEADERSHIP // TIMELINE"
          titleLead="HOW I GOT"
          titleAccent="HERE."
          description="From event volunteering and community chapters to leading campus technical societies."
          className="mb-14 pb-6 border-b border-[var(--border-color)]"
        />

        <div ref={timelineRef} className="relative max-w-4xl mx-auto pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-white/10 rounded-full"
          />

          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : scaleY,
              originY: 0,
              background:
                'linear-gradient(180deg, #00F0FF 0%, #FF2E7E 52%, #FF7B29 100%)',
            }}
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] rounded-full shadow-[0_0_16px_rgba(0,240,255,0.65)]"
          />

          <div className="space-y-6">
            {chronologicalExperiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: Math.min(idx, 3) * 0.04 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[37px] top-6 w-3.5 h-3.5 rounded-full bg-[#06070D] border-2 border-[#00F0FF] shadow-[0_0_10px_rgba(0,240,255,0.75)]"
                />

                <div className="rounded-2xl glass-card p-5 sm:p-6 border border-white/10 hover:border-[#00F0FF]/40 transition-colors flex flex-col sm:flex-row sm:items-start gap-4">
                  {exp.logo && (
                    <div className="w-12 h-12 rounded-xl bg-white/95 p-1.5 flex items-center justify-center shrink-0 border border-white/20">
                      <img
                        src={exp.logo}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="font-label text-[11px] uppercase tracking-[0.14em] text-[#00F0FF]">
                        {exp.year}
                      </span>
                      <span className="font-label text-[11px] uppercase tracking-[0.12em] text-[#FF7B29] font-semibold">
                        {exp.role}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[#F5F2FF] leading-snug mb-1.5">
                      {exp.organization}
                    </h3>

                    <p className="text-sm text-[#D4CBE8] leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
