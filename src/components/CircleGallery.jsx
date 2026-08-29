import React, { useState, useEffect, useRef } from 'react';
import { motion, useAnimation, useMotionValue, useTransform } from 'framer-motion';

const CircleGallery = ({
  images = [],
  radiusPercent = 38,
  itemWidth = 280,
  itemHeight = 360,
  itemScale = 0.85,
  borderRadius = 16,
  enableDrag = true,
  throwResistance = 0.35,
  animationDuration = 0.9,
  showNumbers = false,
  autoSpin = 0,
  className = '',
  itemClassName = '',
  onItemClick,
}) => {
  const totalItems = images.length;
  const [radius, setRadius] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const updateRadius = () => {
      if (containerRef.current) {
        const viewportWidth = window.innerWidth;
        // Calculate appropriate radius based on viewport and requested percentage
        let calcRadius = (viewportWidth * radiusPercent) / 100;
        // Constrain to reasonable min/max to preserve 3D geometry
        calcRadius = Math.max(calcRadius, itemWidth * 1.1);
        calcRadius = Math.min(calcRadius, 600);
        setRadius(calcRadius);
      }
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, [radiusPercent, itemWidth]);

  const rotation = useMotionValue(0);
  const controls = useAnimation();
  const wheelLockRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      // Prevent default page scrolling when cursor is over the gallery
      e.preventDefault();

      if (Math.abs(e.deltaY) < 15) return;

      // If gallery is currently animating, ignore extra wheel input but STILL prevent default
      if (wheelLockRef.current) return;

      wheelLockRef.current = true;

      const anglePerItem = 360 / totalItems;
      const currentRot = rotation.get();
      const snappedRot = Math.round(currentRot / anglePerItem) * anglePerItem;

      // Scroll down -> next item -> decrease rotation
      // Scroll up -> previous item -> increase rotation
      const direction = e.deltaY > 0 ? -1 : 1;
      const targetRotation = snappedRot + (direction * anglePerItem);

      controls.start({
        rotateY: targetRotation,
        transition: {
          type: 'spring',
          stiffness: 45,
          damping: 18,
          mass: 1,
        },
      }).then(() => {
        let normalized = targetRotation % 360;
        if (normalized < 0) normalized += 360;
        const activeIdx = Math.round((360 - normalized) / anglePerItem) % totalItems;
        if (onItemClick) onItemClick(activeIdx);
      });

      setTimeout(() => {
        wheelLockRef.current = false;
      }, 700); // 700ms wheel lock to prevent rapid multiple rotations
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [totalItems, onItemClick]);

  useEffect(() => {
    if (onItemClick) onItemClick(0);
  }, []);

  const snapToClosest = (currentRot) => {
    const anglePerItem = 360 / totalItems;
    const snapped = Math.round(currentRot / anglePerItem) * anglePerItem;

    controls.start({
      rotateY: snapped,
      transition: {
        type: 'spring',
        stiffness: 45,
        damping: 18,
        mass: 1,
      },
    }).then(() => {
      let normalized = snapped % 360;
      if (normalized < 0) normalized += 360;
      const activeIdx = Math.round((360 - normalized) / anglePerItem) % totalItems;
      if (onItemClick) onItemClick(activeIdx);
    });
  };

  const handleDragEnd = (event, info) => {
    if (!enableDrag) return;
    const velocity = info.velocity.x;
    // Map velocity to momentum based on throwResistance
    const momentum = velocity * (1 - throwResistance) * 0.2;
    const targetRotation = rotation.get() + momentum;
    snapToClosest(targetRotation);
  };

  const handleDrag = (event, info) => {
    if (!enableDrag) return;
    controls.stop();
    const current = rotation.get();
    // Translate horizontal pixel drag to rotation degrees
    rotation.set(current + info.delta.x * 0.4);
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center w-full h-full ${className}`}
      style={{ perspective: '1200px', touchAction: 'pan-y' }}
    >
      <motion.div
        className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing"
        style={{
          transformStyle: 'preserve-3d',
          rotateY: rotation
        }}
        drag={enableDrag ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        animate={controls}
      >
        {images.map((item, index) => {
          const itemAngle = (360 / totalItems) * index;

          // Calculate shortest angular distance from front (0 degrees)
          const distance = useTransform(rotation, (val) => {
            const relativeAngle = (val + itemAngle) % 360;
            const normalized = relativeAngle < 0 ? relativeAngle + 360 : relativeAngle;
            return Math.min(normalized, 360 - normalized);
          });

          // Dynamically map opacity and blur for depth field effect
          const opacity = useTransform(distance, [0, 70, 180], [1, 0.4, 0.05]);
          const blurValue = useTransform(distance, [0, 50, 180], [0, 2, 8]);
          const filter = useTransform(blurValue, (b) => {
            if (typeof window !== 'undefined' && window.innerWidth < 768) return 'none';
            return `blur(${b}px)`;
          });

          return (
            <motion.div
              key={index}
              className={`absolute flex items-center justify-center overflow-visible ${itemClassName}`}
              style={{
                width: itemWidth,
                height: itemHeight,
                borderRadius: borderRadius,
                transform: `rotateY(${itemAngle}deg) translateZ(${radius}px) scale(${itemScale})`,
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'visible',
                opacity,
                filter,
                pointerEvents: 'auto'
              }}
              onClick={() => {
                const anglePerItem = 360 / totalItems;
                const targetRotation = -itemAngle;

                const currentRot = rotation.get();
                const remainder = currentRot % 360;
                let delta = targetRotation - remainder;

                if (delta > 180) delta -= 360;
                if (delta < -180) delta += 360;

                const finalRotation = currentRot + delta;

                controls.start({
                  rotateY: finalRotation,
                  transition: { type: 'spring', stiffness: 50, damping: 15 }
                }).then(() => {
                  if (onItemClick) onItemClick(index);
                });
              }}
            >
              {typeof item === 'string' ? (
                <img src={item} alt="" className="w-full h-full object-cover pointer-events-none" />
              ) : (
                <div className="w-full h-full pointer-events-none flex items-center justify-center">
                  {item}
                </div>
              )}
              {showNumbers && (
                <div className="absolute top-4 left-4 bg-black/60 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold backdrop-blur-md pointer-events-none">
                  {index + 1}
                </div>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default CircleGallery;
