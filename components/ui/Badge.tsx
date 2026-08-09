'use client';

import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'gold' | 'navy' | 'outline' | 'glass';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'gold', className, ...props }) => {
  const variants = {
    gold: 'bg-gold/15 text-gold border border-gold/30',
    navy: 'bg-navy-deep text-white',
    outline: 'border border-navy-deep/20 text-navy-deep',
    glass: 'bg-white/60 backdrop-blur-sm border border-white/40 text-navy-deep shadow-sm',
  };

  return (
    <span
      className={twMerge(
        clsx(
          'inline-flex items-center px-3 py-1 text-xs font-semibold tracking-wider uppercase rounded-full font-sans transition-colors duration-200',
          variants[variant],
          className
        )
      )}
      {...props}
    >
      {children}
    </span>
  );
};
