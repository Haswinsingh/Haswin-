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
      glowColor="24 96 64"
      backgroundColor="transparent"
      borderRadius={borderRadius}
      glowRadius={36}
      glowIntensity={isDark ? 0.78 : 0.5}
      coneSpread={28}
      animated={false}
      colors={['#FFE066', '#FF8A2B', '#FF2E7E']}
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
