import React from 'react';
import { motion } from 'framer-motion';
import { skills, currentlyLearning } from '../data/skills';
import GlowCard from './GlowCard';

const categories = [
  { title: 'Programming', key: 'programming', accent: 'bg-[#FF8A2B]', badgeHover: 'hover:border-[#FF8A2B] hover:text-[#FF8A2B]' },
  { title: 'Frontend', key: 'frontend', accent: 'bg-[#FFE066]', badgeHover: 'hover:border-[#FFE066] hover:text-[#FFE066]' },
  { title: 'Backend', key: 'backend', accent: 'bg-[#FF2E7E]', badgeHover: 'hover:border-[#FF2E7E] hover:text-[#FF6588]' },
  { title: 'Database', key: 'database', accent: 'bg-[#FFB59D]', badgeHover: 'hover:border-[#FFB59D] hover:text-[#FFB59D]' },
  { title: 'UI / UX', key: 'uiux', accent: 'bg-[#FF2E7E]', badgeHover: 'hover:border-[#FF2E7E] hover:text-[#FF6588]' },
  { title: 'Tools / Platforms', key: 'tools', accent: 'bg-[#FFE066]', badgeHover: 'hover:border-[#FFE066] hover:text-[#FFE066]' },
  { title: 'OS / Security', key: 'os', accent: 'bg-[#FF8A2B]', badgeHover: 'hover:border-[#FF8A2B] hover:text-[#FF8A2B]' },
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding relative overflow-x-clip">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[var(--border-color)]"
        >
          <div>
            <span className="section-eyebrow block mb-2">TECHNICAL STACK // 08</span>
            <h2 className="heading-2 mb-0">
              Skills &amp; <span className="gta-gradient-text">Tools</span>
            </h2>
          </div>
          <p className="text-[var(--text-secondary)] max-w-md text-sm sm:text-base">
            A clear overview of the languages, frameworks, platforms, and areas I work with and am actively exploring.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Existing Skills Only — Clean Neon Badges */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {categories.map((category, idx) => (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`h-full ${idx === categories.length - 1 ? 'sm:col-span-2' : ''}`}
              >
                <GlowCard
                  className="glass-card p-6 rounded-2xl h-full"
                  borderRadius={16}
                  wrapperClassName="h-full"
                >
                  <h3 className="font-display text-2xl tracking-[0.06em] text-[var(--text-primary)] mb-4 flex items-center gap-3">
                    <span className={`w-6 h-1 rounded-full ${category.accent}`} aria-hidden="true" />
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills[category.key].map((skill) => (
                      <span
                        key={skill}
                        className={`px-3 py-1.5 rounded-lg bg-[var(--pill-bg)] border border-[var(--border-color)] text-[var(--text-primary)] font-label text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 cursor-default ${category.badgeHover}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>

          {/* Currently Learning Neon Spotlight */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-1 h-full"
          >
            <div className="relative h-full rounded-2xl p-[1px] bg-gradient-to-br from-[#FFE066] via-[#FF8A2B] to-[#FF2E7E] shadow-neon-pink">
              <div
                className="relative h-full rounded-[15px] p-7 sm:p-8 overflow-hidden flex flex-col justify-between"
                style={{
                  background:
                    'linear-gradient(155deg, #3E2270 0%, #7C1D4F 50%, #240B34 100%)',
                }}
              >
                <div
                  className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-[#FFE066]/22 blur-3xl pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="absolute -bottom-12 -left-12 w-44 h-44 rounded-full bg-[#FF8A2B]/26 blur-3xl pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <span className="font-label text-[11px] uppercase tracking-[0.2em] text-[#FFE066] block mb-2">
                    ACTIVE TRACK
                  </span>
                  <h3 className="font-display text-4xl tracking-[0.04em] text-[#FFF4F8] leading-none mb-3">
                    Currently Learning
                  </h3>
                  <p className="text-[#F5DCEA] text-sm leading-relaxed mb-7">
                    Core domains and subjects I&apos;m actively studying to sharpen my engineering foundation.
                  </p>

                  <ul className="space-y-3.5">
                    {currentlyLearning.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#140620]/60 border border-white/12 text-[#FFF4F8] hover:border-[#FFE066]/60 transition-colors"
                      >
                        <span
                          className="w-2 h-2 rounded-full bg-[#FFE066] shadow-[0_0_8px_#FFE066] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 pt-6 mt-6 border-t border-white/10 flex items-center justify-between font-label text-[11px] uppercase tracking-[0.14em] text-[#FFB59D]">
                  <span>STATUS: IN PROGRESS</span>
                  <span>2026</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
