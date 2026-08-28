import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const AchievementSlideshow = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  if (!images || images.length === 0) return null;

  const isSingle = images.length === 1;

  useEffect(() => {
    if (isSingle || isHovered) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [images.length, isHovered, isSingle]);

  const handleNext = (e) => {
    if (e) e.preventDefault();
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e) => {
    if (e) e.preventDefault();
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleDotClick = (index, e) => {
    if (e) e.preventDefault();
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const handleDragEnd = (e, { offset, velocity }) => {
    const swipe = offset.x;
    if (swipe < -40 || velocity.x < -200) {
      handleNext();
    } else if (swipe > 40 || velocity.x > 200) {
      handlePrev();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      handlePrev(e);
    } else if (e.key === 'ArrowRight') {
      handleNext(e);
    }
  };

  const variants = {
    enter: {
      opacity: 0,
      scale: 1.02
    },
    center: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };

  return (
    <div 
      className="relative w-full h-[160px] sm:h-[180px] rounded-[14px] overflow-hidden mb-4 border border-slate-200/10 dark:border-slate-700/30 shadow-sm group select-none flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-primary-500/50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={isSingle ? undefined : handleKeyDown}
      tabIndex={isSingle ? -1 : 0}
      aria-label="Achievement photos"
      role="region"
    >
      {/* Dark gradient overlay at bottom for dots contrast */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent z-[1] pointer-events-none" />

      <AnimatePresence initial={false} mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${title} photo ${currentIndex + 1}`}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          drag={isSingle ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={isSingle ? undefined : handleDragEnd}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
      </AnimatePresence>

      {!isSingle && (
        <>
          {/* Controls Overlay */}
          <div className="absolute inset-0 flex items-center justify-between p-2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-[2]">
            <button 
              onClick={handlePrev}
              tabIndex={-1}
              className="pointer-events-auto w-8 h-8 rounded-full bg-slate-900/60 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/90 hover:text-white hover:bg-slate-900/80 hover:border-primary-500/50 transition-all"
              aria-label="Previous image"
            >
              <ChevronLeft size={18} />
            </button>
            <button 
              onClick={handleNext} 
              tabIndex={-1}
              className="pointer-events-auto w-8 h-8 rounded-full bg-slate-900/60 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/90 hover:text-white hover:bg-slate-900/80 hover:border-primary-500/50 transition-all"
              aria-label="Next image"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Dots */}
          <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5 z-[2]">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => handleDotClick(idx, e)}
                tabIndex={-1}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex 
                    ? 'bg-primary-500 w-3' 
                    : 'bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Go to image ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default AchievementSlideshow;
