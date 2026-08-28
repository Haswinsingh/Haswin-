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
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-16 md:h-12 w-full overflow-hidden mt-3 hero-role-rotator">
      <AnimatePresence initial={false}>
        <motion.div
          key={currentRole}
          initial={{ y: "100%", opacity: 0, filter: "blur(4px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-start justify-center lg:justify-start"
        >
          <div className="text-lg md:text-xl text-slate-500 dark:text-slate-500 font-medium leading-tight text-center lg:text-left w-full">
            <ScrambledText
              className="hero-role-scramble"
              radius={100}
              duration={1.2}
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
