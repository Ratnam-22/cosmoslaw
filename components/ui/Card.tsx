'use client';

import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'white' | 'glass' | 'dark' | 'outline' | 'goldBorder';
  hoverEffect?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  variant = 'white',
  hoverEffect = true,
  padding = 'md',
  ...props
}) => {
  const baseStyles =
    'rounded-luxury transition-all duration-300 relative overflow-hidden font-sans';

  const variants = {
    white: 'bg-white text-navy-deep border border-black/5 shadow-card',
    glass:
      'bg-white/70 backdrop-blur-md text-navy-deep border border-white/40 shadow-glass',
    dark: 'bg-navy-dark text-white border border-white/10 shadow-luxury',
    outline: 'bg-transparent text-navy-deep border border-navy-deep/15',
    goldBorder:
      'bg-white text-navy-deep border border-gold/30 shadow-card hover:border-gold',
  };

  const hoverStyles = hoverEffect
    ? 'hover:-translate-y-1.5 hover:shadow-hover cursor-pointer'
    : '';

  const paddings = {
    none: 'p-0',
    sm: 'p-4 sm:p-5',
    md: 'p-6 sm:p-8',
    lg: 'p-8 sm:p-10',
  };

  return (
    <div
      className={twMerge(
        clsx(baseStyles, variants[variant], hoverStyles, paddings[padding], className)
      )}
      {...props}
    >
      {children}
    </div>
  );
};
