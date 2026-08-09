'use client';

import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { ArrowRight, ShieldCheck, Award, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useUIStore } from '@/store/useUIStore';
import { initHeroAnimations } from '@/animations/hero';

const GoldSphereCanvas = dynamic(() => import('@/components/canvas/GoldSphereCanvas'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-navy-dark/90" />,
});

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { openConsultation } = useUIStore();

  useEffect(() => {
    if (containerRef.current && titleRef.current && taglineRef.current && badgeRef.current && ctaRef.current) {
      initHeroAnimations(
        containerRef.current,
        [badgeRef.current, titleRef.current, taglineRef.current],
        ctaRef.current,
        scrollRef.current || undefined
      );
    }
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-navy-dark text-white flex items-center justify-center overflow-hidden pt-28 pb-16 font-sans"
    >
      {/* 1. Background Three.js Canvas */}
      <GoldSphereCanvas />

      {/* 2. Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/90 via-navy-dark/60 to-navy-dark z-[1] pointer-events-none" />

      {/* 3. Noise Texture Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] z-[2] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Hero Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        {/* Badge Cue */}
        <div ref={badgeRef} className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-semibold uppercase tracking-widest mb-6">
          <Award className="w-4 h-4 text-gold" />
          <span>Premier Global Legal Counsel</span>
        </div>

        {/* Powerful Editorial Heading */}
        <h1
          ref={titleRef}
          className="font-serif text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-normal tracking-tight leading-[1.08] max-w-5xl text-white drop-shadow-sm"
        >
          Protecting Your Rights.{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold font-serif italic">
            Building Your Future.
          </span>
        </h1>

        {/* Supporting Paragraph */}
        <p
          ref={taglineRef}
          className="mt-6 sm:mt-8 text-base sm:text-xl text-gray-300 font-light max-w-2xl leading-relaxed"
        >
          Cosmos Law Associates represents sovereign funds, Fortune 500 enterprises, and industry leaders in high-stakes corporate advisory, litigation, and regulatory strategy.
        </p>

        {/* Primary & Secondary CTAs */}
        <div ref={ctaRef} className="mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <Button
            variant="gold"
            size="xl"
            isMagnetic
            icon={<ArrowRight className="w-5 h-5" />}
            onClick={openConsultation}
          >
            Book Confidential Advisory
          </Button>

          <Button
            variant="outline"
            size="xl"
            isMagnetic
            className="border-white/20 text-white hover:border-gold hover:bg-white/5"
            onClick={() => {
              const el = document.getElementById('practice-areas');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore Practice Areas
          </Button>
        </div>


      </div>

      {/* Animated Scroll Down Indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 text-gray-400 text-xs tracking-widest uppercase z-10 opacity-80 animate-pulse"
      >
        <span>Scroll To Explore</span>
        <ChevronDown className="w-4 h-4 text-gold animate-bounce" />
      </div>
    </section>
  );
};
