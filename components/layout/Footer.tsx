'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail, Phone, MapPin, Linkedin, Twitter, ShieldAlert } from 'lucide-react';
import { companyInfo } from '@/data/companyInfo';
import { practiceAreasData } from '@/data/practiceAreas';
import { Button } from '@/components/ui/Button';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-dark text-white pt-20 pb-12 border-t border-white/10 relative overflow-hidden font-sans">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Newsletter & Brand Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-gold text-navy-deep font-serif font-bold text-xl flex items-center justify-center">
                C
              </div>
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white">
                COSMOS LAW ASSOCIATES
              </span>
            </div>
            <p className="text-gray-400 text-sm sm:text-base max-w-lg leading-relaxed font-light">
              {companyInfo.description}
            </p>
          </div>

          {/* Newsletter Input Box */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-3 bg-white/5 p-6 sm:p-8 rounded-2xl border border-white/10">
            <h4 className="font-serif text-lg text-white font-medium">Subscribe to Global Legal Insights</h4>
            <p className="text-xs text-gray-400">Receive curated monthly intelligence on M&A, AI governance, and cross-border regulatory trends.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 pt-2">
              <input
                type="email"
                placeholder="Enter corporate email..."
                className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-400 outline-none focus:border-gold flex-grow"
              />
              <Button variant="gold" size="md" className="shrink-0">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-16 border-b border-white/10">
          {/* Quick Links */}
          <div className="space-y-4">
            <h5 className="text-xs font-semibold uppercase tracking-widest text-gold">Corporate Overview</h5>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-gold transition-colors">Home Platform</Link></li>
              <li><Link href="/about" className="hover:text-gold transition-colors">About Firm & Leadership</Link></li>
              <li><Link href="/attorneys" className="hover:text-gold transition-colors">Partners & Counsel Directory</Link></li>
              <li><Link href="/case-studies" className="hover:text-gold transition-colors">Transaction & Dispute Records</Link></li>
              <li><Link href="/blog" className="hover:text-gold transition-colors">Legal Thought Leadership</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Global Offices & Consultation</Link></li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div className="space-y-4">
            <h5 className="text-xs font-semibold uppercase tracking-widest text-gold">Practice Specializations</h5>
            <ul className="space-y-2.5 text-sm text-gray-300">
              {practiceAreasData.map((p) => (
                <li key={p.id}>
                  <Link href={`/practice-areas#${p.slug}`} className="hover:text-gold transition-colors">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Global Office Locations */}
          <div className="space-y-4">
            <h5 className="text-xs font-semibold uppercase tracking-widest text-gold">Global Offices</h5>
            <ul className="space-y-4 text-sm text-gray-300">
              {companyInfo.offices.map((office) => (
                <li key={office.city} className="space-y-0.5">
                  <span className="font-semibold text-white">{office.city} Office</span>
                  <p className="text-xs text-gray-400">{office.address}</p>
                  <p className="text-xs text-gold">{office.phone}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="space-y-4">
            <h5 className="text-xs font-semibold uppercase tracking-widest text-gold">Advisory Contact Desk</h5>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>{companyInfo.contact.phone}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span>{companyInfo.contact.email}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0" />
                <span className="text-xs">{companyInfo.contact.address}</span>
              </div>
            </div>

            <div className="pt-4 flex items-center space-x-3">
              <a
                href={companyInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-gold hover:text-navy-deep transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={companyInfo.socials.twitter}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-gold hover:text-navy-deep transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer & Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400 space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 max-w-xl text-gray-400">
            <ShieldAlert className="w-4 h-4 text-gold shrink-0" />
            <p>
              Attorney Advertising. Prior results do not guarantee a similar outcome. Content on this site is for informational purposes only.
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-1 text-gold hover:underline cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="text-center pt-8 text-[11px] text-gray-500 font-light">
          © {new Date().getFullYear()} Cosmos Law Associates LLC. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
