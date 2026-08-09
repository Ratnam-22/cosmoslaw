import React from 'react';
import { Metadata } from 'next';
import { PracticeAreasSection } from '@/features/home/PracticeAreasSection';
import { FAQSection } from '@/features/home/FAQSection';

export const metadata: Metadata = {
  title: 'Global Practice Disciplines & Capabilities',
  description: 'Explore Cosmos Law Associates legal practices in Corporate M&A, Civil Litigation, Cyber Law, IP Patents, and International Arbitration.',
};

export default function PracticeAreasPage() {
  return (
    <div className="pt-20">
      <div className="bg-navy-dark text-white py-20 text-center font-sans border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs uppercase tracking-widest text-gold font-semibold">Specialized Legal Practice</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal mt-2">Practice Disciplines</h1>
          <p className="mt-4 text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto">
            Comprehensive legal strategy across high-stakes corporate transactions, cross-border disputes, and emerging technologies.
          </p>
        </div>
      </div>
      <PracticeAreasSection />
      <FAQSection />
    </div>
  );
}
