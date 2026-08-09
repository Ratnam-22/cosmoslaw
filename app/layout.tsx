import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { SearchModal } from '@/components/modals/SearchModal';
import { ConsultationModal } from '@/components/modals/ConsultationModal';
import { LegalServiceSchema } from '@/components/seo/SchemaOrg';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Cosmos Law Associates | Premier Global Legal Counsel & Advisory',
    template: '%s | Cosmos Law Associates',
  },
  description:
    'Cosmos Law Associates represents Fortune 500 enterprises, sovereign funds, and industry leaders in high-stakes corporate M&A, international arbitration, and cyber law strategy.',
  keywords: [
    'Cosmos Law Associates',
    'Corporate Law',
    'Mergers and Acquisitions',
    'International Arbitration',
    'Cyber Law',
    'Intellectual Property Patents',
    'High Stakes Commercial Litigation',
  ],
  authors: [{ name: 'Cosmos Law Associates' }],
  creator: 'Cosmos Law Associates',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://cosmoslaw.com',
    title: 'Cosmos Law Associates | Premier Global Legal Counsel',
    description:
      'Justice. Integrity. Excellence. High-stakes corporate legal counsel for multinational leaders and sovereigns.',
    siteName: 'Cosmos Law Associates',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
        width: 1200,
        height: 630,
        alt: 'Cosmos Law Associates Global Headquarters',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cosmos Law Associates | Premier Global Legal Counsel',
    description:
      'Justice. Integrity. Excellence. High-stakes legal counsel for Fortune 500 enterprise leaders.',
    images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <LegalServiceSchema />
      </head>
      <body className="antialiased bg-body-bg text-body-text flex flex-col min-h-screen">
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <SearchModal />
          <ConsultationModal />
        </SmoothScroll>
      </body>
    </html>
  );
}
