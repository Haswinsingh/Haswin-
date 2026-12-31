import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Instagram, ArrowDown, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import { certifications } from '../data/certifications';
import { experiences } from '../data/experience';
import './Hero.css';

const Hero = () => {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const cutoutRef = useRef(null);
  const wordRef = useRef(null);
  const canvasRef = useRef(null);

  // Subtle 3D parallax (respects reduced motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (prefersReduced || !section) return;

    const handleMove = (e) => {
      const rect = section.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      if (bgRef.current) bgRef.current.style.transform = `translate3d(${x * -14}px, ${y * -10}px, 0) scale(1.06)`;
      if (wordRef.current) wordRef.current.style.transform = `translate3d(${x * 16}px, ${y * 8}px, 0)`;
      if (cutoutRef.current) cutoutRef.current.style.transform = `translate3d(${x * -8}px, ${y * -5}px, 0)`;
    };

    const handleLeave = () => {
      if (bgRef.current) bgRef.current.style.transform = '';
      if (wordRef.current) wordRef.current.style.transform = '';
      if (cutoutRef.current) cutoutRef.current.style.transform = '';
    };

    section.addEventListener('pointermove', handleMove, { passive: true });
    section.addEventListener('pointerleave', handleLeave);
    return () => {
      section.removeEventListener('pointermove', handleMove);
      section.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  // Floating GTA 6 golden-coral embers/dust particles
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (prefersReduced || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const palette = ['255, 216, 92', '255, 138, 43', '255, 46, 126'];
    const glyphs = ['</>', '{ }', '=>', '01', 'fn()', '::', '[]'];
    const count = window.innerWidth < 768 ? 14 : 28;
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.9 + 0.6,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -(Math.random() * 0.28 + 0.08),
      a: Math.random() * 0.4 + 0.15,
      rgb: palette[i % palette.length],
      glyph: i % 4 === 0 ? glyphs[i % glyphs.length] : null,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = '500 11px "Fira Code", monospace';
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -14) {
          p.y = canvas.height + 14;
          p.x = Math.random() * canvas.width;
        }
        if (p.glyph) {
          ctx.fillStyle = `rgba(${p.rgb}, ${p.a * 0.72})`;
          ctx.fillText(p.glyph, p.x, p.y);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.rgb}, ${p.a})`;
          ctx.fill();
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // 100% REAL highlights from existing data files (zero invented numbers!)
  const realStats = [
    { value: String(projects.length).padStart(2, '0'), label: 'PROJECTS' },
    { value: String(certifications.length), label: 'CERTIFICATIONS' },
    { value: '2ND', label: 'HACKATHON & BIS' },
    { value: String(experiences.length).padStart(2, '0'), label: 'COMMUNITY ROLES' },
  ];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero-gta-section relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-20 sm:pt-24"
      style={{ isolation: 'isolate' }}
    >
      {/* LAYER 0: Blazing GTA 6 Sunset Atmosphere (Haswin's real photo enhanced into Vice Sunset sky!) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div ref={bgRef} className="absolute inset-0 hero-parallax-layer overflow-hidden">
          <img
            src="/hero-bg-gta6.jpg"
            alt=""
            aria-hidden="true"
            className="w-full h-[145%] -top-[20%] relative object-cover object-[50%_18%] blur-[34px] brightness-[0.82] saturate-[1.35] opacity-90"
            style={{
              WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 58%, transparent 100%)',
              maskImage: 'linear-gradient(to bottom, #000 0%, #000 58%, transparent 100%)',
            }}
          />
        </div>

        {/* Exact GTA 6 Cobalt -> Hot Magenta -> Coral -> Sunset Orange -> Deep Plum Grade */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(46, 26, 108, 0.72) 0%, rgba(164, 28, 106, 0.34) 38%, rgba(255, 118, 46, 0.24) 64%, rgba(17, 6, 29, 0.94) 100%)',
          }}
        />
        {/* Crisp center sunset glow right behind DEVELOPER + Haswin's head */}
        <div
          className="absolute inset-0 light-leak-drift"
          style={{
            background:
              'radial-gradient(ellipse 52% 40% at 50% 42%, rgba(255, 200, 82, 0.36) 0%, rgba(255, 82, 128, 0.24) 45%, transparent 78%)',
          }}
        />
        {/* Edge vignette so left bio & right stats have ultra-sharp contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 75% 70% at 50% 42%, transparent 28%, rgba(17, 6, 29, 0.82) 100%)',
          }}
        />
        {/* Subtle GTA 6 × Coding Arena Perspective Horizon Grid */}
        <div className="hero-arena-grid-wrap" aria-hidden="true">
          <div className="hero-arena-grid" />
        </div>

        {/* Bottom fade into next section */}
        <div
          className="absolute inset-x-0 bottom-0 h-44"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, #11061D 100%)',
          }}
        />
        <div className="absolute inset-0 film-grain opacity-30" />
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      </div>

      {/* MAIN GTA 6 MONITOR-STYLE STAGE ("DEVELOPER" full-width + Centered Cutout + Left Bio + Right Real Stats) */}
      <div className="container-custom relative z-10 flex-1 flex flex-col justify-between pt-4 sm:pt-6 lg:pt-8 pb-6">
        {/* TOP-CENTER: Giant Condensed "DEVELOPER" + Centered Real GTA 6 Cutout */}
        <div className="relative w-full flex-1 flex flex-col justify-end min-h-[380px] sm:min-h-[480px] lg:min-h-[560px]">
          {/* GIANT "DEVELOPER" Wordmark Behind Cutout */}
          <div
            ref={wordRef}
            aria-hidden="true"
            className="hero-parallax-layer pointer-events-none select-none absolute inset-x-0 top-[2%] sm:top-[3%] lg:top-[1%] z-[5] flex justify-center"
          >
            <svg
              viewBox="0 0 1200 330"
              className="w-full max-w-[1260px] h-auto block overflow-visible"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="gta-dev-word" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFF6EC" stopOpacity="0.96" />
                  <stop offset="48%" stopColor="#FFD2B8" stopOpacity="0.92" />
                  <stop offset="82%" stopColor="#FF5E8A" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#2A0B3D" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              <g transform="translate(0, 300) scale(1, 1.05)">
                <text
                  x="600"
                  y="0"
                  textAnchor="middle"
                  textLength="1160"
                  lengthAdjust="spacingAndGlyphs"
                  fontFamily="'Bebas Neue', Impact, sans-serif"
                  fontSize="352"
                  fontWeight="400"
                  fill="url(#gta-dev-word)"
                >
                  DEVELOPER
                </text>
              </g>
            </svg>
          </div>

          {/* CENTERED ENHANCED GTA 6 CUTOUT OF HASWIN (real photo pixels from my pic.jpeg!) */}
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none relative lg:absolute lg:inset-x-0 lg:bottom-0 z-10 flex justify-center items-end order-1 lg:order-none mt-10 sm:mt-20 lg:mt-0"
          >
            <div
              ref={cutoutRef}
              className="relative w-[96%] sm:w-[78%] lg:w-[68%] max-w-[820px] hero-parallax-layer"
            >
              {/* Blazing solar-orange + hot-magenta backlight behind head */}
              <div className="hero-gta-sun-halo" aria-hidden="true" />
              <img
                src="/hero-cutout-gta6.png"
                alt="Haswin Singh A K looking out at the sunset coast enhanced in GTA 6 sunset palette"
                fetchPriority="high"
                loading="eager"
                decoding="async"
                className="hero-gta-cutout w-full h-auto block select-none"
              />
            </div>
          </motion.div>

          {/* LEFT & RIGHT FLANKING CONTENT (sits directly over lower-left & lower-right on desktop, cleanly below on mobile!) */}
          <div className="relative z-20 order-2 lg:order-none grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-end mt-4 lg:mt-0 pb-2 lg:pb-8">
            {/* LEFT FLANK: "Hello, I'm HASWIN SINGH A K" + Role + Supporting Text + CTAs */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="lg:col-span-4 text-left"
            >
              <p className="font-script-italic text-xl sm:text-2xl text-[#FFE066] drop-shadow-[0_2px_14px_rgba(255,123,41,0.5)] leading-none mb-1">
                Hello, I&apos;m
              </p>

              <h1 className="font-display text-[52px] sm:text-[64px] lg:text-[62px] xl:text-[74px] leading-[0.88] tracking-[0.03em] text-[#FFF4F8] uppercase drop-shadow-[0_6px_26px_rgba(12,4,22,0.85)]">
                <span className="block">HASWIN</span>
                <span className="block gta-gradient-text">SINGH A K</span>
              </h1>

              <p className="font-label text-[11px] uppercase tracking-[0.16em] text-[#FFB59D] mt-2.5 mb-2.5">
                CSE STUDENT &bull; FULL-STACK &bull; UI/UX &bull; ML
              </p>

              <p className="text-xs sm:text-sm text-[#F5DCEA] leading-relaxed max-w-xs mb-5 drop-shadow-[0_2px_12px_rgba(12,4,22,0.9)]">
                I create immersive digital experiences, bold interfaces, and memorable visual systems.
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <a href="#projects" className="btn-primary px-5 py-2.5 text-xs">
                  VIEW MY WORK
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a href="#contact" className="btn-secondary px-5 py-2.5 text-xs">
                  CONTACT ME
                </a>
              </div>
            </motion.div>

            {/* CENTER SPACER ON DESKTOP (leaves Haswin's silhouette wide open!) */}
            <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />

            {/* RIGHT FLANK: Stacked Real Highlight Stats (matching monitor reference in blazing GTA 6 orange/magenta!) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-2.5 lg:gap-3.5 lg:text-right pt-1 lg:pt-0"
            >
              {realStats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#180726]/65 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none border border-[#FF6588]/25 lg:border-0 rounded-xl px-3 py-2 lg:p-0"
                >
                  <p className="font-display text-4xl sm:text-5xl lg:text-[48px] leading-[0.9] tracking-[0.03em] gta-gradient-text drop-shadow-[0_4px_18px_rgba(255,46,126,0.45)] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="font-label text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#F5DCEA]/90 mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* BOTTOM HUD ROW: Socials + Scroll Prompt */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#FF6588]/20">
          <div className="flex items-center gap-2.5">
            <a
              href="#arena"
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#240B34]/85 hover:bg-[#38124E] border border-[#FFE066]/45 text-[#FFE066] font-label text-[10px] uppercase tracking-[0.15em] transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFE066] animate-pulse" aria-hidden="true" />
              CODING ARENA // ONLINE
            </a>
            <div className="hidden sm:flex items-center gap-1.5 ml-2">
              <a
                href="https://github.com/Haswinsingh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-8 h-8 rounded-lg bg-[#240B34]/75 border border-white/10 hover:border-[#FFE066]/70 text-[#F0CBE0] hover:text-[#FFE066] flex items-center justify-center transition-colors"
              >
                <Github size={15} />
              </a>
              <a
                href="https://www.linkedin.com/in/haswin-singh-a-k-33266a328"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg bg-[#240B34]/75 border border-white/10 hover:border-[#FFE066]/70 text-[#F0CBE0] hover:text-[#FFE066] flex items-center justify-center transition-colors"
              >
                <Linkedin size={15} />
              </a>
              <a
                href="mailto:haswinsinghak@gmail.com"
                aria-label="Email"
                className="w-8 h-8 rounded-lg bg-[#240B34]/75 border border-white/10 hover:border-[#FF8A2B]/80 text-[#F0CBE0] hover:text-[#FF8A2B] flex items-center justify-center transition-colors"
              >
                <Mail size={15} />
              </a>
              <a
                href="https://www.instagram.com/_haswin_812_?utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg bg-[#240B34]/75 border border-white/10 hover:border-[#FF2E7E]/80 text-[#F0CBE0] hover:text-[#FF2E7E] flex items-center justify-center transition-colors"
              >
                <Instagram size={15} />
              </a>
            </div>
          </div>

          <a
            href="#projects"
            className="inline-flex items-center gap-2 font-label text-[11px] uppercase tracking-[0.2em] text-[#F5DCEA] hover:text-[#FFE066] transition-colors group"
          >
            <span className="w-6 h-6 rounded-full border border-[#FF8A2B]/55 group-hover:border-[#FFE066] flex items-center justify-center scroll-bounce-soft">
              <ArrowDown size={13} aria-hidden="true" />
            </span>
            SCROLL TO EXPLORE
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
