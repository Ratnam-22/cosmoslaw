export interface PracticeArea {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  keyServices: string[];
  featuredCase?: string;
  image: string;
}

export const practiceAreasData: PracticeArea[] = [
  {
    id: 'corporate-law',
    slug: 'corporate-law',
    title: 'Corporate Law & Mergers',
    shortDescription: 'Strategic counsel for cross-border M&A, private equity, restructuring, and corporate governance.',
    fullDescription: 'Our Corporate & M&A practice delivers sophisticated advisory for multi-billion dollar transactions, spin-offs, regulatory approvals, and corporate governance for sovereign wealth funds and multinational entities.',
    iconName: 'Building2',
    keyServices: ['Cross-Border Mergers & Acquisitions', 'Private Equity & Venture Capital', 'Corporate Governance & Board Advisory', 'Joint Ventures & Strategic Alliances'],
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'civil-litigation',
    slug: 'civil-litigation',
    title: 'High-Stakes Civil Litigation',
    shortDescription: 'Formidable trial advocate defense and commercial dispute representation across international forums.',
    fullDescription: 'We represent global leaders in complex commercial litigation, shareholder disputes, class actions, and financial sector arbitrations with unmatched courtroom precision.',
    iconName: 'Scale',
    keyServices: ['Commercial Class Actions', 'Shareholder & Breach of Fiduciary Disputes', 'Appellate Litigation', 'Financial Sector Restructuring'],
    image: 'https://images.unsplash.com/photo-1436450412740-6b988f486c6b?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'intellectual-property',
    slug: 'intellectual-property',
    title: 'Intellectual Property & Patents',
    shortDescription: 'Safeguarding disruptive technologies, patents, trade secrets, and global brand portfolios.',
    fullDescription: 'Protecting market-defining innovations in AI, biotech, semiconductors, and proprietary algorithms with comprehensive patent prosecution, enforcement, and licensing defense.',
    iconName: 'ShieldCheck',
    keyServices: ['Patent Prosecution & Enforcement', 'Trade Secret Protection', 'Tech Licensing & IP Transfer', 'Trademark Portfolio Defense'],
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'cyber-law',
    slug: 'cyber-law',
    title: 'Cyber Law & Data Privacy',
    shortDescription: 'Navigating international data compliance, GDPR/CCPA regulations, and incident response strategy.',
    fullDescription: 'Guiding global tech firms and enterprise entities through critical data breaches, SEC cybersecurity disclosure mandates, cross-border data transfer protocols, and regulatory investigations.',
    iconName: 'Lock',
    keyServices: ['Global Data Compliance (GDPR/CCPA)', 'Cyber Incident Response', 'SEC Cybersecurity Mandates', 'AI Governance & Privacy Risk'],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'real-estate',
    slug: 'real-estate',
    title: 'Real Estate & Infrastructure',
    shortDescription: 'Structuring commercial real estate acquisitions, sovereign land development, and financing.',
    fullDescription: 'Advising sovereign funds, institutional developers, and REITs on major urban development projects, zoning disputes, project financing, and sustainable infrastructure assets.',
    iconName: 'Landmark',
    keyServices: ['Commercial Real Estate Financing', 'Zoning & Urban Planning', 'Infrastructure PPP Projects', 'REIT Portfolio Strategy'],
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'arbitration',
    slug: 'arbitration',
    title: 'International Arbitration',
    shortDescription: 'Resolving complex cross-border disputes across ICC, LCIA, SIAC, and ICSID tribunals.',
    fullDescription: 'Renowned for representing sovereign nations and multinational syndicates in bilateral treaty arbitrations, energy contract disputes, and international enforcement proceedings.',
    iconName: 'Briefcase',
    keyServices: ['Bilateral Investment Treaty Arbitrations', 'Energy & Infrastructure Disputes', 'LCIA / ICC / SIAC Representation', 'Foreign Award Enforcement'],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
  },
];
