import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Check } from 'lucide-react';
import './AchievementCard.css';

const AchievementCard = ({ data }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = data.images || [];
  const hasImages = images.length > 0;
  
  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [images.length]);

  const isHackathon = data.title.includes("Skill Forge");
  const highlights = data.highlights || (isHackathon ? [
    "Second Prize",
    "6-Hour Hackathon",
    "Skill Development Club",
    "Sri Sairam Engineering College"
  ] : []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="achievement-premium-card"
    >
      <div className="achievement-grid">
        
        {/* Left Side: Image / Slideshow */}
        <div className="achievement-image-col">
          {hasImages ? (
            <div className="achievement-image-wrapper">
              <AnimatePresence initial={false}>
                <motion.img
                  key={currentImageIndex}
                  src={images[currentImageIndex]}
                  alt={`${data.title} - Image ${currentImageIndex + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="achievement-slide"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              </AnimatePresence>
              
              {images.length > 1 && (
                <div className="achievement-controls">
                  {images.map((_, idx) => (
                    <span 
                      key={idx} 
                      className={`achievement-dot ${idx === currentImageIndex ? 'active' : ''}`} 
                      onClick={() => setCurrentImageIndex(idx)}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="achievement-image-wrapper achievement-placeholder">
              <span className="text-slate-500 font-medium">No Image Available</span>
            </div>
          )}
        </div>

        {/* Right Side: Content */}
        <div className="achievement-content-col">
          <div className="achievement-top-meta">
            <span className="achievement-category">{data.category}</span>
          </div>

          <h3 className="achievement-title">{data.title}</h3>

          {data.subtitle && (
            <p className="achievement-subtitle">{data.subtitle}</p>
          )}

          <p className="achievement-description">{data.description}</p>

          <div className="achievement-pills">
            {data.year && <span className="achievement-pill">[{data.year}]</span>}
            {isHackathon && (
              <>
                <span className="achievement-pill">[Second Prize]</span>
                <span className="achievement-pill">[Hackathon]</span>
                <span className="achievement-pill">[Skill Forge]</span>
              </>
            )}
          </div>

          {highlights.length > 0 && (
            <div className="achievement-highlights">
              {highlights.map((highlight, idx) => (
                <div key={idx} className="achievement-highlight-item">
                  <Check size={16} className="text-primary-500 flex-shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          )}

          <div className="achievement-actions">
            {data.link ? (
              <a href={data.link} target="_blank" rel="noopener noreferrer" className="achievement-btn">
                View Certificate <ExternalLink size={16} className="ml-1" />
              </a>
            ) : (
              <button className="achievement-btn disabled" disabled>
                Certificate Available
              </button>
            )}
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default AchievementCard;
