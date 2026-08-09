import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy & Data Security Commitments of Cosmos Law Associates LLC.',
};

export default function PrivacyPage() {
  return (
    <div className="pt-28 pb-24 bg-white font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy-deep">Privacy Policy</h1>
        <p className="text-xs text-body-muted">Last Updated: February 2026</p>

        <div className="prose prose-navy max-w-none space-y-6 text-sm text-body-muted leading-relaxed font-light">
          <p>
            Cosmos Law Associates LLC (&quot;Cosmos Law&quot;, &quot;we&quot;, &quot;our&quot;) is committed to maintaining the highest level of confidentiality and data security for all clients, prospective clients, and web platform visitors.
          </p>

          <h3 className="font-serif text-xl font-semibold text-navy-deep">1. Attorney-Client Privilege & Information Collection</h3>
          <p>
            Submissions made through our advisory inquiry forms do not automatically constitute an attorney-client relationship. However, all submitted confidential information is protected with enterprise-grade encryption and restricted partner access.
          </p>

          <h3 className="font-serif text-xl font-semibold text-navy-deep">2. Data Security Protocols</h3>
          <p>
            We implement SOC 2 Type II data security standards across our cloud communication infrastructure. No client data is sold, monetized, or shared with third-party advertising syndicates.
          </p>
        </div>
      </div>
    </div>
  );
}
