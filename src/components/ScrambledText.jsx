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

  useEffect(() => {
    if (!textRef.current) return;
    
    const ctx = gsap.context(() => {
      gsap.to(textRef.current, {
        duration: duration,
        scrambleText: {
          text: children,
          chars: scrambleChars,
          speed: speed,
          revealDelay: 0.1
        },
        ease: "power2.out"
      });
    }, textRef);
    
    return () => ctx.revert();
  }, [children, duration, speed, scrambleChars]);

  return (
    <span ref={textRef} className={`scrambled-text-wrapper ${className}`}>
      {/* We keep children initially so it has a width/height, but ScrambleTextPlugin will immediately overwrite it */}
      {children}
    </span>
  );
};

export default ScrambledText;
