import React, { useRef, useState } from 'react';
import './BorderGlow.css';

const BorderGlow = ({
  children,
  className = '',
  edgeSensitivity = 30,
  glowColor = "40 80 80",
  backgroundColor = "transparent",
  borderRadius = 20,
  glowRadius = 35,
  glowIntensity = 0.8,
  coneSpread = 25,
  animated = false,
  colors = ['#c084fc', '#f472b6', '#38bdf8'],
  ...props
}) => {
  const containerRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handlePointerMove = (e) => {
    if (!containerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = containerRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setOpacity(1);
  };

  const handlePointerLeave = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`border-glow-wrapper ${className}`}
      style={{ borderRadius: `${borderRadius}px` }}
      {...props}
    >
      {/* Subtle background glow */}
      <div
        className="border-glow-effect transition-opacity duration-300"
        style={{
          opacity,
          borderRadius: `${borderRadius}px`,
          background: `radial-gradient(${glowRadius * 10}px circle at ${position.x}px ${position.y}px, rgba(192, 132, 252, ${glowIntensity * 0.15}), transparent ${coneSpread}%)`,
        }}
      />
      {/* The border glow */}
      <div
        className="border-glow-border transition-opacity duration-300"
        style={{
          opacity,
          borderRadius: `${borderRadius}px`,
          background: `radial-gradient(${glowRadius * 8}px circle at ${position.x}px ${position.y}px, ${colors[0]} 0%, ${colors[1]} 50%, ${colors[2]} 100%, transparent 100%)`,
        }}
      />
      <div
        className="border-glow-content"
        style={{
          borderRadius: `${borderRadius}px`,
          backgroundColor: backgroundColor,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default BorderGlow;
