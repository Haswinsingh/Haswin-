import React from 'react';
import { motion } from 'framer-motion';
import { achievements } from '../data/achievements';
import AchievementCard from './AchievementCard';

const Achievements = () => {
  return (
    <section id="achievements" className="section-padding relative overflow-x-clip">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <span className="section-eyebrow block mb-2">RECOGNITION // 05</span>
          <h2 className="heading-2">
            Achievements &amp; <span className="gta-gradient-text">Highlights</span>
          </h2>
          <p className="text-[var(--text-secondary)] max-w-2xl mt-3 mx-auto text-sm sm:text-base">
            Recognition, awards, and milestones that reflect continuous learning and dedication.
          </p>
        </motion.div>

        <div className="flex flex-col gap-12">
          {achievements.map((item) => (
            <AchievementCard key={item.id} data={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
