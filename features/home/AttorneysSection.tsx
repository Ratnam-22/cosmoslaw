'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Mail, Linkedin, GraduationCap, Award } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { attorneysData, Attorney } from '@/data/attorneys';

export const AttorneysSection: React.FC = () => {
  const [selectedAttorney, setSelectedAttorney] = useState<Attorney | null>(null);

  return (
    <section id="attorneys" className="py-24 sm:py-32 bg-body-bg relative font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Distinguished Counsel"
          title="Partners & Chairs of Global Practice"
          description="Led by recognized trial lawyers, corporate strategists, and doctorate technology counsel."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {attorneysData.map((attorney) => (
            <Card
              key={attorney.id}
              variant="white"
              hoverEffect={true}
              padding="none"
              className="group flex flex-col justify-between border border-black/5 hover:border-gold/40 transition-all duration-300 overflow-hidden"
            >
              {/* Black & White Editorial Portrait with Color Hover */}
              <div className="relative h-80 w-full overflow-hidden bg-navy-dark">
                <Image
                  src={attorney.image}
                  alt={attorney.name}
                  fill
                  className="object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <Badge variant="gold" className="text-[10px]">
                    {attorney.role}
                  </Badge>
                  <h3 className="font-serif text-xl font-medium text-white mt-1 group-hover:text-gold transition-colors">
                    {attorney.name}
                  </h3>
                  <p className="text-xs text-gray-300 font-light">{attorney.title}</p>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-5 flex items-center justify-between border-t border-black/5 bg-white">
                <button
                  onClick={() => setSelectedAttorney(attorney)}
                  className="text-xs font-semibold text-navy-deep hover:text-gold uppercase tracking-wider cursor-pointer"
                >
                  View Full Bio
                </button>
                <div className="flex items-center space-x-2">
                  <a
                    href={`mailto:${attorney.email}`}
                    className="p-2 text-body-muted hover:text-gold rounded-full transition-colors"
                    aria-label={`Email ${attorney.name}`}
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a
                    href={attorney.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 text-body-muted hover:text-gold rounded-full transition-colors"
                    aria-label={`LinkedIn ${attorney.name}`}
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Attorney Full Biography Modal */}
      {selectedAttorney && (
        <Modal
          isOpen={!!selectedAttorney}
          onClose={() => setSelectedAttorney(null)}
          title={selectedAttorney.name}
          subtitle={selectedAttorney.title}
          maxWidth="xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 font-sans">
            <div className="sm:col-span-5 relative h-64 sm:h-auto rounded-xl overflow-hidden bg-navy-dark">
              <Image
                src={selectedAttorney.image}
                alt={selectedAttorney.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="sm:col-span-7 space-y-4">
              <p className="text-body-muted text-sm leading-relaxed">{selectedAttorney.bio}</p>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-navy-deep flex items-center gap-1.5 mb-2">
                  <GraduationCap className="w-4 h-4 text-gold" />
                  Education & Honors
                </h4>
                <ul className="space-y-1 text-xs text-body-muted">
                  {selectedAttorney.education.map((edu, i) => (
                    <li key={i}>• {edu}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-navy-deep flex items-center gap-1.5 mb-2">
                  <Award className="w-4 h-4 text-gold" />
                  Primary Specializations
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedAttorney.specialization.map((spec, i) => (
                    <Badge key={i} variant="navy" className="text-[10px]">
                      {spec}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/10 flex justify-end">
                <Button variant="gold" onClick={() => setSelectedAttorney(null)}>
                  Close Profile
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
