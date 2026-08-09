'use client';

import React, { forwardRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="w-full flex flex-col space-y-1.5 font-sans">
        {label && (
          <label htmlFor={inputId} className="text-xs font-semibold tracking-wide uppercase text-navy-deep/80">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && <div className="absolute left-3.5 text-body-muted">{leftIcon}</div>}
          <input
            ref={ref}
            id={inputId}
            className={twMerge(
              clsx(
                'w-full bg-white/80 backdrop-blur-sm border border-navy-deep/15 rounded-xl px-4 py-3 text-sm text-navy-deep placeholder:text-body-muted/60 transition-all duration-200 outline-none',
                'focus:border-gold focus:ring-2 focus:ring-gold/20 focus:bg-white',
                'disabled:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60',
                error && 'border-red-500 focus:border-red-500 focus:ring-red-200',
                leftIcon && 'pl-11',
                rightIcon && 'pr-11',
                className
              )
            )}
            {...props}
          />
          {rightIcon && <div className="absolute right-3.5 text-body-muted">{rightIcon}</div>}
        </div>
        {error ? (
          <p className="text-xs text-red-500 font-medium">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-body-muted">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
