import React from 'react';
import { Metadata } from 'next';
import { BlogPreviewSection } from '@/features/home/BlogPreviewSection';

export const metadata: Metadata = {
  title: 'Legal Thought Leadership & Global Regulatory Insights',
  description: 'Analysis of evolving SEC mandates, AI governance, M&A trends, and cross-border arbitrations.',
};

export default function BlogPage() {
  return (
    <div className="pt-20">
      <div className="bg-navy-dark text-white py-20 text-center font-sans border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4">
          <span className="text-xs uppercase tracking-widest text-gold font-semibold">Legal Intelligence</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal mt-2">Insights & Thought Leadership</h1>
          <p className="mt-4 text-base sm:text-lg text-gray-300 font-light max-w-2xl mx-auto">
            Strategic commentary on global regulatory developments, board liability, and high-stakes litigation.
          </p>
        </div>
      </div>
      <BlogPreviewSection />
    </div>
  );
}
