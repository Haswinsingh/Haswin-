import React, { useState, useEffect } from 'react';
import LogoLoop from './LogoLoop';
import {
  SiC,
  SiCplusplus,
  SiOpenjdk,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiPython,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiMongodb,
  SiSupabase,
  SiFirebase,
  SiFigma,
  SiCanvas,
  SiLinux,
  SiGreensock
} from "react-icons/si";

const techLogos = [
  { node: <SiC />, title: "C", ariaLabel: "C" },
  { node: <SiCplusplus />, title: "C++", ariaLabel: "C++" },
  { node: <SiOpenjdk />, title: "Java", ariaLabel: "Java" },
  { node: <SiJavascript />, title: "JavaScript", ariaLabel: "JavaScript" },
  { node: <SiReact />, title: "React.js", ariaLabel: "React.js" },
  { node: <SiNodedotjs />, title: "Node.js", ariaLabel: "Node.js" },
  { node: <SiPython />, title: "Python", ariaLabel: "Python" },
  { node: <SiTypescript />, title: "TypeScript", ariaLabel: "TypeScript" },
  { node: <SiNextdotjs />, title: "Next.js", ariaLabel: "Next.js" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", ariaLabel: "Tailwind CSS" },
  { node: <SiHtml5 />, title: "HTML", ariaLabel: "HTML" },
  { node: <SiCss />, title: "CSS", ariaLabel: "CSS" },
  { node: <SiMongodb />, title: "MongoDB", ariaLabel: "MongoDB" },
  { node: <SiSupabase />, title: "Supabase", ariaLabel: "Supabase" },
  { node: <SiFirebase />, title: "Firebase", ariaLabel: "Firebase" },
  { node: <SiFigma />, title: "Figma", ariaLabel: "Figma" },
  { node: <SiCanvas />, title: "Canva", ariaLabel: "Canva" },
  { node: <SiLinux />, title: "Linux", ariaLabel: "Linux" },
  { node: <SiGreensock />, title: "GSAP", ariaLabel: "GSAP" }
];

const Technologies = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="py-10 border-y border-slate-100 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-900/20 overflow-hidden relative z-10">
      <div className="container-custom">
        <p className="text-center text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-8">
          TECHNOLOGIES I WORK WITH
        </p>
        
        <div className="w-full">
          <LogoLoop
            logos={techLogos}
            speed={isMobile ? 55 : 70}
            direction="left"
            logoHeight={isMobile ? 24 : 32}
            gap={isMobile ? 28 : 40}
            hoverSpeed={0}
            scaleOnHover={true}
            fadeOut={true}
            ariaLabel="Technologies I work with"
          />
        </div>
      </div>
    </section>
  );
};

export default Technologies;
