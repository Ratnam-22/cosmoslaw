'use client';

import React, { useEffect, useRef } from 'react';
import { animateCounter } from '@/animations/counters';

export interface StatisticProps {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  description?: string;
}

export const Statistic: React.FC<StatisticProps> = ({
  value,
  prefix = '',
  suffix = '',
  label,
  description,
}) => {
  const countRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (countRef.current) {
      animateCounter(countRef.current, value, prefix, suffix);
    }
  }, [value, prefix, suffix]);

  return (
    <div className="flex flex-col items-center text-center font-sans p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-gold/30 transition-all duration-300">
      <h3
        ref={countRef}
        className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-gold tracking-tight"
      >
        {prefix}0{suffix}
      </h3>
      <span className="mt-2 text-sm sm:text-base font-semibold uppercase tracking-wider text-white">
        {label}
      </span>
      {description && <p className="mt-1 text-xs text-gray-400 font-light">{description}</p>}
    </div>
  );
};
