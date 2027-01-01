import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { RotateCcw, ArrowRight, ArrowDown, Github, Linkedin, Mail, Instagram, GraduationCap, Compass, Sparkles } from 'lucide-react';
import { profileConfig } from '../data/profile';
import { projects } from '../data/projects';
import { experiences } from '../data/experience';
import { certifications } from '../data/certifications';
import './Hero.css';

const MARQUEE_ITEMS = [
  'React.js',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Express.js',
  'Python',
  'MongoDB',
  'Supabase',
  'Tailwind CSS',
  'GSAP',
  'Arduino & IoT',
  'Figma UI/UX',
];

const CountUpNumber = ({ target, pad = false, active, reduced, animateOnMount = false }) => {
  const safeTarget = Number.isFinite(target) ? target : 0;
  const [val, setVal] = useState(safeTarget);

  useEffect(() => {
    if (reduced || !animateOnMount) {
      setVal(safeTarget);
      return;
    }
    if (!active) return;

    let rafId = 0;
    const duration = 700;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(eased * safeTarget));
      if (t < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [safeTarget, active, reduced, animateOnMount]);

  return pad ? String(val).padStart(2, '0') : String(val);
};

const CUTOUT_SOURCES = ['/hero-cutout-gta6.png', '/hero-cutout.png', '/hero-pic.jpeg', '/profile.png'];

const Hero = ({ replayTrigger = 0, onReplayOpening }) => {
  const prefersReduced = useReducedMotion();
  const isInitialRenderRef = useRef(true);
  // Render hero immediately on first load; opening curtain only plays when explicitly replayed.
  const [showOpening, setShowOpening] = useState(false);
  const [cutoutIdx, setCutoutIdx] = useState(0);
  const [bgFailed, setBgFailed] = useState(false);

  const heroRef = useRef(null);
  const particlesRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReduced ? '0%' : '12%']);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.02, prefersReduced ? 1.02 : 1.08]);

  // Interruptible opening curtain (only triggered when user clicks replay)
  useEffect(() => {
    if (isInitialRenderRef.current) {
      isInitialRenderRef.current = false;
      return;
    }
    if (prefersReduced || replayTrigger <= 0) {
      setShowOpening(false);
      return;
    }
    setShowOpening(true);

    const timer = setTimeout(() => setShowOpening(false), 1400);
    const skipOnInput = (e) => {
      if (e.target?.closest?.('[data-replay-trigger]')) return;
      if (e.type === 'keydown' && ['Tab', 'Shift', 'Alt', 'Control', 'Meta'].includes(e.key)) {
        return;
      }
      setShowOpening(false);
    };

    window.addEventListener('pointerdown', skipOnInput, { passive: true });
    window.addEventListener('keydown', skipOnInput, { passive: true });
    window.addEventListener('wheel', skipOnInput, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('pointerdown', skipOnInput);
      window.removeEventListener('keydown', skipOnInput);
      window.removeEventListener('wheel', skipOnInput);
    };
  }, [replayTrigger, prefersReduced]);

  // Lightweight atmospheric coastal light particles (disabled when reduced motion preferred)
  useEffect(() => {
    if (prefersReduced) return;
    const canvas = particlesRef.current;
    if (!canvas) return;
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
    const count = window.innerWidth < 768 ? 14 : 26;
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.5,
      vx: (Math.random() - 0.5) * 0.14,
      vy: -(Math.random() * 0.24 + 0.06),
      a: Math.random() * 0.35 + 0.14,
      rgb: palette[i % palette.length],
    }));

    const tick = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -8) {
          p.y = canvas.height + 8;
          p.x = Math.random() * canvas.width;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.rgb}, ${p.a})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReduced]);

  const safeGreeting = profileConfig?.greeting || "HELLO, I’M";
  const safeRole = profileConfig?.role || 'FULL-STACK DEVELOPER • CREATIVE ENGINEER';
  const safeSummary =
    profileConfig?.heroSummary ||
    'I build practical digital products, immersive interfaces, and technology solutions that turn ideas into meaningful experiences.';
  const safeStatus =
    profileConfig?.status || 'Available for internships, placements, freelance work, and collaborations';
  const safeEmail = profileConfig?.email || 'haswinsinghak@gmail.com';
  const safeSocials = profileConfig?.socials || {};

  const stats = [
    { value: Array.isArray(projects) ? projects.length : 0, pad: true, label: 'Projects built' },
    { value: Array.isArray(experiences) ? experiences.length : 0, pad: true, label: 'Technical communities' },
    { value: Array.isArray(certifications) ? certifications.length : 0, pad: false, label: 'Verified certifications' },
  ];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      ref={heroRef}
      className="hero-gta-section relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-20 pb-0 sm:pt-24"
      style={{ isolation: 'isolate' }}
    >
      {/* OPENING INTRO CURTAIN */}
      <AnimatePresence>
        {showOpening && (
          <motion.div
            key={`opening-${replayTrigger}`}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[90] bg-[#06070D] flex flex-col items-center justify-center px-6"
            role="dialog"
            aria-modal="true"
            aria-label="Opening sequence"
          >
            <svg
              viewBox="0 0 920 210"
              className="w-full max-w-3xl h-auto overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="opening-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FF7B29" />
                  <stop offset="50%" stopColor="#FF2E7E" />
                  <stop offset="100%" stopColor="#00F0FF" />
                </linearGradient>
              </defs>
              <motion.text
                x="460"
                y="165"
                textAnchor="middle"
                fontFamily="'Bebas Neue', Impact, sans-serif"
                fontSize="165"
                letterSpacing="10"
                fill="transparent"
                stroke="url(#opening-stroke)"
                strokeWidth="2.5"
                initial={{ strokeDasharray: 1400, strokeDashoffset: 1400, fillOpacity: 0 }}
                animate={{ strokeDashoffset: 0, fillOpacity: 1 }}
                transition={{
                  strokeDashoffset: { duration: 0.85, ease: 'easeInOut' },
                  fillOpacity: { duration: 0.4, delay: 0.6 },
                }}
                style={{ fill: 'url(#opening-stroke)' }}
              >
                HASWIN
              </motion.text>
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.35 }}
              className="font-label text-xs uppercase tracking-[0.26em] text-[#D3FBFF] mt-2"
            >
              {safeRole}
            </motion.p>

            <button
              type="button"
              onClick={() => setShowOpening(false)}
              className="mt-8 min-h-[44px] px-4 py-2 font-label text-xs uppercase tracking-[0.2em] text-[#C8BFE0] hover:text-[#00F0FF] transition-colors rounded-lg"
            >
              Skip Intro →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BACKGROUND: Blazing GTA 6 Sunset Atmosphere + Real Cutout Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div style={{ y: photoY, scale: photoScale }} className="absolute inset-0">
          {!bgFailed && (
            <img
              src="/hero-bg-gta6.jpg"
              alt=""
              aria-hidden="true"
              decoding="async"
              onError={() => setBgFailed(true)}
              className="w-full h-[145%] -top-[20%] relative object-cover object-[50%_18%] blur-[26px] brightness-[0.86] saturate-[1.38] opacity-95"
              style={{
                WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 60%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, #000 0%, #000 60%, transparent 100%)',
              }}
            />
          )}
        </motion.div>

        {/* GTA 6 Cobalt -> Hot Magenta -> Coral -> Sunset Orange -> Deep Plum Grade */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(46, 26, 108, 0.7) 0%, rgba(164, 28, 106, 0.36) 36%, rgba(255, 118, 46, 0.24) 62%, rgba(17, 6, 29, 0.94) 100%)',
          }}
        />

        {/* Center sunset glow behind DEVELOPER wordmark + Haswin's silhouette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 54% 42% at 50% 42%, rgba(255, 200, 82, 0.4) 0%, rgba(255, 82, 128, 0.26) 46%, transparent 80%)',
          }}
        />

        {/* Edge readability vignette keeping left bio crisp while center glows */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 76% 72% at 54% 42%, transparent 28%, rgba(6, 7, 13, 0.78) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(10, 4, 22, 0.52) 0%, transparent 46%)',
          }}
        />

        {/* Subtle Perspective Horizon Grid */}
        <div className="hero-horizon-grid-wrap" aria-hidden="true">
          <div className="hero-horizon-grid" />
        </div>

        {/* Bottom blend into page & dark lower HUD bar */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(17, 6, 29, 0.48) 0%, transparent 20%, transparent 74%, #06070D 100%)',
          }}
        />

        {/* Soft Light Particles + Film Grain */}
        <canvas ref={particlesRef} aria-hidden="true" className="absolute inset-0 w-full h-full" />
        <div aria-hidden="true" className="absolute inset-0 film-grain opacity-30" />
      </div>

      {/* FOREGROUND EDITORIAL STAGE */}
      <div className="container-custom relative z-10 flex-1 flex flex-col justify-end pt-4 sm:pt-6 pb-5 lg:pb-7">
        {/* GIANT "DEVELOPER" Wordmark + Centered Enhanced GTA 6 Cutout */}
        <div className="relative w-full lg:static flex flex-col items-center justify-end lg:block">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none w-full lg:absolute lg:inset-x-0 lg:top-0 z-[5] flex justify-center px-2 sm:px-6"
          >
            <svg
              viewBox="0 0 1200 250"
              className="w-full max-w-[1160px] h-auto block overflow-visible"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="gta-dev-word" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFF6EC" stopOpacity="0.96" />
                  <stop offset="48%" stopColor="#FFD2B8" stopOpacity="0.92" />
                  <stop offset="84%" stopColor="#FF5E8A" stopOpacity="0.44" />
                  <stop offset="100%" stopColor="#2A0B3D" stopOpacity="0.06" />
                </linearGradient>
              </defs>
              <g transform="translate(0, 228) scale(1, 0.82)">
                <text
                  x="600"
                  y="0"
                  textAnchor="middle"
                  textLength="1160"
                  lengthAdjust="spacingAndGlyphs"
                  fontFamily="'Bebas Neue', Impact, sans-serif"
                  fontSize="346"
                  fontWeight="400"
                  fill="url(#gta-dev-word)"
                >
                  DEVELOPER
                </text>
              </g>
            </svg>
          </div>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none relative -mt-20 sm:-mt-28 lg:mt-0 lg:absolute lg:inset-x-0 lg:bottom-0 z-[10] flex justify-center items-end"
          >
            <div className="relative w-[94%] sm:w-[76%] lg:w-[66%] max-w-[820px]">
              <div className="hero-gta-sun-halo" aria-hidden="true" />
              {cutoutIdx < CUTOUT_SOURCES.length && (
                <img
                  src={CUTOUT_SOURCES[cutoutIdx]}
                  alt="Haswin Singh A K looking out at the sunset coast"
                  fetchpriority="high"
                  loading="eager"
                  decoding="async"
                  onError={() => setCutoutIdx((idx) => idx + 1)}
                  className="hero-gta-cutout w-full h-auto block select-none"
                />
              )}
            </div>
          </motion.div>
        </div>

        <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end w-full lg:pt-48">
          {/* LEFT: Personal Intro, Role, Narrative, CTAs & Truthful Stats */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, filter: 'blur(0px)', x: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-start"
          >
            <span className="font-label text-xs sm:text-[13px] uppercase tracking-[0.26em] text-[#00F0FF] mb-2">
              {safeGreeting}
            </span>

            <h1
              id="hero-heading"
              className="font-display text-[50px] sm:text-[62px] lg:text-[68px] xl:text-[78px] leading-[0.88] tracking-[0.03em] text-[#F5F2FF] uppercase"
            >
              <span className="block">HASWIN</span>
              <span className="block coastal-gradient-text">SINGH A K</span>
            </h1>

            <p className="font-label text-xs sm:text-[13px] uppercase tracking-[0.18em] text-[#FFB59D] mt-3 mb-3">
              {safeRole}
            </p>

            <p className="text-sm sm:text-base text-[#E4DCF4] leading-relaxed max-w-md mb-5 drop-shadow-[0_2px_10px_rgba(6,7,13,0.9)]">
              {safeSummary}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <a href="#projects" className="btn-primary px-5 py-3">
                SEE MY PROJECTS
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn-secondary px-5 py-3">
                CONTACT ME
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-4 border-t border-white/15 w-full max-w-md">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl sm:text-4xl leading-none tracking-[0.04em] coastal-gradient-text tabular-nums">
                    <CountUpNumber
                      target={stat.value}
                      pad={stat.pad}
                      active={!showOpening}
                      reduced={Boolean(prefersReduced)}
                      animateOnMount={replayTrigger > 0}
                    />
                  </p>
                  <p className="font-label text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[#D4CBE8] mt-1 leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CENTER SPACER ON DESKTOP (leaves Haswin's cutout completely unobstructed) */}
          <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

          {/* RIGHT: Compact "Right now" Panel (Positioned cleanly to right of portrait) */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, filter: 'blur(0px)', x: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col items-stretch lg:items-end justify-end"
          >
            <div className="w-full max-w-sm rounded-2xl glass-card bg-[#0B091A]/85 p-5 border border-[#00F0FF]/25 shadow-[0_24px_60px_rgba(3,4,12,0.8)]">
              <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" aria-hidden="true" />
                  <span className="font-label text-xs uppercase tracking-[0.18em] text-[#D3FBFF]">
                    Right now
                  </span>
                </div>
                <span className="font-label text-[10px] uppercase tracking-[0.14em] text-[#FF7B29]">
                  STATUS BRIEF
                </span>
              </div>

              <dl className="space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <GraduationCap size={16} className="text-[#FF7B29] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-label text-[10px] uppercase tracking-[0.16em] text-[#988EB8]">
                      Education
                    </dt>
                    <dd className="text-[#F5F2FF] font-medium mt-0.5">
                      Computer Science Engineering student
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Compass size={16} className="text-[#00F0FF] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-label text-[10px] uppercase tracking-[0.16em] text-[#988EB8]">
                      Focus
                    </dt>
                    <dd className="text-[#D4CBE8] leading-snug mt-0.5">
                      Focused on full-stack development, UI/UX, AI, and embedded systems
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Sparkles size={16} className="text-[#FF2E7E] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="font-label text-[10px] uppercase tracking-[0.16em] text-[#988EB8]">
                      Availability
                    </dt>
                    <dd className="text-[#D4CBE8] leading-snug mt-0.5">
                      {safeStatus}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM BAR + MARQUEE TICKER */}
      <div className="relative z-10 w-full">
        <div className="container-custom flex flex-wrap items-center justify-between gap-4 py-4 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {onReplayOpening && (
              <button
                type="button"
                data-replay-trigger
                onClick={onReplayOpening}
                className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg bg-[#0E1124]/95 hover:bg-[#161A36] border border-[#00F0FF]/35 hover:border-[#FF7B29] text-[#D3FBFF] hover:text-[#FF7B29] font-label text-[11px] uppercase tracking-[0.14em] transition-colors"
              >
                <RotateCcw size={13} aria-hidden="true" />
                PLAY THE OPENING AGAIN
              </button>
            )}

            <div className="flex items-center gap-2">
              <a
                href={safeSocials.github || 'https://github.com/Haswinsingh'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-[#0E1124]/90 border border-white/12 hover:border-[#00F0FF] text-[#D4CBE8] hover:text-[#00F0FF] flex items-center justify-center transition-colors"
              >
                <Github size={16} aria-hidden="true" />
              </a>
              <a
                href={safeSocials.linkedin || 'https://www.linkedin.com/in/haswin-singh-a-k-33266a328'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-[#0E1124]/90 border border-white/12 hover:border-[#00F0FF] text-[#D4CBE8] hover:text-[#00F0FF] flex items-center justify-center transition-colors"
              >
                <Linkedin size={16} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${safeEmail}`}
                aria-label="Email"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-[#0E1124]/90 border border-white/12 hover:border-[#FF7B29] text-[#D4CBE8] hover:text-[#FF7B29] flex items-center justify-center transition-colors"
              >
                <Mail size={16} aria-hidden="true" />
              </a>
              <a
                href={safeSocials.instagram || 'https://www.instagram.com/_haswin_812_'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-[#0E1124]/90 border border-white/12 hover:border-[#FF2E7E] text-[#D4CBE8] hover:text-[#FF2E7E] flex items-center justify-center transition-colors"
              >
                <Instagram size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-2 min-h-[40px] py-2 font-label text-[11px] uppercase tracking-[0.18em] text-[#D4CBE8] hover:text-[#00F0FF] transition-colors"
          >
            <span>Scroll to explore</span>
            <ArrowDown size={14} className="text-[#FF7B29]" aria-hidden="true" />
          </a>
        </div>

        <div
          aria-hidden="true"
          className="hero-marquee-strip border-t border-white/10 bg-[#06070D]/85 backdrop-blur-sm py-2.5 overflow-hidden"
        >
          <div className="hero-marquee-track flex items-center gap-8 whitespace-nowrap font-label text-[11px] uppercase tracking-[0.18em] text-[#C8BFE0]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8">
                <span className="hover:text-[#00F0FF] transition-colors">{item}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF7B29]/60" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
