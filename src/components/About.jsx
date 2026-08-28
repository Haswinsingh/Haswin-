import React from 'react';
import { motion } from 'framer-motion';
import { Code2, BrainCircuit, PenTool, BookOpen } from 'lucide-react';
import GlowCard from './GlowCard';

const About = () => {
  const cards = [
    {
      title: "Full-Stack Developer",
      description: "Building responsive and scalable web applications using modern frontend and backend technologies.",
      icon: <Code2 size={24} className="text-primary-500" />,
      tags: ["React", "Node.js", "JavaScript", "MongoDB", "REST API"]
    },
    {
      title: "UI/UX Developer",
      description: "Designing clean, intuitive, and user-focused digital experiences with attention to usability and visual consistency.",
      icon: <PenTool size={24} className="text-primary-500" />,
      tags: ["Figma", "Canva", "UI Design", "UX", "Prototyping"]
    },
    {
      title: "ML Developer",
      description: "Exploring machine learning and AI technologies to build intelligent and practical software solutions.",
      icon: <BrainCircuit size={24} className="text-primary-500" />,
      tags: ["Python", "Machine Learning", "AI"]
    },
    {
      title: "Technical Community",
      description: "Actively contributing to technical communities and student organizations while developing leadership and collaboration skills.",
      icon: <BookOpen size={24} className="text-primary-500" />,
      tags: ["IEEE", "Code Club", "Kaggle", "Student Communities"]
    }
  ];

  return (
    <section id="about" className="section-padding relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 dark:bg-primary-900/20 rounded-full blur-3xl opacity-50 -z-10"></div>
      
      <div className="container-custom">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 md:w-3/4"
        >
          <h2 className="heading-2">Turning Ideas Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-400">Digital Solutions.</span></h2>
          <div className="text-lg text-slate-600 dark:text-slate-400 space-y-4 mt-6">
            <p>
              I'm Haswin Singh A K, a Computer Science Engineering student at Sri Sairam Engineering College with a strong interest in full-stack development, UI/UX design, machine learning, and modern software engineering.
            </p>
            <p>
              I enjoy building practical digital products that combine clean interfaces, reliable functionality, and real-world problem solving. My experience includes developing full-stack web applications, working with embedded and IoT systems, designing user interfaces, and exploring intelligent technology solutions.
            </p>
            <p>
              Beyond development, I actively participate in technical communities and student organizations, including IEEE, Code Club, and Kaggle. These experiences have helped me strengthen my leadership, teamwork, communication, and problem-solving skills.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <GlowCard className="glass-card p-6 hover:-translate-y-2 transition-transform duration-300 flex flex-col h-full" borderRadius={16} wrapperClassName="h-full">
              <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-slate-800 flex items-center justify-center mb-4">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{card.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4 flex-grow">
                {card.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {card.tags.map(tag => (
                  <span key={tag} className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/50 px-2 py-1 rounded-md">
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
