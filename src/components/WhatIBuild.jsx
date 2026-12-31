import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Layers, Sparkles, BrainCircuit, Cpu } from 'lucide-react';
import GlowCard from './GlowCard';
import SectionHeader from './SectionHeader';

const pillars = [
  {
    title: 'Full-Stack Applications',
    description:
      'Responsive and scalable web applications using modern frontend and backend technologies.',
    icon: <Layers size={22} className="text-[#FF7B29]" aria-hidden="true" />,
    technologies: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    example: 'JAMFREE — Smart Traffic Management System',
    accentBorder: 'hover:border-[#FF7B29]/60',
  },
  {
    title: 'Interactive Interfaces',
    description:
      'Clean, intuitive, and visually engaging digital experiences.',
    icon: <Sparkles size={22} className="text-[#FF2E7E]" aria-hidden="true" />,
    technologies: ['React.js', 'Tailwind CSS', 'GSAP', 'Figma', 'UI/UX Design'],
    example: 'Script Engine — Storyboarding & Editor UI',
    accentBorder: 'hover:border-[#FF2E7E]/60',
  },
  {
    title: 'Intelligent Technology',
    description:
      'AI, machine learning, automation, and emerging technology experiments.',
    icon: <BrainCircuit size={22} className="text-[#00F0FF]" aria-hidden="true" />,
    technologies: ['Python', 'Vertex AI', 'Agent Development Kit', 'MongoDB AI'],
    example: 'Google Cloud & MongoDB AI Agent Workflows',
    accentBorder: 'hover:border-[#00F0FF]/60',
  },
  {
    title: 'Embedded and IoT Systems',
    description:
      'Safety, monitoring, automation, and hardware-connected systems.',
    icon: <Cpu size={22} className="text-[#FFB59D]" aria-hidden="true" />,
    technologies: ['Arduino', 'C / C++', 'Temperature & Gas Sensors', 'LCD & Buzzer'],
    example: 'EV Secura — Intelligent EV Safety Monitor',
    accentBorder: 'hover:border-[#FFB59D]/60',
  },
];

const WhatIBuild = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section id="work" aria-labelledby="work-heading" className="section-padding relative overflow-x-clip">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <SectionHeader
          headingId="work-heading"
          eyebrow="CAPABILITIES // FOCUS AREAS"
          titleLead="WHAT I"
          titleAccent="BUILD."
          description="Four core areas where I turn ideas into dependable software, clean interfaces, and hardware-connected systems."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="h-full"
            >
              <GlowCard
                className={`glass-card p-6 sm:p-7 rounded-2xl h-full flex flex-col transition-all duration-300 hover:-translate-y-1 ${pillar.accentBorder}`}
                borderRadius={16}
                wrapperClassName="h-full"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[#06070D]/75 border border-white/10 flex items-center justify-center shrink-0">
                    {pillar.icon}
                  </div>
                  <span className="font-label text-[11px] text-[#988EB8] uppercase tracking-[0.16em]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display text-3xl tracking-[0.04em] text-[#F5F2FF] mb-2.5 leading-none">
                  {pillar.title}
                </h3>

                <p className="text-sm text-[#D4CBE8] leading-relaxed mb-5">
                  {pillar.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {pillar.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-label text-[11px] px-2.5 py-1 rounded-md bg-[var(--pill-bg)] border border-white/10 text-[#E6DCF8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                  <span className="font-label uppercase tracking-[0.12em] text-[#988EB8]">
                    Example:
                  </span>
                  <span className="text-[#00F0FF] font-medium text-right">
                    {pillar.example}
                  </span>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatIBuild;
