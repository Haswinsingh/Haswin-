import React from 'react';
import { motion } from 'framer-motion';
import { achievements } from '../data/achievements';
import AchievementCard from './AchievementCard';

const Achievements = () => {
  return (
    <section id="achievements" className="section-padding relative overflow-hidden">
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="heading-2">Achievements & <span className="text-primary-600 dark:text-primary-400">Highlights</span></h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mt-4 mx-auto">
            Recognition, certifications, and milestones that showcase my dedication to continuous learning and excellence.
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
