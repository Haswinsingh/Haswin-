import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { skills, currentlyLearning } from '../data/skills';
import SectionHeader from './SectionHeader';

const toolkitCategories = [
  { title: 'Programming', key: 'programming', accent: 'border-l-[#FF7B29]', dot: 'bg-[#FF7B29]' },
  { title: 'Frontend', key: 'frontend', accent: 'border-l-[#00F0FF]', dot: 'bg-[#00F0FF]' },
  { title: 'Backend', key: 'backend', accent: 'border-l-[#FF2E7E]', dot: 'bg-[#FF2E7E]' },
  { title: 'Databases', key: 'database', accent: 'border-l-[#FFB59D]', dot: 'bg-[#FFB59D]' },
  { title: 'UI/UX', key: 'uiux', accent: 'border-l-[#FF2E7E]', dot: 'bg-[#FF2E7E]' },
  { title: 'Tools', key: 'tools', accent: 'border-l-[#00F0FF]', dot: 'bg-[#00F0FF]' },
  { title: 'Operating Systems and Security', key: 'os', accent: 'border-l-[#FF7B29]', dot: 'bg-[#FF7B29]' },
];

const Skills = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section id="toolkit" aria-labelledby="toolkit-heading" className="section-padding relative overflow-x-clip">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <SectionHeader
          headingId="toolkit-heading"
          eyebrow="TECHNICAL TOOLKIT // STACK"
          titleLead="MY"
          titleAccent="TOOLKIT."
          description="Organized by practical role, separating confident everyday skills from beginner and currently learning topics."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {toolkitCategories.map((category, idx) => (
              <motion.div
                key={category.key}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                className={`rounded-2xl glass-card p-6 border-l-2 ${category.accent} ${
                  idx === toolkitCategories.length - 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <h3 className="font-display text-2xl tracking-[0.05em] text-[#F5F2FF] mb-4 flex items-center gap-2.5">
                  <span className={`w-2 h-2 rounded-full ${category.dot}`} aria-hidden="true" />
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills[category.key].map((item) => {
                    const isBeginner = item.toLowerCase().includes('beginner');
                    return (
                      <span
                        key={item}
                        className={`px-3 py-1.5 rounded-lg font-label text-xs border transition-colors ${
                          isBeginner
                            ? 'bg-[#06070D]/75 border-[#FF7B29]/35 text-[#FFB59D]'
                            : 'bg-[var(--pill-bg)] border-white/10 text-[#F5F2FF] hover:border-[#00F0FF]/50'
                        }`}
                      >
                        {item}
                      </span>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="h-full rounded-2xl p-[1px] bg-gradient-to-br from-[#FF7B29]/65 via-[#4A0E2E] to-[#00F0FF]/55 shadow-[0_24px_60px_rgba(3,4,12,0.72)]">
              <div
                className="h-full rounded-[15px] p-6 sm:p-7 flex flex-col justify-between"
                style={{
                  background:
                    'linear-gradient(155deg, #16102C 0%, #3A0D29 56%, #080C1D 100%)',
                }}
              >
                <div>
                  <span className="font-label text-[11px] uppercase tracking-[0.18em] text-[#00F0FF] block mb-2">
                    ACTIVE STUDY TRACK
                  </span>
                  <h3 className="font-display text-4xl tracking-[0.04em] text-[#F5F2FF] leading-none mb-3">
                    CURRENTLY LEARNING
                  </h3>
                  <p className="text-sm text-[#D4CBE8] leading-relaxed mb-6">
                    Areas I am actively studying to deepen my computer science fundamentals and broaden my engineering range.
                  </p>

                  <ul className="space-y-3">
                    {currentlyLearning.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#06070D]/65 border border-white/10 text-sm text-[#F5F2FF]"
                      >
                        <span
                          className="w-2 h-2 rounded-full bg-[#FF7B29] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="font-label text-[11px] uppercase tracking-[0.14em] text-[#988EB8] pt-6 mt-6 border-t border-white/10">
                  Learning in progress • Honest skill progression
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
