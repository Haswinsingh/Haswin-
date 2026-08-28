import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import './Carousel.css';
import GlowCard from './GlowCard';

const Carousel = ({
  items = [],
  baseWidth = 340,
  autoplay = true,
  autoplayDelay = 3500,
  pauseOnHover = true,
  loop = true,
  round = false
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  
  const totalItems = items.length;
  
  useEffect(() => {
    if (!autoplay || (pauseOnHover && isHovered)) return;
    
    const timer = setInterval(() => {
      setCurrentIndex(prev => {
        if (loop) return (prev + 1) % totalItems;
        return Math.min(prev + 1, totalItems - 1);
      });
    }, autoplayDelay);
    
    return () => clearInterval(timer);
  }, [autoplay, autoplayDelay, isHovered, loop, totalItems]);

  const handleDragEnd = (e, { offset, velocity }) => {
    const swipe = offset.x;
    if (swipe < -30 || velocity.x < -100) {
      setCurrentIndex(prev => loop ? (prev + 1) % totalItems : Math.min(prev + 1, totalItems - 1));
    } else if (swipe > 30 || velocity.x > 100) {
      setCurrentIndex(prev => loop ? (prev - 1 + totalItems) % totalItems : Math.max(prev - 1, 0));
    }
  };

  const getTransform = (index) => {
    let diff = index - currentIndex;
    
    if (loop) {
      if (diff > totalItems / 2) diff -= totalItems;
      if (diff < -totalItems / 2) diff += totalItems;
    }
    
    const rotateY = diff * 25; 
    const translateZ = Math.abs(diff) * -120; 
    const scale = Math.max(0.6, 1 - Math.abs(diff) * 0.1);
    const x = diff * (baseWidth * 0.7);
    const opacity = Math.abs(diff) > 2 ? 0 : 1 - Math.abs(diff) * 0.3;
    const zIndex = 100 - Math.abs(diff);
    
    return { x, rotateY, z: translateZ, scale, opacity, zIndex };
  };

  return (
    <div 
      className="carousel-container"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ perspective: 1200 }}
    >
      <motion.div 
        className="carousel-track"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.1}
        onDragEnd={handleDragEnd}
        style={{ width: baseWidth }}
      >
        {items.map((item, index) => {
          const { x, rotateY, z, scale, opacity, zIndex } = getTransform(index);
          const isActive = index === currentIndex;
          
          return (
            <motion.div
              key={item.id || index}
              className={`carousel-item ${round ? 'rounded-full' : 'rounded-2xl'}`}
              initial={false}
              animate={{ x, rotateY, z, scale, opacity, zIndex }}
              transition={{ type: "spring", stiffness: 250, damping: 25, mass: 1 }}
              style={{
                width: baseWidth,
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0
              }}
              onClick={() => {
                if (!isActive) setCurrentIndex(index);
              }}
            >
              <GlowCard className={`carousel-card-content ${isActive ? 'active-card' : 'inactive-card'}`} borderRadius={round ? 9999 : 16} wrapperClassName="h-full w-full">
                 <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-500">
                    {item.provider}
                  </span>
                  {item.icon && <span className="text-slate-400 dark:text-slate-500">{item.icon}</span>}
                 </div>
                 
                 <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-4 flex-grow leading-snug">
                   {item.title}
                 </h3>
                 
                 <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800/50">
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                      Issued {item.issued}
                    </p>
                    <a 
                      href={item.credential}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full text-sm py-2 px-4 pointer-events-auto"
                      onClick={(e) => {
                        if (!isActive) e.preventDefault();
                      }}
                    >
                      View Credential ↗
                    </a>
                 </div>
              </GlowCard>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default Carousel;
