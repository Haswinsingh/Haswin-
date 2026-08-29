import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';

import './ScrambledText.css';

gsap.registerPlugin(SplitText, ScrambleTextPlugin);

const ScrambledText = ({ 
  children, 
  className = "", 
  radius = 100, 
  duration = 1.2, 
  speed = 0.5, 
  scrambleChars = ".:" 
}) => {
  const textRef = useRef(null);
  const animRef = useRef(null);
  const ctxRef = useRef(null);

  useEffect(() => {
    if (!textRef.current) return;
    
    ctxRef.current = gsap.context(() => {
      // Create animation but pause it initially
      animRef.current = gsap.to(textRef.current, {
        duration: duration,
        scrambleText: {
          text: children,
          chars: scrambleChars,
          speed: speed,
          revealDelay: 0.1
        },
        ease: "power2.out",
        paused: true
      });
    }, textRef);
    
    return () => ctxRef.current.revert();
  }, [children, duration, speed, scrambleChars]);

  const handleInteract = () => {
    if (animRef.current) {
      animRef.current.restart();
    }
  };

  return (
    <span 
      ref={textRef} 
      className={`scrambled-text-wrapper ${className}`}
      onMouseEnter={handleInteract}
      onTouchStart={handleInteract}
    >
      {children}
    </span>
  );
};

export default ScrambledText;
