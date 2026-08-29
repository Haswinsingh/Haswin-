import React, { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowRight, Download, Instagram, Trophy, Rocket, Code, Code2 } from 'lucide-react';
import Hyperspeed from './Hyperspeed';
import RoleRotator from './RoleRotator';
import './Hero.css';

const Hero = () => {
  const [isDark, setIsDark] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    setIsDark(document.documentElement.classList.contains('dark'));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    
    const mql = window.matchMedia('(max-width: 768px)');
    setIsMobile(mql.matches);
    const handleResize = (e) => setIsMobile(e.matches);
    mql.addEventListener('change', handleResize);
    
    return () => {
      observer.disconnect();
      mql.removeEventListener('change', handleResize);
    };
  }, []);

  const hyperspeedOptions = useMemo(() => ({
    onSpeedUp: () => {},
    onSlowDown: () => {},
    distortion: 'turbulentDistortion',
    length: isMobile ? 300 : 500,
    roadWidth: 10,
    islandWidth: 2,
    lanesPerRoad: isMobile ? 2 : 3,
    fov: 90,
    fovSpeedUp: 150,
    speedUp: 2,
    carLightsFade: 0.4,
    totalSideLightSticks: isMobile ? 15 : 40,
    lightPairsPerRoadWay: isMobile ? 15 : 60,
    shoulderLinesWidthPercentage: 0.05,
    brokenLinesWidthPercentage: 0.1,
    brokenLinesLengthPercentage: 0.5,
    lightStickWidth: [0.12, 0.5],
    lightStickHeight: [1.3, 1.7],
    movingAwaySpeed: [60, 80],
    movingCloserSpeed: [-120, -160],
    carLightsLength: [20, 100],
    carLightsRadius: [0.08, 0.18],
    carWidthPercentage: [0.35, 0.65],
    carShiftX: [-1.0, 1.0],
    carFloorSeparation: [0, 4],
    colors: {
      roadColor: 0x07060c,
      islandColor: 0x090711,
      background: 0x100c18,
      shoulderLines: 0x161321,
      brokenLines: 0x161321,
      leftCars: [0xff35d6, 0xff4fd8, 0xc44cff, 0x8b5cf6],
      rightCars: [0x00f5ff, 0x00d9ff, 0x00b8ff, 0x168cff],
      sticks: 0x00eaff
    }
  }), [isMobile]);

  return (
    <section id="home" className="hero-section min-h-screen relative overflow-hidden flex items-center pt-20 pb-10" style={{ isolation: 'isolate' }}>
      
      <div className="hero-hyperspeed absolute inset-0 w-full h-full z-0 pointer-events-none">
        <Hyperspeed effectOptions={hyperspeedOptions} />
      </div>
      
      {/* Dynamic Overlay for readability */}
      <div 
        className="hero-overlay absolute inset-0 z-[1] pointer-events-none transition-all duration-700"
        style={{
          background: isDark 
            ? 'radial-gradient(ellipse at center, rgba(10, 7, 18, 0.05) 0%, rgba(10, 7, 18, 0.15) 60%, rgba(5, 4, 10, 0.35) 100%)'
            : 'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0.85) 60%, rgba(255, 255, 255, 0.95) 100%)'
        }}
      ></div>

      <div className="hero-content container-custom relative z-[2] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="order-2 lg:order-1 text-center lg:text-left"
        >
          <div className="inline-flex items-center space-x-2 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 px-3 py-1.5 rounded-full text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            <span>Available for opportunities</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 dark:text-white leading-tight mb-4 tracking-tight">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-400">Haswin</span>
            <br />
            <span className="text-3xl md:text-5xl text-slate-600 dark:text-slate-400 block mt-2">Full-Stack Developer</span>
            <RoleRotator />
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-lg mx-auto lg:mx-0">
            I'm a Computer Science Engineering student and full-stack developer passionate about building modern web applications, intuitive user experiences, and intelligent technology solutions. I enjoy turning ideas into practical, scalable, and user-focused digital products.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4 mb-10">
            <a href="#projects" className="btn-primary w-full sm:w-auto">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="#" className="btn-outline w-full sm:w-auto opacity-70 cursor-not-allowed" onClick={(e) => e.preventDefault()} title="Resume coming soon">
              <Download size={18} /> Resume (Coming Soon)
            </a>
          </div>
          
          <div className="flex items-center justify-center lg:justify-start space-x-5 text-slate-500 dark:text-slate-400">
            <a href="https://github.com/Haswinsingh" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors hover:-translate-y-1 transform duration-300">
              <Github size={24} />
              <span className="sr-only">GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/haswin-singh-a-k-33266a328" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors hover:-translate-y-1 transform duration-300">
              <Linkedin size={24} />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="mailto:haswinsinghak@gmail.com" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors hover:-translate-y-1 transform duration-300">
              <Mail size={24} />
              <span className="sr-only">Email</span>
            </a>
            <a href="https://www.instagram.com/_haswin_812_?utm_source=qr" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors hover:-translate-y-1 transform duration-300">
              <Instagram size={24} />
              <span className="sr-only">Instagram</span>
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="order-1 lg:order-2 flex justify-center items-center relative min-h-[400px] lg:min-h-0"
        >
          <div className="hero-profile-composition">
            {/* Abstract background glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-500 to-blue-300 rounded-full blur-3xl opacity-20 dark:opacity-30 animate-pulse-slow scale-110"></div>
            
            {/* Orbit */}
            <div className="hero-orbit" aria-hidden="true">
               <div className="hero-orbit-dot hero-orbit-dot-1"></div>
               <div className="hero-orbit-dot hero-orbit-dot-2"></div>
            </div>

            {/* Profile Image */}
            <div className="hero-profile-ring">
              <img 
                src="/profile.png" 
                alt="Haswin"
                fetchpriority="high"
                className="hero-profile-image"
              />
            </div>

            {/* Card 1: Hackathons */}
            <div className="hero-floating-card hero-card-hackathon">
               <div className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-500/20 text-amber-500">
                 <Trophy size={20} />
               </div>
               <div className="text-left">
                 <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">Hackathons</p>
                 <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-0.5">Winner & Finalist</p>
               </div>
            </div>

            {/* Card 2: Mastermind */}
            <div className="hero-floating-card hero-card-founder">
               <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-500/20 text-primary-400">
                 <Code2 size={20} />
               </div>
               <div className="text-left">
                 <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">Mastermind</p>
                 <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-0.5">Code Club Magic</p>
               </div>
            </div>

            {/* Card 3: Freelancer */}
            <div className="hero-floating-card hero-card-freelancer">
               <div className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400">
                 <Code size={20} />
               </div>
               <div className="text-left">
                 <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">Freelancer</p>
                 <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-0.5">Web Developer</p>
               </div>
            </div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
};

export default Hero;
