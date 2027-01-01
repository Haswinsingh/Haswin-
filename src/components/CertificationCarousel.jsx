import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight } from 'lucide-react';
import './CertificationCarousel.css';

import googleLogo from '../assets/logos/google.svg';
import mongodbLogo from '../assets/logos/mongodb.svg';
import ulsaLogo from '../assets/logos/ulsa.svg';
import tataLogo from '../assets/logos/tata.svg';
import awsLogo from '../assets/logos/aws.svg';

const getIssuerLogo = (issuer = "") => {
  const normalized = issuer.toLowerCase();
  if (normalized.includes("google")) return googleLogo;
  if (normalized.includes("mongodb")) return mongodbLogo;
  if (normalized.includes("latino") || normalized.includes("ulsa")) return ulsaLogo;
  if (normalized.includes("tata")) return tataLogo;
  if (normalized.includes("amazon") || normalized.includes("aws")) return awsLogo;
  return null;
};

const CertificationCarousel = ({
  items = [],
  depth = 220,
  spread = 90,
  tilt = 22,
  perspective = 1400,
  visibleCards = 4,
  blur = 6,
  autoplay = true,
  autoplayDelay = 3200,
  loop = true
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const totalItems = items.length;

  useEffect(() => {
    if (!autoplay || isHovered || isDragging || !isVisible) return;

    const timer = setInterval(() => {
      setCurrentIndex(prev => loop ? (prev + 1) % totalItems : Math.min(prev + 1, totalItems - 1));
    }, autoplayDelay);

    return () => clearInterval(timer);
  }, [autoplay, autoplayDelay, isHovered, isDragging, loop, totalItems, isVisible]);

  const handleNext = () => {
    setCurrentIndex(prev => loop ? (prev + 1) % totalItems : Math.min(prev + 1, totalItems - 1));
  };

  const handlePrev = () => {
    setCurrentIndex(prev => loop ? (prev - 1 + totalItems) % totalItems : Math.max(prev - 1, 0));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalItems]);

  const handleDragEnd = (e, { offset, velocity }) => {
    setIsDragging(false);
    if (offset.x < -50 || velocity.x < -200) {
      handleNext();
    } else if (offset.x > 50 || velocity.x > 200) {
      handlePrev();
    }
  };

  const getTransform = (index) => {
    let diff = index - currentIndex;

    if (loop) {
      const half = Math.floor(totalItems / 2);
      if (diff > half) diff -= totalItems;
      if (diff < -half) diff += totalItems;
    }

    const absDiff = Math.abs(diff);
    const isActive = diff === 0;

    const currentVisible = isMobile ? 2 : visibleCards;

    const actualDepth = isMobile ? depth * 0.6 : depth;
    const actualBlur = isMobile ? blur * 0.5 : blur;
    
    if (absDiff > currentVisible) {
      return {
        x: Math.sign(diff) * spread * currentVisible,
        z: -actualDepth * currentVisible,
        rotateY: 0,
        scale: 0.8,
        opacity: 0,
        filter: `blur(${actualBlur}px) brightness(0.1)`,
        zIndex: 0
      };
    }

    const brightness = isActive ? 1 : Math.max(0.25, 1 - (absDiff * (0.75 / currentVisible)));
    const currentBlur = isActive ? 0 : actualBlur * (absDiff / currentVisible);

    return {
      x: diff * spread,
      z: -absDiff * actualDepth,
      rotateY: -Math.sign(diff) * (isMobile ? tilt * 0.7 : tilt),
      scale: 1 - (absDiff * 0.05),
      opacity: isActive ? 1 : Math.max(0, 1 - (absDiff * 0.15)),
      filter: `blur(${currentBlur}px) brightness(${brightness})`,
      zIndex: 100 - absDiff
    };
  };

  return (
    <div
      ref={containerRef}
      className="cert-carousel-container"
      style={{ perspective: `${perspective}px` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="cert-carousel-track">
        {items.map((item, index) => {
          const t = getTransform(index);
          const isActive = index === currentIndex;

          return (
            <motion.div
              key={item.id || index}
              className={`cert-card-wrapper ${isActive ? 'active' : ''}`}
              initial={false}
              animate={{
                x: t.x,
                z: t.z,
                rotateY: t.rotateY,
                scale: t.scale,
                opacity: t.opacity,
                filter: t.filter,
                zIndex: t.zIndex
              }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ pointerEvents: isActive ? 'auto' : 'none' }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={handleDragEnd}
              onClick={() => {
                if (!isActive) setCurrentIndex(index);
              }}
            >
              <div className="cert-custom-card">
                <div className="cert-logo-layer">
                  {getIssuerLogo(item.provider || item.issuer) && (
                    <img
                      src={getIssuerLogo(item.provider || item.issuer)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="cert-logo-watermark"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="cert-content-layer">
                  <div className="cert-header">
                    <span className="cert-issuer">{item.provider || item.issuer}</span>
                    <span className="cert-icon"><Award size={20} strokeWidth={2.5} /></span>
                  </div>
                  <h3 className="cert-title">{item.title}</h3>
                  <div className="cert-footer">
                    <div className="cert-divider"></div>
                    <span className="cert-date">Issued {item.issued || item.issuedDate || item.date}</span>
                    <a href={item.credential || item.credentialUrl || item.link} target="_blank" rel="noopener noreferrer" className="cert-btn">
                      View Credential ↗
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="cert-controls">
        <button className="cert-control-btn" onClick={handlePrev} aria-label="Previous">
          <ChevronLeft size={20} />
        </button>
        <button className="cert-control-btn" onClick={handleNext} aria-label="Next">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default CertificationCarousel;
