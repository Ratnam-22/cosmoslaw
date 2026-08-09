'use client';

import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center' | 'right';
  theme?: 'dark' | 'light';
  className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  subtitle,
  title,
  description,
  align = 'center',
  theme = 'light',
  className,
}) => {
  const alignments = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  };

  const isDark = theme === 'dark';

  return (
    <div className={twMerge(clsx('flex flex-col max-w-3xl font-sans mb-12 sm:mb-16', alignments[align], className))}>
      {subtitle && (
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold mb-3">
          <span className="w-6 h-[1.5px] bg-gold" />
          {subtitle}
          <span className="w-6 h-[1.5px] bg-gold" />
        </span>
      )}
      <h2
        className={clsx(
          'font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight leading-tight',
          isDark ? 'text-white' : 'text-navy-deep'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={clsx(
            'mt-4 text-base sm:text-lg leading-relaxed font-sans font-light',
            isDark ? 'text-gray-300' : 'text-body-muted'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};
