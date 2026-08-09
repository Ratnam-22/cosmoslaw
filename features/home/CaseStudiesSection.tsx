'use client';

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, Award, Landmark } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { caseStudiesData } from '@/data/caseStudies';

export const CaseStudiesSection: React.FC = () => {
  return (
    <section id="case-studies" className="py-24 sm:py-32 bg-white relative font-sans border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Proven Track Record"
          title="High-Stakes Transaction & Dispute Records"
          description="A selection of landmark arbitrations, mergers, and patent victories for enterprise clients."
          align="center"
        />

        <div className="space-y-12">
          {caseStudiesData.map((caseStudy, idx) => (
            <Card
              key={caseStudy.id}
              variant="white"
              hoverEffect={true}
              padding="none"
              className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-black/10 rounded-2xl overflow-hidden hover:border-gold/40 transition-all duration-300"
            >
              {/* Left Column Image */}
              <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full bg-navy-dark">
                <Image
                  src={caseStudy.image}
                  alt={caseStudy.title}
                  fill
                  className="object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-navy-dark/30 to-navy-dark/80 hidden lg:block" />
                <div className="absolute top-6 left-6">
                  <Badge variant="gold">{caseStudy.clientCategory}</Badge>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="font-serif text-3xl font-bold text-gold drop-shadow-md">
                    {caseStudy.outcomeMetric}
                  </span>
                  <p className="text-xs text-white uppercase tracking-widest font-semibold mt-1">
                    Confirmed Resolution ({caseStudy.year})
                  </p>
                </div>
              </div>

              {/* Right Column Narrative */}
              <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                    {caseStudy.practiceArea}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy-deep mt-1">
                    {caseStudy.title}
                  </h3>

                  <div className="mt-6 space-y-4 text-sm text-body-muted font-light leading-relaxed">
                    <div>
                      <strong className="text-navy-deep font-semibold">The Corporate Challenge: </strong>
                      {caseStudy.challenge}
                    </div>
                    <div>
                      <strong className="text-navy-deep font-semibold">Strategic Solution: </strong>
                      {caseStudy.solution}
                    </div>
                    <div>
                      <strong className="text-navy-deep font-semibold">Final Outcome: </strong>
                      {caseStudy.result}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                  <span className="text-xs font-medium text-body-muted">
                    Represented by Cosmos Law Advisory Syndicate
                  </span>
                  <button className="text-xs font-semibold text-navy-deep group-hover:text-gold flex items-center space-x-1 cursor-pointer">
                    <span>View Proceedings Summary</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
