import React, { useRef, useEffect, useState } from 'react';
import './LogoLoop.css';

const LogoLoop = ({
  logos = [],
  speed = 70,
  direction = "left",
  logoHeight = 32,
  gap = 40,
  hoverSpeed = 0,
  scaleOnHover = true,
  fadeOut = true,
  ariaLabel = "Logo loop"
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const trackRef = useRef(null);
  
  useEffect(() => {
    let animationFrameId;
    let currentX = 0;
    let lastTimestamp = 0;

    const animate = (timestamp) => {
      if (!lastTimestamp) lastTimestamp = timestamp;
      const deltaTime = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      const currentSpeed = isHovered ? hoverSpeed : speed;
      const moveAmount = (currentSpeed * deltaTime) / 1000;
      
      const track = trackRef.current;
      if (!track) return;
      
      // Calculate seamless loop width (track.scrollWidth is 2x logos, so scrollWidth/2)
      const halfWidth = track.scrollWidth / 2;

      if (direction === "left") {
        currentX -= moveAmount;
        if (Math.abs(currentX) >= halfWidth) {
          currentX += halfWidth; // Keep floating precision offset
        }
      } else {
        currentX += moveAmount;
        if (currentX >= 0) {
          currentX -= halfWidth; // Keep floating precision offset
        }
      }
      
      track.style.transform = `translate3d(${currentX}px, 0, 0)`;
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [speed, direction, isHovered, hoverSpeed]);

  return (
    <div 
      className={`logo-loop-container ${fadeOut ? 'fade-edges' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={ariaLabel}
      role="region"
    >
      <div 
        className="logo-loop-track"
        ref={trackRef}
        style={{ gap: `${gap}px` }}
      >
        {[0, 1].map((setIndex) => (
          <React.Fragment key={`set-${setIndex}`}>
            {logos.map((logo, index) => (
              <div 
                key={`logo-${setIndex}-${index}`} 
                className={`logo-loop-item ${scaleOnHover ? 'scale-on-hover' : ''}`}
                style={{ height: `${logoHeight}px` }}
                aria-label={logo.ariaLabel || logo.title}
              >
                <div style={{ fontSize: `${logoHeight}px` }} className="text-slate-700 dark:text-slate-300">
                   {logo.node}
                </div>
                <span className="text-slate-800 dark:text-slate-200" style={{ fontSize: `${Math.max(14, logoHeight * 0.55)}px` }}>
                  {logo.title}
                </span>
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default LogoLoop;
