import React from 'react';
import { Metadata } from 'next';
import { AboutSection } from '@/features/home/AboutSection';
import { WhyChooseUsSection } from '@/features/home/WhyChooseUsSection';
import { ProcessSection } from '@/features/home/ProcessSection';

export const metadata: Metadata = {
  title: 'About Our Firm & Leadership Ethos',
  description: 'Learn about the history, vision, and core leadership team behind Cosmos Law Associates.',
};

export default function AboutPage() {
  return (
    <div className="pt-20">
      <div className="bg-navy-dark text-white py-20 text-center font-sans border-b border-white/10 relative">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs uppercase tracking-widest text-gold font-semibold">Established 1998</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal mt-2">About Cosmos Law Associates</h1>
          <p className="mt-4 text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto">
            Architecting legal clarity, strategic protection, and commercial triumph for global leaders.
          </p>
        </div>
      </div>
      <AboutSection />
      <WhyChooseUsSection />
      <ProcessSection />
    </div>
  );
}
