'use client';

import React from 'react';
import { ShieldCheck, UserCheck, MessageSquare, Trophy, ArrowUpRight } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';

export const WhyChooseUsSection: React.FC = () => {
  const reasons = [
    {
      icon: <UserCheck className="w-6 h-6 text-gold" />,
      title: 'Distinguished Partners & Counsel',
      description: 'Our partners hold former senior government appointments, appellate clerkships, and doctoral degrees in technology and economics.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-gold" />,
      title: 'Bespoke Advisory Frameworks',
      description: 'We do not rely on pre-packaged legal formulas. Every strategic mandate is custom-built around specific corporate risk profiles.',
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-gold" />,
      title: 'Transparent Executive Reporting',
      description: 'Clear, direct communications with board members and C-suites. No hidden billable hours or opaque procedural delays.',
    },
    {
      icon: <Trophy className="w-6 h-6 text-gold" />,
      title: 'Unrivaled Courtroom Track Record',
      description: 'With over $12.4 Billion recovered and protected for clients across international arbitrations and appellate courts worldwide.',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-white relative font-sans border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Why Cosmos Law"
          title="The Standard of Choice for High-Stakes Legal Strategy"
          description="Combining global reach with boutique partner attention to deliver formidable legal results."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, idx) => (
            <Card
              key={idx}
              variant="white"
              hoverEffect={true}
              padding="lg"
              className="group flex flex-col justify-between border border-black/5 hover:border-gold/40 transition-all duration-300"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-navy-deep/5 group-hover:bg-gold group-hover:text-navy-deep transition-colors duration-300 flex items-center justify-center mb-6">
                  {reason.icon}
                </div>
                <h3 className="font-serif text-xl font-medium text-navy-deep group-hover:text-gold transition-colors duration-200">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm text-body-muted leading-relaxed font-light">
                  {reason.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-black/5 flex items-center justify-between text-xs font-semibold text-navy-deep group-hover:text-gold transition-colors">
                <span>Discover Capability</span>
                <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
