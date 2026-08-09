'use client';

import React from 'react';
import { companyInfo } from '@/data/companyInfo';

export const LegalServiceSchema: React.FC = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: companyInfo.name,
    description: companyInfo.description,
    url: 'https://cosmoslaw.com',
    telephone: companyInfo.contact.phone,
    email: companyInfo.contact.email,
    priceRange: '$$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '750 Fifth Avenue, 34th Floor',
      addressLocality: 'New York',
      addressRegion: 'NY',
      postalCode: '10019',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '40.762145',
      longitude: '-73.976077',
    },
    openingHours: 'Mo-Fr 08:00-19:00',
    sameAs: [
      companyInfo.socials.linkedin,
      companyInfo.socials.twitter,
      companyInfo.socials.facebook,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};
