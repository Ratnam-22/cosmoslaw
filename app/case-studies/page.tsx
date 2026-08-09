import React from 'react';
import { Metadata } from 'next';
import { CaseStudiesSection } from '@/features/home/CaseStudiesSection';

export const metadata: Metadata = {
  title: 'Landmark Case Studies & Resolution Records',
  description: 'Examine key multi-billion dollar arbitrations, M&A approvals, and patent victories achieved by Cosmos Law.',
};

export default function CaseStudiesPage() {
  return (
    <div className="pt-20">
      <div className="bg-navy-dark text-white py-20 text-center font-sans border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs uppercase tracking-widest text-gold font-semibold">Proven Results</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal mt-2">Landmark Resolutions</h1>
          <p className="mt-4 text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto">
            Documented arbitration awards, antitrust clearances, and patent trial defense records.
          </p>
        </div>
      </div>
      <CaseStudiesSection />
    </div>
  );
}
