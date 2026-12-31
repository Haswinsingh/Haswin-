import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Briefcase,
  Trophy,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import { recentHighlights } from '../data/recentHighlights';
import { useDialogFocus } from '../hooks/useDialogFocus';
import SectionHeader from './SectionHeader';

const categoryStyles = {
  INTERNSHIP: {
    badge: 'bg-[#06070D]/90 border-[#00F0FF]/55 text-[#00F0FF]',
    icon: Briefcase,
  },
  HACKATHON: {
    badge: 'bg-[#06070D]/90 border-[#FF7B29]/55 text-[#FFB59D]',
    icon: Trophy,
  },
};

const HighlightCard = ({ item, index, onPreviewImage, isMobileCarousel = false }) => {
  const prefersReduced = useReducedMotion();
  const [imgIdx, setImgIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const images = item.images || [];
  const activeImg = images[imgIdx];
  const style = categoryStyles[item.category] || categoryStyles.HACKATHON;
  const CategoryIcon = style.icon;

  const prevImg = () => setImgIdx((i) => (i - 1 + images.length) % images.length);
  const nextImg = () => setImgIdx((i) => (i + 1) % images.length);

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.35, delay: Math.min(index, 3) * 0.05 }}
      className={`rounded-2xl glass-card border border-white/12 hover:border-[#FF7B29]/55 transition-colors overflow-hidden flex flex-col justify-between group ${
        isMobileCarousel ? 'w-[86vw] max-w-[360px] shrink-0 snap-center' : 'h-full'
      }`}
    >
      <div>
        <div className="relative h-56 sm:h-64 bg-[#06070D] overflow-hidden">
          {activeImg && (
            <img
              src={activeImg.src}
              alt={activeImg.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0E1124] via-transparent to-[#06070D]/45 pointer-events-none"
            aria-hidden="true"
          />

          <div className="absolute top-3 inset-x-3 flex flex-wrap items-center justify-between gap-1.5 z-10">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-label text-[10px] uppercase tracking-[0.16em] backdrop-blur-sm ${style.badge}`}
            >
              <CategoryIcon size={12} aria-hidden="true" />
              {item.category}
            </span>

            {item.date && (
              <span className="font-label text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-md bg-[#06070D]/85 border border-white/15 text-[#F5F2FF] tabular-nums">
                {item.date}
              </span>
            )}
          </div>

          {images.length > 1 && (
            <div className="absolute bottom-3 right-3 flex items-center gap-1.5 z-10">
              <button
                type="button"
                onClick={prevImg}
                aria-label={`Previous photo for ${item.title}`}
                className="w-8 h-8 rounded-lg bg-[#06070D]/85 border border-white/20 hover:border-[#00F0FF] text-[#F5F2FF] flex items-center justify-center transition-colors"
              >
                <ChevronLeft size={15} aria-hidden="true" />
              </button>
              <span className="px-2 py-1 rounded-md bg-[#06070D]/85 border border-white/15 font-label text-[10px] text-[#D4CBE8] tabular-nums">
                {imgIdx + 1}/{images.length}
              </span>
              <button
                type="button"
                onClick={nextImg}
                aria-label={`Next photo for ${item.title}`}
                className="w-8 h-8 rounded-lg bg-[#06070D]/85 border border-white/20 hover:border-[#00F0FF] text-[#F5F2FF] flex items-center justify-center transition-colors"
              >
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>
          )}

          {activeImg && (
            <button
              type="button"
              onClick={() => onPreviewImage({ src: activeImg.src, title: item.title, alt: activeImg.alt })}
              aria-label={`Expand photo for ${item.title}`}
              className="absolute bottom-3 left-3 min-h-[32px] px-2.5 py-1 rounded-lg bg-[#06070D]/85 border border-white/20 hover:border-[#FF7B29] text-[#D4CBE8] hover:text-[#FF7B29] inline-flex items-center gap-1.5 font-label text-[10px] uppercase tracking-wider transition-colors z-10"
            >
              <ImageIcon size={12} aria-hidden="true" />
              Zoom
            </button>
          )}
        </div>

        <div className="p-5 sm:p-6">
          <p className="font-label text-[11px] uppercase tracking-[0.12em] text-[#FFB59D] mb-1.5">
            {item.organization}
          </p>

          <h3 className="font-display text-2xl sm:text-3xl tracking-[0.03em] text-[#F5F2FF] leading-tight mb-2.5">
            {item.title}
          </h3>

          <p className="text-sm text-[#D4CBE8] leading-relaxed mb-4">
            {item.description}
          </p>

          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-label text-[10px] px-2.5 py-1 rounded-md bg-[var(--pill-bg)] border border-white/10 text-[#E4DCF4]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
                className="overflow-hidden"
              >
                <div className="mt-3 pt-3 border-t border-white/10 space-y-3">
                  <p className="text-xs sm:text-sm text-[#D4CBE8] leading-relaxed">
                    {item.details}
                  </p>
                  {images.length > 1 && (
                    <div className="flex items-center gap-2">
                      {images.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setImgIdx(i)}
                          aria-label={`Select photo ${i + 1} for ${item.title}`}
                          aria-pressed={i === imgIdx}
                          className={`w-12 h-10 rounded-lg overflow-hidden border transition-colors ${
                            i === imgIdx ? 'border-[#FF7B29]' : 'border-white/15 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={img.src}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5">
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
      </div>
    </motion.article>
  );
};

const RecentHighlights = () => {
  const [lightbox, setLightbox] = useState(null);
  const lightboxRef = useDialogFocus(Boolean(lightbox), () => setLightbox(null));

  return (
    <section
      id="recent-highlights"
      aria-labelledby="recent-highlights-heading"
      className="section-padding relative overflow-x-clip bg-[#06070D]"
    >
      <div className="absolute inset-x-0 top-0 vice-divider" aria-hidden="true" />
      <div
        className="absolute top-20 left-0 w-72 h-72 rounded-full bg-[#4A0E2E]/25 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="container-custom relative z-10">
        <SectionHeader
          headingId="recent-highlights-heading"
          eyebrow="RECENT MILESTONES // 2026"
          titleLead="RECENT WORK &"
          titleAccent="HIGHLIGHTS."
          description="Recent hackathons and internship milestones from late 2026, ordered from newest to oldest with linked post evidence."
        />

        {/* Desktop & Tablet Spacious Grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-6">
          {recentHighlights.map((item, idx) => (
            <HighlightCard
              key={item.id}
              item={item}
              index={idx}
              onPreviewImage={setLightbox}
            />
          ))}
        </div>

        {/* Mobile Horizontal Swipe Carousel */}
        <div className="md:hidden -mx-4 px-4 overflow-x-auto flex gap-4 snap-x snap-mandatory pb-3">
          {recentHighlights.map((item, idx) => (
            <HighlightCard
              key={item.id}
              item={item}
              index={idx}
              onPreviewImage={setLightbox}
              isMobileCarousel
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

export default RecentHighlights;
