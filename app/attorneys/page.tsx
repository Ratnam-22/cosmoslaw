import React from 'react';
import { Metadata } from 'next';
import { AttorneysSection } from '@/features/home/AttorneysSection';

export const metadata: Metadata = {
  title: 'Partners & Senior Counsel Directory',
  description: 'Meet our distinguished partners, trial attorneys, and practice chairs leading Cosmos Law Associates worldwide.',
};

export default function AttorneysPage() {
  return (
    <div className="pt-20">
      <div className="bg-navy-dark text-white py-20 text-center font-sans border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs uppercase tracking-widest text-gold font-semibold">Distinguished Counsel</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal mt-2">Partners & Practice Chairs</h1>
          <p className="mt-4 text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto">
            Experienced legal advocates with proven court records and deep sector expertise.
          </p>
        </div>
      </div>
      <AttorneysSection />
    </div>
  );
}
