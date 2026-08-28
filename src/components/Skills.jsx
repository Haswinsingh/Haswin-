import React from 'react';
import { motion } from 'framer-motion';
import { skills, currentlyLearning } from '../data/skills';
import GlowCard from './GlowCard';

const Skills = () => {
  const categories = [
    { title: "Programming", key: "programming" },
    { title: "Frontend", key: "frontend" },
    { title: "Backend", key: "backend" },
    { title: "Database", key: "database" },
    { title: "UI/UX", key: "uiux" },
    { title: "Tools / Platforms", key: "tools" },
    { title: "OS / Security", key: "os" }
  ];

  return (
    <section id="skills" className="section-padding relative">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 md:w-2/3"
        >
          <h2 className="heading-2">Technical <span className="text-primary-600 dark:text-primary-400">Expertise</span></h2>
          <p className="text-slate-600 dark:text-slate-400">
            A comprehensive overview of my technical skills, tools, and the technologies I am currently exploring.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          {/* Main Skills Grid */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {categories.map((category, idx) => (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="h-full"
              >
                <GlowCard className="glass-card p-6 rounded-2xl" borderRadius={16} wrapperClassName="h-full">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center">
                  <span className="w-8 h-1 bg-primary-500 rounded-full mr-3"></span>
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills[category.key].map(skill => (
                    <span 
                      key={skill} 
                      className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium rounded-full shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                </GlowCard>
              </motion.div>
            ))}
          </div>

          {/* Currently Learning Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-1 h-full"
          >
            <GlowCard className="bg-gradient-to-br from-primary-600 to-blue-500 rounded-3xl p-8 text-white h-full relative overflow-hidden shadow-xl" borderRadius={24} wrapperClassName="h-full">
              {/* Decorative rings */}
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full border-4 border-white/20 blur-[1px]"></div>
              <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-24 h-24 rounded-full border-4 border-white/20 blur-[1px]"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-2">Currently Learning</h3>
                <p className="text-primary-100 text-sm mb-6">Technologies I'm actively exploring to expand my skill set.</p>
                
                <ul className="space-y-4">
                  {currentlyLearning.map(item => (
                    <li key={item} className="flex items-center text-white/90">
                      <div className="w-2 h-2 rounded-full bg-white mr-3 animate-pulse"></div>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlowCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
