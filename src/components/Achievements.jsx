import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Award, Trophy, Briefcase, ExternalLink, Image as ImageIcon, X, Pause, Play, ChevronDown, ChevronUp } from 'lucide-react';
import { achievements } from '../data/achievements';
import { useDialogFocus } from '../hooks/useDialogFocus';
import SectionHeader from './SectionHeader';

const orgMap = {
  1: 'Sri Sairam Engineering College (IEEE Foundation Day)',
  2: 'Bureau of Indian Standards (BIS)',
  3: 'Skill Development Club, Sri Sairam Engineering College',
};

const EditorialAchievementCard = ({ item, index, onPreviewImage }) => {
  const prefersReduced = useReducedMotion();
  const [imgIdx, setImgIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const images = (item.images || []).map((img) =>
    typeof img === 'string' ? { src: img, alt: `${item.title} preview` } : img
  );
  const activeImg = images[imgIdx];

  useEffect(() => {
    if (prefersReduced || images.length <= 1 || isPaused || hoverPaused) return;
    const timer = setInterval(() => {
      setImgIdx((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [images.length, prefersReduced, isPaused, hoverPaused]);

  const org = item.organization || item.subtitle || orgMap[item.id] || 'Recognition';
  const chips = item.highlights || item.tags || [];
  const timeframe = item.date || item.year;

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, filter: 'blur(6px)', y: 14 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="award-glint-card relative rounded-2xl glass-card border border-white/12 hover:border-[#FF7B29]/45 transition-colors overflow-hidden grid grid-cols-1 lg:grid-cols-12 group"
    >
      <div
        className="lg:col-span-5 relative min-h-[230px] sm:min-h-[270px] bg-[#06070D] overflow-hidden"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocusCapture={() => setHoverPaused(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setHoverPaused(false);
          }
        }}
      >
        {images.length > 0 ? (
          <>
            <img
              src={activeImg.src}
              alt={activeImg.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? `Play photo slideshow for ${item.title}` : `Pause photo slideshow for ${item.title}`}
                  aria-pressed={isPaused}
                  className="absolute top-2.5 right-2.5 w-9 h-9 rounded-lg bg-[#06070D]/85 border border-white/20 hover:border-[#00F0FF] text-[#D4CBE8] hover:text-[#00F0FF] flex items-center justify-center transition-colors z-10"
                >
                  {isPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
                </button>
                <div className="absolute bottom-2 inset-x-0 flex justify-center gap-1 z-10">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setImgIdx(i)}
                      aria-label={`View photo ${i + 1} for ${item.title}`}
                      aria-pressed={i === imgIdx}
                      className="min-w-[28px] min-h-[28px] flex items-center justify-center rounded-full"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all ${
                          i === imgIdx ? 'w-5 bg-[#FF7B29]' : 'w-2 bg-white/45'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#988EB8]">
            <Award size={40} aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4 relative z-10">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--pill-bg)] border border-[#00F0FF]/35 font-label text-[10px] uppercase tracking-[0.16em] text-[#00F0FF]">
              {item.category === 'INTERNSHIP' ? (
                <Briefcase size={12} aria-hidden="true" />
              ) : item.iconName === 'Trophy' || item.category === 'HACKATHON' ? (
                <Trophy size={12} aria-hidden="true" />
              ) : (
                <Award size={12} aria-hidden="true" />
              )}
              {item.category}
            </span>

            {timeframe && (
              <span className="font-label text-xs text-[#FF7B29] tabular-nums">
                {timeframe}
              </span>
            )}
          </div>

          <h3 className="font-display text-3xl sm:text-4xl tracking-[0.03em] text-[#F5F2FF] leading-tight mb-1.5">
            {item.title}
          </h3>

          <p className="font-label text-xs text-[#FFB59D] mb-4">{org}</p>

          <p className="text-sm text-[#D4CBE8] leading-relaxed">
            {item.description}
          </p>

          {item.details && (
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 pt-3 border-t border-white/10 text-xs sm:text-sm text-[#D4CBE8] leading-relaxed">
                    {item.details}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          {chips.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {chips.map((hl) => (
                <span
                  key={hl}
                  className="font-label text-[10px] px-2.5 py-1 rounded-md bg-[#06070D]/70 border border-white/10 text-[#D4CBE8]"
                >
                  {hl}
                </span>
              ))}
            </div>
          ) : (
            <span className="font-label text-[11px] text-[#988EB8]">
              Verified Award Milestone
            </span>
          )}

          <div className="flex flex-wrap items-center gap-2">
            {item.details && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-[#06070D]/80 border border-white/15 hover:border-[#00F0FF] font-label text-[11px] uppercase tracking-[0.12em] text-[#D4CBE8] hover:text-[#00F0FF] transition-colors"
              >
                {expanded ? (
                  <>
                    Hide Details <ChevronUp size={14} aria-hidden="true" />
                  </>
                ) : (
                  <>
                    View Details <ChevronDown size={14} aria-hidden="true" />
                  </>
                )}
              </button>
            )}

            {activeImg && (
              <button
                type="button"
                onClick={() => onPreviewImage({ src: activeImg.src, title: item.title, alt: activeImg.alt })}
                className="btn-outline min-h-[40px] text-[11px]"
              >
                <ImageIcon size={13} aria-hidden="true" />
                {item.link || item.linkedinUrl ? 'Zoom Photo' : 'View Award Photo'}
              </button>
            )}

            {item.linkedinUrl ? (
              <a
                href={item.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View LinkedIn post for ${item.title} (opens in new tab)`}
                className="btn-outline min-h-[40px] text-[11px]"
              >
                View LinkedIn Post
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            ) : item.link ? (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline min-h-[40px] text-[11px]"
              >
                View Certificate
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Achievements = () => {
  const [lightbox, setLightbox] = useState(null);
  const lightboxRef = useDialogFocus(Boolean(lightbox), () => setLightbox(null));

  return (
    <section id="credentials" aria-labelledby="credentials-heading" className="section-padding relative overflow-x-clip bg-[#080C1D]">
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div className="container-custom relative z-10">
        <SectionHeader
          headingId="credentials-heading"
          eyebrow="AWARDS & MILESTONES // 07"
          titleLead="RECOGNITION AND"
          titleAccent="HIGHLIGHTS."
          description="Awards, internships, and competition finishes across engineering, volunteering, and hackathons."
        />

        <div className="space-y-6">
          {achievements.map((item, idx) => (
            <EditorialAchievementCard
              key={item.id}
              item={item}
              index={idx}
              onPreviewImage={setLightbox}
            />
          ))}
        </div>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightbox && (
              <div
                ref={lightboxRef}
                tabIndex={-1}
                className="fixed inset-0 z-[100] bg-[#06070D]/90 backdrop-blur-md flex items-center justify-center p-4 focus:outline-none"
                role="dialog"
                aria-modal="true"
                aria-label={lightbox.title}
                onClick={() => setLightbox(null)}
              >
                <div
                  className="relative max-w-3xl w-full rounded-2xl bg-[#0E1124] border border-[#00F0FF]/40 p-4"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => setLightbox(null)}
                    aria-label="Close photo preview"
                    className="absolute top-3 right-3 w-11 h-11 rounded-lg bg-[#06070D]/90 border border-white/20 text-[#F5F2FF] hover:border-[#00F0FF] flex items-center justify-center transition-colors"
                  >
                    <X size={18} aria-hidden="true" />
                  </button>
                  <img
                    src={lightbox.src}
                    alt={lightbox.alt || lightbox.title}
                    className="w-full max-h-[78vh] object-contain rounded-xl"
                  />
                  <p className="font-label text-xs text-center text-[#D4CBE8] mt-3">
                    {lightbox.title}
                  </p>
                </div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};

export default Achievements;
