import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Instagram, Download, Send } from 'lucide-react';
import GlowCard from './GlowCard';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-slate-50/50 dark:bg-slate-900/50">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-slate-900 dark:text-white">
              Let's Build Something <br />
              <span className="text-primary-600 dark:text-primary-400">Great Together.</span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-md">
              I'm always interested in building meaningful products, collaborating on technical ideas, and exploring opportunities where I can grow as a software developer.
            </p>

            <div className="mb-8">
              <GlowCard className="glass-card p-5 md:p-6 lg:p-7 border-l-4 border-l-primary-500" borderRadius={16}>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3.5">I'm Open For:</h3>
              <ul className="space-y-3">
                {['Placement Opportunities', 'Software Development Roles', 'Internships', 'Freelance Projects', 'Technical Collaborations'].map(item => (
                  <li key={item} className="flex items-center text-slate-600 dark:text-slate-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>
              </GlowCard>
            </div>

            <div className="flex flex-wrap gap-4 mb-8">
              <a href="mailto:haswinsinghak@gmail.com" className="btn-primary">
                Let's Connect <Send size={18} />
              </a>
              <a href="mailto:haswinsinghak@gmail.com?subject=Hire%20Me" className="btn-secondary">
                Hire Me
              </a>
              <a href="#" className="btn-outline opacity-70 cursor-not-allowed" onClick={(e) => e.preventDefault()} title="Resume coming soon">
                <Download size={18} /> Resume (Coming Soon)
              </a>
            </div>

            <div>
              <GlowCard className="glass-card p-5 md:p-6 lg:p-7 border-l-4 border-l-primary-400" borderRadius={16}>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3.5">Career Goal</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                To secure a strong placement opportunity where I can apply my software development, problem-solving, UI/UX, and emerging AI skills while continuing to learn and contribute to impactful technology products.
              </p>
              </GlowCard>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-start"
          >
            <GlowCard className="glass-card p-5 md:p-6 lg:p-7 shadow-lg" borderRadius={24}>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Contact Details</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-slate-800 flex items-center justify-center text-primary-600 dark:text-primary-400 mr-4 shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Email</p>
                    <a href="mailto:haswinsinghak@gmail.com" className="text-lg font-semibold text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                      haswinsinghak@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-slate-800 flex items-center justify-center text-primary-600 dark:text-primary-400 mr-4 shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Phone</p>
                    <a href="tel:+918838048371" className="text-lg font-semibold text-slate-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                      +91 88380 48371
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-xl bg-primary-50 dark:bg-slate-800 flex items-center justify-center text-primary-600 dark:text-primary-400 mr-4 shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Location</p>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white italic text-opacity-70">
                      Location TBA
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-800">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-4">Social Profiles</p>
                <div className="flex space-x-4">
                  <a href="https://github.com/Haswinsingh" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white dark:hover:bg-primary-600 transition-all duration-300">
                    <Github size={20} />
                  </a>
                  <a href="https://www.linkedin.com/in/haswin-singh-a-k-33266a328" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white dark:hover:bg-primary-600 transition-all duration-300">
                    <Linkedin size={20} />
                  </a>
                  <a href="https://www.instagram.com/_haswin_812_" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white dark:hover:bg-primary-600 transition-all duration-300">
                    <Instagram size={20} />
                  </a>
                </div>
              </div>
            </GlowCard>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
