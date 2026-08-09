'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useUIStore } from '@/store/useUIStore';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const { cursorVariant, cursorText } = useUIStore();

  useEffect(() => {
    // Disable custom cursor on mobile touch screens
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsPointer(false);
      return;
    }
    setIsPointer(true);

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!isPointer || cursorVariant === 'hidden') return null;

  const isHover = cursorVariant === 'hover' || cursorVariant === 'magnetic';

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] hidden lg:block"
      animate={{
        x: mousePosition.x - (isHover ? 24 : 8),
        y: mousePosition.y - (isHover ? 24 : 8),
        scale: isHover ? 1.5 : 1,
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 350, mass: 0.1 }}
    >
      <div
        className={`rounded-full flex items-center justify-center transition-all duration-200 ${
          isHover
            ? 'w-12 h-12 bg-gold/20 backdrop-blur-sm border border-gold/60 text-navy-deep font-sans text-[10px] font-bold uppercase'
            : 'w-4 h-4 bg-gold shadow-gold'
        }`}
      >
        {cursorText && isHover && <span>{cursorText}</span>}
      </div>
    </motion.div>
  );
};
