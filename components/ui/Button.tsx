'use client';

import React, { forwardRef, useEffect, useRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Loader2 } from 'lucide-react';
import { applyMagneticEffect } from '@/animations/magnetic';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'gold' | 'outline' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
  isMagnetic?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      isMagnetic = true,
      disabled,
      icon,
      iconPosition = 'right',
      ...props
    },
    ref
  ) => {
    const internalRef = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
      if (isMagnetic && internalRef.current && !disabled && !isLoading) {
        const cleanup = applyMagneticEffect(internalRef.current, 0.25);
        return () => cleanup();
      }
    }, [isMagnetic, disabled, isLoading]);

    const setRefs = (node: HTMLButtonElement) => {
      internalRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
      }
    };

    const baseStyles =
      'inline-flex items-center justify-center font-sans font-medium transition-all duration-300 select-none relative overflow-hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed cursor-pointer';

    const variants = {
      primary:
        'bg-navy-deep text-white hover:bg-gold hover:text-navy-deep shadow-md hover:shadow-gold active:scale-95',
      secondary:
        'bg-navy-light text-white hover:bg-navy-deep active:scale-95 shadow-sm',
      gold: 'bg-gold text-navy-deep font-semibold hover:bg-gold-light shadow-gold active:scale-95',
      outline:
        'border border-navy-deep/20 text-navy-deep hover:border-gold hover:bg-gold/10 active:scale-95',
      ghost:
        'text-navy-deep hover:bg-navy-deep/5 active:bg-navy-deep/10',
      link: 'text-gold hover:underline p-0 h-auto font-normal underline-offset-4',
    };

    const sizes = {
      sm: 'text-xs px-3.5 py-1.5 gap-1.5 h-8',
      md: 'text-sm px-5 py-2.5 gap-2 h-11',
      lg: 'text-base px-7 py-3.5 gap-2.5 h-13',
      xl: 'text-lg px-9 py-4 gap-3 h-15',
    };

    return (
      <button
        ref={setRefs}
        disabled={disabled || isLoading}
        className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
        {...props}
      >
        {isLoading && <Loader2 className="w-4 h-4 animate-spin text-current mr-2" />}
        {!isLoading && icon && iconPosition === 'left' && <span className="inline-flex">{icon}</span>}
        <span className="relative z-10">{children}</span>
        {!isLoading && icon && iconPosition === 'right' && <span className="inline-flex">{icon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
