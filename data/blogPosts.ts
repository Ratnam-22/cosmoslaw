export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Corporate Strategy' | 'Cyber Law' | 'Litigation' | 'AI Governance' | 'Global Markets';
  author: {
    name: string;
    title: string;
    avatar: string;
  };
  publishedAt: string;
  readTime: string;
  featuredImage: string;
  tags: string[];
  tableOfContents: { id: string; title: string }[];
}

export const blogPostsData: BlogPost[] = [
  {
    id: 'ai-governance-sec-regulations-2026',
    slug: 'ai-governance-sec-regulations-2026',
    title: 'Navigating SEC AI Disclosure Mandates & Enterprise Risk in 2026',
    excerpt: 'An architectural analysis of evolving regulatory frameworks governing autonomous algorithms, board liability, and material cyber disclosures for publicly traded entities.',
    content: `
      <h2>The Shift Toward Algorithmic Accountability</h2>
      <p>As corporate reliance on frontier generative models and autonomous decision engines scales exponentially, international regulatory bodies including the SEC, EU AI Office, and UK FCA have pivoted from voluntary ethical guidelines to stringent compliance enforcement.</p>
      
      <h2>Key Board Liability Domains</h2>
      <p>Board of directors and C-suite officers face heightened fiduciary exposure regarding synthetic data risks, algorithmic bias, and undisclosed material vulnerabilities in critical software pipelines.</p>

      <h2>Strategic Risk Mitigation Protocol</h2>
      <p>Establishing an AI Governance Committee integrated with legal and technical audit logs ensures real-time compliance with federal disclosure standards while preserving proprietary model weights.</p>
    `,
    category: 'AI Governance',
    author: {
      name: 'Dr. Elena Rostova',
      title: 'Head of Intellectual Property & Tech Advisory',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300',
    },
    publishedAt: 'February 4, 2026',
    readTime: '6 min read',
    featuredImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200',
    tags: ['AI Governance', 'SEC Mandates', 'Data Protection', 'Board Advisory'],
    tableOfContents: [
      { id: 'algorithmic-accountability', title: 'The Shift Toward Algorithmic Accountability' },
      { id: 'board-liability', title: 'Key Board Liability Domains' },
      { id: 'risk-mitigation', title: 'Strategic Risk Mitigation Protocol' },
    ],
  },
  {
    id: 'cross-border-ma-antitrust-trends',
    slug: 'cross-border-ma-antitrust-trends',
    title: 'Navigating Multi-Jurisdictional Antitrust Scrutiny in Mega-Mergers',
    excerpt: 'Key strategies for global corporations negotiating regulatory approvals across the US FTC, European Commission, and Asian competition authorities.',
    content: `
      <h2>The New Landscape of Global Merger Control</h2>
      <p>Simultaneous filings across multiple jurisdictions now present unprecedented timing and structural challenges for cross-border transaction syndicates.</p>

      <h2>Proactive Divestiture Design</h2>
      <p>Modern regulatory strategy requires pre-packaged remedies and data governance isolation frameworks prior to formal notification phase.</p>
    `,
    category: 'Corporate Strategy',
    author: {
      name: 'Victoria Vane, Esq.',
      title: 'Senior Managing Partner',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    },
    publishedAt: 'January 28, 2026',
    readTime: '8 min read',
    featuredImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
    tags: ['M&A', 'Antitrust', 'Corporate Governance'],
    tableOfContents: [
      { id: 'global-merger-control', title: 'The New Landscape of Global Merger Control' },
      { id: 'divestiture-design', title: 'Proactive Divestiture Design' },
    ],
  },
  {
    id: 'bilateral-investment-treaty-arbitration',
    slug: 'bilateral-investment-treaty-arbitration',
    title: 'Protecting Sovereign Foreign Direct Investment via UNCITRAL Arbitrations',
    excerpt: 'Analyzing recent arbitral awards on state sovereignty defense, environmental mandates, and investor-state dispute settlement (ISDS).',
    content: `
      <h2>Evolving BIT Treaty Protections</h2>
      <p>Modern bilateral investment treaties are recalibrating the balance between investor rights and sovereign regulatory authority in critical infrastructure sectors.</p>
    `,
    category: 'Litigation',
    author: {
      name: 'Marcus Sterling, K.C.',
      title: 'Chair of Global Commercial Litigation',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300',
    },
    publishedAt: 'January 14, 2026',
    readTime: '7 min read',
    featuredImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
    tags: ['Arbitration', 'Sovereign Rights', 'International Law'],
    tableOfContents: [
      { id: 'bit-protections', title: 'Evolving BIT Treaty Protections' },
    ],
  },
];
