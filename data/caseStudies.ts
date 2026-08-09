export interface CaseStudy {
  id: string;
  slug: string;
  clientCategory: string;
  title: string;
  challenge: string;
  solution: string;
  result: string;
  outcomeMetric: string;
  year: number;
  practiceArea: string;
  image: string;
}

export const caseStudiesData: CaseStudy[] = [
  {
    id: 'sovereign-energy-arbitration',
    slug: 'sovereign-energy-arbitration',
    clientCategory: 'Sovereign Wealth Fund',
    title: '$3.4 Billion Cross-Border Treaty Arbitration Defense',
    challenge: 'A multinational energy syndicate initiated UNCITRAL arbitration proceedings claiming expropriation of offshore assets.',
    solution: 'Cosmos Law constructed an unprecedented bilateral treaty defense argument, establishing sovereign jurisdiction rights and environmental compliance mandates.',
    result: 'Complete dismissal of all monetary claims and full restitution of operational licenses.',
    outcomeMetric: '$3.4B Protected',
    year: 2024,
    practiceArea: 'International Arbitration',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'fintech-mega-merger',
    slug: 'fintech-mega-merger',
    clientCategory: 'Global Banking Consortium',
    title: '$8.2 Billion Multi-Jurisdiction Banking Merger',
    challenge: 'Navigating simultaneous antitrust reviews across the EU Commission, US DOJ, and UK CMA for a premier digital payment infrastructure transaction.',
    solution: 'Designed a proactive divestiture and data-silo governance framework satisfying international competition authorities within 8 months.',
    result: 'Unanimous regulatory clearance achieved without structural impairment of core technology IP.',
    outcomeMetric: '$8.2B Approved',
    year: 2024,
    practiceArea: 'Corporate Law & Mergers',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: 'quantum-patent-litigation',
    slug: 'quantum-patent-litigation',
    clientCategory: 'DeepTech Enterprise',
    title: 'Defending Core Semiconductor Architecture Patents',
    challenge: 'A legacy tech conglomerate filed aggressive patent infringement suits attempting an injunction on next-gen silicon production lines.',
    solution: 'Led inter partes review (IPR) before the USPTO while mounting an invalidity defense in Federal Circuit court.',
    result: 'Successfully invalidated competitor claims and secured cross-licensing royalty freedom for client.',
    outcomeMetric: '100% Injunction Dismissed',
    year: 2023,
    practiceArea: 'Intellectual Property & Patents',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200',
  },
];
