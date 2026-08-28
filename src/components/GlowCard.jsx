import React, { useState, useEffect } from 'react';
import BorderGlow from './BorderGlow';

const useTheme = () => {
  const [isDark, setIsDark] = useState(true);
  
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    setIsDark(document.documentElement.classList.contains('dark'));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);
  
  return isDark;
};

const GlowCard = ({ children, className = '', wrapperClassName = '', borderRadius = 16, ...props }) => {
  const isDark = useTheme();
  
  return (
    <BorderGlow
      edgeSensitivity={30}
      glowColor="40 80 80"
      backgroundColor="transparent"
      borderRadius={borderRadius}
      glowRadius={35}
      glowIntensity={isDark ? 0.8 : 0.55}
      coneSpread={25}
      animated={false}
      colors={['#c084fc', '#f472b6', '#38bdf8']}
      className={wrapperClassName}
      {...props}
    >
      <div 
        className={`${className} !border-transparent w-full h-full`}
        style={{ borderRadius: `${borderRadius}px` }}
      >
        {children}
      </div>
    </BorderGlow>
  );
};

export default GlowCard;
