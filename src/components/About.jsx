import React from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, PenTool, BookOpen, MapPin, Target, Sparkles } from 'lucide-react';
import GlowCard from './GlowCard';

const About = () => {
  const cards = [
    {
      title: 'Full-Stack Developer',
      description:
        'Building responsive and scalable web applications using modern frontend and backend technologies.',
      icon: <Code2 size={22} className="text-sunset-orange" />,
      tags: ['React', 'Node.js', 'JavaScript', 'MongoDB', 'REST API'],
    },
    {
      title: 'UI/UX Developer',
      description:
        'Designing clean, intuitive, and user-focused digital experiences with attention to usability and visual consistency.',
      icon: <PenTool size={22} className="text-coral-pink" />,
      tags: ['Figma', 'Canva', 'UI Design', 'UX', 'Prototyping'],
    },
    {
      title: 'ML Developer',
      description:
        'Exploring machine learning and AI technologies to build intelligent and practical software solutions.',
      icon: <BrainCircuit size={22} className="text-[#FFE066]" />,
      tags: ['Python', 'Machine Learning', 'AI'],
    },
    {
      title: 'Technical Community',
      description:
        'Actively contributing to technical communities and student organizations while developing leadership and collaboration skills.',
      icon: <BookOpen size={22} className="text-[#FFB59D]" />,
      tags: ['IEEE', 'Code Club', 'Kaggle', 'Student Communities'],
    },
  ];

  return (
    <section id="about" className="section-padding relative overflow-x-clip bg-[var(--bg-secondary)]/65">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div
        className="absolute top-12 right-0 w-72 h-72 rounded-full bg-coral-pink/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-8 left-0 w-80 h-80 rounded-full bg-electric-cyan/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        {/* Cinematic Split Profile Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
          {/* Profile Visual Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-[#FFE066]/75 via-[#FF8A2B]/65 to-[#FF2E7E]/75 shadow-[0_28px_70px_rgba(8,2,18,0.58)]">
              <div className="relative rounded-[15px] overflow-hidden bg-[#1A082A] aspect-[4/4.2]">
                <img
                  src="/profile.png"
                  alt="Haswin Singh A K coding on a laptop at Techno Summit 2K25"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(124, 29, 79, 0.18) 0%, transparent 45%, rgba(17, 6, 29, 0.72) 78%, rgba(17, 6, 29, 0.96) 100%)',
                  }}
                  aria-hidden="true"
                />
                <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="font-label text-[10px] uppercase tracking-[0.18em] text-[#FFE066] block mb-0.5">
                      IDENTITY // 03
                    </span>
                    <p className="font-display text-2xl tracking-[0.06em] text-[#FFF4F8] leading-none">
                      HASWIN SINGH A K
                    </p>
                  </div>
                  <span className="font-label text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-md bg-[#11061D]/85 border border-[#FF8A2B]/55 text-[#FFB59D] shrink-0">
                    CSE &bull; SEC
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio, Statement, Location & Goals Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col gap-5"
          >
            <div>
              <span className="section-eyebrow block mb-2">PROFILE // 03</span>
              <h2 className="heading-2 mb-0">
                Turning Ideas Into <span className="gta-gradient-text">Digital Solutions.</span>
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              <p>
                I&apos;m <strong className="text-[var(--text-primary)] font-semibold">Haswin Singh A K</strong>, a Computer Science Engineering student at Sri Sairam Engineering College with a strong interest in full-stack development, UI/UX design, machine learning, and modern software engineering.
              </p>
              <p>
                I enjoy building practical digital products that combine clean interfaces, reliable functionality, and real-world problem solving. My experience includes developing full-stack web applications, working with embedded and IoT systems, designing user interfaces, and exploring intelligent technology solutions.
              </p>
              <p>
                Beyond development, I actively participate in technical communities and student organizations, including IEEE, Code Club, and Kaggle. These experiences have helped me strengthen my leadership, teamwork, communication, and problem-solving skills.
              </p>
            </div>

            {/* Meta Grid: Location / Experience / Personal Statement / Professional Goals */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="glass-card rounded-xl p-4 border-l-2 border-l-[#FFE066]">
                <div className="flex items-center gap-2 mb-1.5">
                  <MapPin size={15} className="text-[#FFE066]" aria-hidden="true" />
                  <span className="font-label text-[11px] uppercase tracking-[0.15em] text-[var(--accent-cyan)]">
                    Location
                  </span>
                </div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  Chennai, Tamil Nadu, India
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  Sri Sairam Engineering College
                </p>
              </div>

              <div className="glass-card rounded-xl p-4 border-l-2 border-l-sunset-orange">
                <div className="flex items-center gap-2 mb-1.5">
                  <Sparkles size={15} className="text-sunset-orange" aria-hidden="true" />
                  <span className="font-label text-[11px] uppercase tracking-[0.15em] text-sunset-orange">
                    Experience &amp; Roles
                  </span>
                </div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  Secretary, IEEE BTS &bull; Code Club Mastermind
                </p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">
                  Student leader, volunteer &amp; hackathon finalist
                </p>
              </div>

              <div className="glass-card rounded-xl p-4 sm:col-span-2 border-l-2 border-l-coral-pink">
                <div className="flex items-center gap-2 mb-1.5">
                  <Target size={15} className="text-coral-pink" aria-hidden="true" />
                  <span className="font-label text-[11px] uppercase tracking-[0.15em] text-coral-pink">
                    Professional Goal
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  To secure a strong placement opportunity where I can apply my software development, problem-solving, UI/UX, and emerging AI skills while continuing to learn and contribute to impactful technology products.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Real Capability Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="h-full"
            >
              <GlowCard
                className="glass-card p-6 hover:-translate-y-1.5 transition-transform duration-300 flex flex-col h-full rounded-2xl"
                borderRadius={16}
                wrapperClassName="h-full"
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--pill-bg)] border border-[var(--border-color)] flex items-center justify-center mb-4">
                  {card.icon}
                </div>
                <h3 className="font-display text-2xl tracking-[0.04em] text-[var(--text-primary)] mb-2 leading-tight">
                  {card.title}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4 flex-grow">
                  {card.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-label text-[10px] font-medium text-[var(--text-secondary)] bg-[var(--pill-bg)] border border-[var(--border-color)] px-2 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
