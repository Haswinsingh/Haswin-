import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrambledText from './ScrambledText';

const roles = [
  "CSE Student in SEC",
  "INSPIRATHON 3.0 - 2026 - Participant",
  "Code Club Magic Member (Mastermind)",
  "Secretary — IEEE Broadcast Technology Society",
  "Kaggle Community Member",
  "Fullstack Developer",
  "UI/UX Developer",
  "ML Developer"
];

const RoleRotator = () => {
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-8 w-full overflow-hidden mt-1 hero-role-rotator">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={currentRole}
          initial={{ y: '80%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-80%', opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-start"
        >
          <div className="font-label text-xs sm:text-[13px] text-[#D3FBFF]/90 tracking-[0.04em] truncate max-w-full">
            <ScrambledText
              className="hero-role-scramble"
              radius={80}
              duration={1.0}
              speed={0.5}
              scrambleChars=".:"
            >
              {roles[currentRole]}
            </ScrambledText>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default RoleRotator;
