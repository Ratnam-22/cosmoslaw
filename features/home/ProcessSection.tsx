'use client';

import React from 'react';
import { MessageSquare, Search, Compass, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      icon: <MessageSquare className="w-6 h-6 text-gold" />,
      title: 'Confidential Consultation',
      description: 'Initial risk assessment, conflict checks, and clear alignment on strategic client objectives.',
    },
    {
      num: '02',
      icon: <Search className="w-6 h-6 text-gold" />,
      title: 'Multidisciplinary Research',
      description: 'In-depth forensic audit, precedent analysis, and statutory vector mapping across target jurisdictions.',
    },
    {
      num: '03',
      icon: <Compass className="w-6 h-6 text-gold" />,
      title: 'Strategic Blueprinting',
      description: 'Formulating multi-option transaction structures or litigation action blueprints.',
    },
    {
      num: '04',
      icon: <ShieldCheck className="w-6 h-6 text-gold" />,
      title: 'Formidable Representation',
      description: 'Execution of negotiations, regulatory filings, or arbitral tribunal advocacy.',
    },
    {
      num: '05',
      icon: <CheckCircle2 className="w-6 h-6 text-gold" />,
      title: 'Decisive Resolution',
      description: 'Securing binding closing approvals, awards, or settlements with long-term enforcement governance.',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-body-bg relative font-sans border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Our Protocol"
          title="The Cosmos Advisory Lifecycle"
          description="A systematic, five-stage methodology engineered to guarantee legal compliance and strategic advantage."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className="bg-white p-6 rounded-2xl border border-black/5 shadow-subtle hover:border-gold/40 hover:-translate-y-1 transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-3xl font-bold text-gold/40 group-hover:text-gold transition-colors">
                    {step.num}
                  </span>
                  <div className="p-2.5 rounded-xl bg-gold/10 text-gold group-hover:bg-gold group-hover:text-navy-deep transition-colors">
                    {step.icon}
                  </div>
                </div>
                <h3 className="font-serif text-lg font-semibold text-navy-deep group-hover:text-gold transition-colors">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs text-body-muted leading-relaxed font-light">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
