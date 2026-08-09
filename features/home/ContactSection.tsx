'use client';

import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { companyInfo } from '@/data/companyInfo';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-white relative font-sans border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Direct Legal Inquiry"
          title="Initiate Confidential Consultation"
          description="Reach our global advisory team in New York, London, or Singapore for high-stakes corporate inquiries."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-body-bg p-8 sm:p-10 rounded-3xl border border-black/5 shadow-subtle">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-16 h-16 text-gold mx-auto" />
                <h3 className="font-serif text-2xl font-semibold text-navy-deep">Message Delivered</h3>
                <p className="text-sm text-body-muted max-w-md mx-auto">
                  Our Senior Advisory Counsel has received your communication. A dedicated partner will contact you shortly.
                </p>
                <Button variant="outline" onClick={() => setSubmitted(false)}>
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <Input label="Full Name" placeholder="e.g. Victoria Sterling" required />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input label="Work Email" type="email" placeholder="name@company.com" required />
                  <Input label="Phone Number" type="tel" placeholder="+1 (555) 019-2834" required />
                </div>
                <Select
                  label="Target Practice Area"
                  options={[
                    { label: 'Corporate Law & Mergers', value: 'corporate-law' },
                    { label: 'High-Stakes Civil Litigation', value: 'civil-litigation' },
                    { label: 'Intellectual Property & Patents', value: 'intellectual-property' },
                    { label: 'Cyber Law & Data Privacy', value: 'cyber-law' },
                    { label: 'Real Estate & Infrastructure', value: 'real-estate' },
                    { label: 'International Arbitration', value: 'arbitration' },
                  ]}
                  required
                />
                <Textarea label="Executive Summary of Matter" placeholder="Provide confidential context..." rows={4} required />
                <Button type="submit" variant="gold" size="lg" className="w-full justify-center" isLoading={loading}>
                  Submit Confidential Inquiry
                </Button>
              </form>
            )}
          </div>

          {/* Right Column: Office Details & Map */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-semibold text-navy-deep">Global Headquarters & Desks</h3>
              <div className="space-y-4 text-sm text-navy-deep">
                <div className="flex items-start space-x-3 p-4 rounded-xl bg-body-bg border border-black/5">
                  <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-navy-deep">New York Flagship</h4>
                    <p className="text-xs text-body-muted">{companyInfo.contact.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-4 rounded-xl bg-body-bg border border-black/5">
                  <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-navy-deep">Direct Desk & Urgent Line</h4>
                    <p className="text-xs text-body-muted">{companyInfo.contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 p-4 rounded-xl bg-body-bg border border-black/5">
                  <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-navy-deep">Advisory Hours</h4>
                    <p className="text-xs text-body-muted">{companyInfo.contact.workingHours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map Frame */}
            <div className="w-full h-56 rounded-2xl overflow-hidden border border-black/10 shadow-subtle relative bg-gray-100">
              <iframe
                title="Cosmos Law New York Office Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2173167137887!2d-73.9760773845937!3d40.76214537932646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258f97bf1ab53%3A0x7d6a546059d0426b!2s750%205th%20Ave%2C%20New%20York%2C%20NY%2010019!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
