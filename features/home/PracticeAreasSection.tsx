'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { practiceAreasData, PracticeArea } from '@/data/practiceAreas';
import { useUIStore } from '@/store/useUIStore';

export const PracticeAreasSection: React.FC = () => {
  const [selectedPractice, setSelectedPractice] = useState<PracticeArea | null>(null);
  const { openConsultation } = useUIStore();

  return (
    <section id="practice-areas" className="py-24 sm:py-32 bg-navy-dark text-white relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Core Disciplines"
          title="Global Practice Areas & Strategic Advisory"
          description="Multidisciplinary capabilities designed to handle complex legal challenges across continents."
          align="center"
          theme="dark"
        />

        {/* Practice Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {practiceAreasData.map((practice) => (
            <Card
              key={practice.id}
              variant="dark"
              hoverEffect={true}
              padding="none"
              className="group flex flex-col justify-between border border-white/10 hover:border-gold/50 transition-all duration-300 overflow-hidden"
            >
              {/* Card Image Banner */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={practice.image}
                  alt={practice.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-transparent" />
                <div className="absolute top-4 right-4">
                  <Badge variant="gold">Practice Discipline</Badge>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-white group-hover:text-gold transition-colors duration-200">
                    {practice.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-300 font-light leading-relaxed">
                    {practice.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedPractice(practice)}
                    className="text-xs font-semibold text-gold uppercase tracking-wider hover:underline flex items-center space-x-1 cursor-pointer"
                  >
                    <span>View Key Services</span>
                  </button>
                  <Link
                    href={`/practice-areas#${practice.slug}`}
                    className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-gold group-hover:text-navy-deep flex items-center justify-center text-white transition-all duration-300"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Practice Details Modal */}
      {selectedPractice && (
        <Modal
          isOpen={!!selectedPractice}
          onClose={() => setSelectedPractice(null)}
          title={selectedPractice.title}
          subtitle="Detailed Practice Capabilities & Scope"
          maxWidth="lg"
        >
          <div className="space-y-6 font-sans">
            <p className="text-body-muted text-base leading-relaxed">{selectedPractice.fullDescription}</p>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-navy-deep mb-3">
                Key Strategic Capabilities
              </h4>
              <div className="space-y-2.5">
                {selectedPractice.keyServices.map((service, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5">
                    <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-navy-deep">{service}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-black/10 flex justify-end space-x-3">
              <Button variant="ghost" onClick={() => setSelectedPractice(null)}>
                Close
              </Button>
              <Button
                variant="gold"
                onClick={() => {
                  setSelectedPractice(null);
                  openConsultation();
                }}
              >
                Schedule Consultation
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
