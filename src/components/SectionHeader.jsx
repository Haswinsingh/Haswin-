import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const SectionHeader = ({
  headingId,
  eyebrow,
  titleLead,
  titleAccent,
  description,
  className = 'mb-12 pb-6 border-b border-[var(--border-color)]',
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  const fullText = `${titleLead} ${titleAccent}`.trim();
  const leadLength = titleLead.length;
  const [visibleChars, setVisibleChars] = useState(prefersReduced ? fullText.length : 0);
  const [done, setDone] = useState(Boolean(prefersReduced));

  useEffect(() => {
    if (prefersReduced) {
      setVisibleChars(fullText.length);
      setDone(true);
      return;
    }

    // If element is already above or inside viewport (e.g. quick anchor jump), trigger reveal immediately
    const rect = ref.current?.getBoundingClientRect();
    const pastOrVisible = Boolean(inView || (rect && rect.top < window.innerHeight));
    if (!pastOrVisible || done) return;

    let rafId = 0;
    const duration = Math.min(440, Math.max(240, fullText.length * 14));
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const count = Math.round(progress * fullText.length);
      setVisibleChars(count);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDone(true);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, prefersReduced, fullText.length, done]);

  const shownLead = fullText.slice(0, Math.min(visibleChars, leadLength));
  const shownAccent =
    visibleChars > leadLength + 1 ? fullText.slice(leadLength + 1, visibleChars) : '';

  return (
    <div
      ref={ref}
      className={`flex flex-col md:flex-row md:items-end justify-between gap-6 ${className}`}
    >
      <div>
        <span className="section-eyebrow block mb-2">{eyebrow}</span>
        <h2 id={headingId} className="heading-2 mb-0" aria-label={fullText}>
          <span aria-hidden="true">
            <span>{shownLead}</span>
            {visibleChars > leadLength && ' '}
            <span className="coastal-gradient-text">{shownAccent}</span>
            {!done && (
              <span className="inline-block w-[3px] h-[0.82em] ml-1 align-middle bg-[#00F0FF] shadow-[0_0_10px_#00F0FF] animate-pulse" />
            )}
          </span>
        </h2>
      </div>

      {description && (
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, filter: 'blur(4px)', y: 6 }}
          animate={done || inView ? { opacity: 1, filter: 'blur(0px)', y: 0 } : undefined}
          transition={{ duration: 0.35, delay: 0.06 }}
          className="text-[var(--text-secondary)] max-w-md text-sm sm:text-base leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
};

export default SectionHeader;
