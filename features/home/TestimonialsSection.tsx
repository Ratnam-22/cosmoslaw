'use client';

import React from 'react';
import Image from 'next/image';
import { Quote, Star } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { testimonialsData } from '@/data/testimonials';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-navy-dark text-white relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Client Endorsements"
          title="Reflections of Trust & Executive Endorsements"
          description="Voices from Fortune 500 CEOs, General Counsel, and Sovereign Investment Directors."
          align="center"
          theme="dark"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((t) => (
            <Card
              key={t.id}
              variant="dark"
              hoverEffect={true}
              padding="lg"
              className="group flex flex-col justify-between border border-white/10 hover:border-gold/40 transition-all duration-300 relative"
            >
              <Quote className="w-10 h-10 text-gold/20 group-hover:text-gold/40 transition-colors absolute top-6 right-6" />

              <div className="space-y-4">
                <div className="flex items-center space-x-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="font-serif text-base sm:text-lg italic text-gray-200 leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex items-center space-x-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold/40 shrink-0">
                  <Image src={t.avatar} alt={t.clientName} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-white group-hover:text-gold transition-colors">
                    {t.clientName}
                  </h4>
                  <p className="text-xs text-gray-400 font-light">{t.clientRole}, {t.company}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
