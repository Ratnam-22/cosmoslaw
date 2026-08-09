'use client';

import React from 'react';
import Image from 'next/image';
import { Shield, Target, Compass, Award } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { companyInfo } from '@/data/companyInfo';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-body-bg relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Our Firm Ethos & Legacy"
          title="Architects of Legal Authority & Strategic Integrity"
          description="Founded in 1998, Cosmos Law Associates has built an international reputation as the firm of choice when outcome uncertainty is unacceptable."
          align="center"
        />

        {/* Split Storytelling Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: High-End Architecture Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-hover border border-black/10 aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200"
                alt="Cosmos Law Luxury Corporate Headquarters"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white font-sans">
                <span className="text-xs uppercase tracking-widest font-semibold text-gold">
                  Global Advisory Command Center
                </span>
                <h3 className="font-serif text-xl font-medium mt-1">750 Fifth Avenue, New York</h3>
              </div>
            </div>

            {/* Floating Gold Card */}
            <div className="absolute -bottom-6 -right-6 hidden sm:flex items-center space-x-4 bg-navy-deep text-white p-5 rounded-2xl shadow-gold border border-gold/30 max-w-xs">
              <Award className="w-10 h-10 text-gold shrink-0" />
              <div>
                <span className="text-xs font-semibold text-gold uppercase tracking-wider">Ranked Tier 1</span>
                <p className="text-xs text-gray-300">Chambers Global & Legal 500 Leaders</p>
              </div>
            </div>
          </div>

          {/* Right Column: Values & Narrative */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <h3 className="font-serif text-2xl sm:text-3xl text-navy-deep font-semibold">
                Uncompromising Pursuit of Client Objectives
              </h3>
              <p className="text-body-muted text-base leading-relaxed font-light">
                We combine the intellectual rigor of top-tier strategy consultants with the ruthless advocacy of seasoned courtroom trial attorneys. Every strategy is crafted with custom precision.
              </p>
            </div>

            {/* Core Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="p-5 rounded-xl bg-white border border-black/5 shadow-subtle hover:border-gold/30 transition-all">
                <div className="w-10 h-10 rounded-lg bg-gold/10 text-gold flex items-center justify-center mb-3">
                  <Shield className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-lg font-medium text-navy-deep">Unyielding Integrity</h4>
                <p className="text-xs text-body-muted mt-1 font-light leading-relaxed">
                  Adhering to highest ethical standards while relentlessly protecting client privilege.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white border border-black/5 shadow-subtle hover:border-gold/30 transition-all">
                <div className="w-10 h-10 rounded-lg bg-gold/10 text-gold flex items-center justify-center mb-3">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-lg font-medium text-navy-deep">Strategic Precision</h4>
                <p className="text-xs text-body-muted mt-1 font-light leading-relaxed">
                  Decisive, data-informed legal maneuvers that neutralize systemic corporate exposure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
