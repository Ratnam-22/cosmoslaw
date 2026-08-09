'use client';

import React from 'react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Accordion } from '@/components/ui/Accordion';
import { faqsData } from '@/data/faqs';

export const FAQSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-white relative font-sans border-t border-black/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Frequently Asked Questions"
          title="Clarifications & Engagement Terms"
          description="Direct answers regarding fee structures, global jurisdictional reach, and urgent inquiry protocols."
          align="center"
        />

        <Accordion items={faqsData} allowMultiple={false} className="mt-8" />
      </div>
    </section>
  );
};
