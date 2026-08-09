'use client';

import React, { forwardRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, placeholder = 'Select an option', className, id, ...props }, ref) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="w-full flex flex-col space-y-1.5 font-sans">
        {label && (
          <label htmlFor={selectId} className="text-xs font-semibold tracking-wide uppercase text-navy-deep/80">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          <select
            ref={ref}
            id={selectId}
            className={twMerge(
              clsx(
                'w-full bg-white/80 backdrop-blur-sm border border-navy-deep/15 rounded-xl px-4 py-3 pr-10 text-sm text-navy-deep appearance-none transition-all duration-200 outline-none cursor-pointer',
                'focus:border-gold focus:ring-2 focus:ring-gold/20 focus:bg-white',
                'disabled:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60',
                error && 'border-red-500 focus:border-red-500 focus:ring-red-200',
                className
              )
            )}
            {...props}
          >
            <option value="" disabled hidden>
              {placeholder}
            </option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <div className="absolute right-3.5 pointer-events-none text-body-muted">
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
        {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';
