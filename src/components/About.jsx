import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, GraduationCap, Target, Briefcase } from 'lucide-react';
import { profileConfig } from '../data/profile';
import SectionHeader from './SectionHeader';

const About = () => {
  const prefersReduced = useReducedMotion();
  const [profileImgIdx, setProfileImgIdx] = React.useState(0);
  const profileSources = ['/profile.png', '/hero-pic.jpeg'];
  const infoCards = [
    {
      icon: <MapPin size={16} className="text-[#FF7B29]" aria-hidden="true" />,
      label: 'Based in',
      value: profileConfig?.location || 'Chennai, Tamil Nadu, India',
    },
    {
      icon: <GraduationCap size={16} className="text-[#00F0FF]" aria-hidden="true" />,
      label: 'Studying',
      value: profileConfig?.degree || 'Computer Science Engineering',
    },
    {
      icon: <Target size={16} className="text-[#FF2E7E]" aria-hidden="true" />,
      label: 'Focus',
      value: profileConfig?.focus || 'Full-stack development, UI/UX, AI, and embedded systems',
    },
    {
      icon: <Briefcase size={16} className="text-[#FFB59D]" aria-hidden="true" />,
      label: 'Open to',
      value: profileConfig?.openTo || 'Internships, placements, freelance projects, and collaborations',
    },
  ];

  return (
    <section id="about" aria-labelledby="about-heading" className="section-padding relative overflow-x-clip bg-[#080C1D]">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div
        className="absolute top-16 right-0 w-72 h-72 rounded-full bg-[#4A0E2E]/35 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <SectionHeader
          headingId="about-heading"
          eyebrow="ABOUT ME // STORY"
          titleLead="TURNING IDEAS INTO"
          titleAccent="DIGITAL SOLUTIONS."
          className="mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Portrait Visual */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-[#FF7B29]/55 via-[#FF2E7E]/45 to-[#00F0FF]/55 shadow-[0_26px_65px_rgba(3,4,12,0.7)]">
              <div className="relative rounded-[15px] overflow-hidden bg-[#0E1124] aspect-[4/4.2]">
                {profileImgIdx < profileSources.length && (
                  <img
                    src={profileSources[profileImgIdx]}
                    alt="Haswin Singh A K working on his laptop at Techno Summit 2K25"
                    loading="lazy"
                    decoding="async"
                    onError={() => setProfileImgIdx((i) => i + 1)}
                    className="w-full h-full object-cover object-top"
                  />
                )}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(6, 7, 13, 0.1) 0%, transparent 45%, rgba(6, 7, 13, 0.72) 78%, rgba(6, 7, 13, 0.96) 100%)',
                  }}
                  aria-hidden="true"
                />
                <div className="absolute bottom-0 inset-x-0 p-5 flex items-end justify-between gap-3">
                  <div>
                    <span className="font-label text-[10px] uppercase tracking-[0.18em] text-[#00F0FF] block mb-0.5">
                      COMPUTER SCIENCE ENGINEERING
                    </span>
                    <p className="font-display text-2xl tracking-[0.06em] text-[#F5F2FF] leading-none">
                      HASWIN SINGH A K
                    </p>
                  </div>
                  <span className="font-label text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-md bg-[#06070D]/85 border border-[#FF7B29]/45 text-[#FFB59D] shrink-0">
                    SEC
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Narrative & 4 Information Cards */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="space-y-4 text-sm sm:text-base text-[#D4CBE8] leading-relaxed">
              <p>
                I&apos;m <strong className="text-[#F5F2FF] font-semibold">Haswin Singh A K</strong>, a Computer Science Engineering student at <strong className="text-[#F5F2FF] font-medium">Sri Sairam Engineering College</strong> with a strong interest in full-stack development, UI/UX design, machine learning, AI, and embedded and IoT systems.
              </p>
              <p>
                I enjoy building practical, scalable, and user-focused digital products that unite clean interfaces with dependable functionality—from responsive full-stack web apps and storyboarding editors to hardware-connected vehicle safety monitors.
              </p>
              <p>
                Beyond code, I actively contribute to technical communities including <strong className="text-[#F5F2FF] font-medium">IEEE</strong>, <strong className="text-[#F5F2FF] font-medium">Code Club</strong>, and <strong className="text-[#F5F2FF] font-medium">Kaggle</strong>. Collaborating across workshops, hackathons, and student leadership roles continues to shape how I engineer, lead, and learn.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {infoCards.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl glass-card p-4 border border-white/10 flex items-start gap-3"
                >
                  <div className="mt-0.5 shrink-0">{item.icon}</div>
                  <div>
                    <span className="font-label text-[10px] uppercase tracking-[0.15em] text-[#988EB8] block">
                      {item.label}
                    </span>
                    <p className="text-xs sm:text-sm text-[#F5F2FF] font-medium mt-0.5 leading-snug">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
