import React from 'react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service and Attorney Advertising Disclaimers for Cosmos Law Associates LLC.',
};

export default function TermsPage() {
  return (
    <div className="pt-28 pb-24 bg-white font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-navy-deep">Terms of Service</h1>
        <p className="text-xs text-body-muted">Last Updated: February 2026</p>

        <div className="prose prose-navy max-w-none space-y-6 text-sm text-body-muted leading-relaxed font-light">
          <p>
            Welcome to the official digital platform of Cosmos Law Associates LLC. By accessing this platform, you agree to comply with the following terms.
          </p>

          <h3 className="font-serif text-xl font-semibold text-navy-deep">1. Attorney Advertising Disclaimer</h3>
          <p>
            Prior legal outcomes and trial verdicts referenced on this platform do not guarantee a similar result in future matters. Each case depends on its unique statutory context, facts, and legal jurisdiction.
          </p>

          <h3 className="font-serif text-xl font-semibold text-navy-deep">2. Intellectual Property Rights</h3>
          <p>
            All editorial publication contents, brand trademarks, logos, and custom code modules remain the exclusive intellectual property of Cosmos Law Associates LLC.
          </p>
        </div>
      </div>
    </div>
  );
}
