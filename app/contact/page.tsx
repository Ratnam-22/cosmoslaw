import React from 'react';
import { Metadata } from 'next';
import { ContactSection } from '@/features/home/ContactSection';

export const metadata: Metadata = {
  title: 'Contact Our Global Legal Advisory Desk',
  description: 'Reach Cosmos Law Associates offices in New York, London, and Singapore for confidential consultation.',
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <div className="bg-navy-dark text-white py-20 text-center font-sans border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs uppercase tracking-widest text-gold font-semibold">Global Representation</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal mt-2">Connect With Counsel</h1>
          <p className="mt-4 text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto">
            Direct, confidential access to senior partners in New York, London, and Singapore.
          </p>
        </div>
      </div>
      <ContactSection />
    </div>
  );
}
