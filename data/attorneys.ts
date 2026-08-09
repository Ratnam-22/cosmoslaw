export interface Attorney {
  id: string;
  slug: string;
  name: string;
  title: string;
  role: 'Senior Managing Partner' | 'Senior Partner' | 'Partner' | 'Special Counsel';
  specialization: string[];
  bio: string;
  experienceYears: number;
  education: string[];
  casesHandled: number;
  email: string;
  linkedin: string;
  image: string; // High quality editorial grayscale portrait
}

export const attorneysData: Attorney[] = [
  {
    id: 'victoria-vane',
    slug: 'victoria-vane',
    name: 'Victoria Vane, Esq.',
    title: 'Senior Managing Partner & Co-Founder',
    role: 'Senior Managing Partner',
    specialization: ['Corporate Law & Mergers', 'International Arbitration', 'Board Advisory'],
    bio: 'Victoria Vane has led over $40B in cross-border acquisitions and treaty arbitrations over her 24-year legal career. Former lead counsel for multilateral finance consortiums and Fortune 100 boards.',
    experienceYears: 24,
    education: ['J.D., Harvard Law School (Magna Cum Laude)', 'B.A. Political Economy, Oxford University'],
    casesHandled: 420,
    email: 'v.vane@cosmoslaw.com',
    linkedin: 'https://linkedin.com',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'marcus-sterling',
    slug: 'marcus-sterling',
    name: 'Marcus Sterling, K.C.',
    title: 'Chair of Global Commercial Litigation',
    role: 'Senior Partner',
    specialization: ['High-Stakes Civil Litigation', 'Appellate Advocacy', 'Banking Disputes'],
    bio: 'Recognized as one of the world’s preeminent trial lawyers, Marcus Sterling has defended tech pioneers and sovereign funds before international tribunals and the Supreme Court.',
    experienceYears: 22,
    education: ['LL.M., Columbia Law School', 'LL.B., Cambridge University'],
    casesHandled: 510,
    email: 'm.sterling@cosmoslaw.com',
    linkedin: 'https://linkedin.com',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'dr-elena-rostova',
    slug: 'dr-elena-rostova',
    name: 'Dr. Elena Rostova',
    title: 'Head of Intellectual Property & Tech Advisory',
    role: 'Partner',
    specialization: ['Intellectual Property & Patents', 'Cyber Law & Data Privacy', 'AI Governance'],
    bio: 'Holding a Doctorate in Computer Science alongside her JD, Dr. Rostova specializes in protecting high-value quantum algorithms, neural network patents, and tech corporate secrets.',
    experienceYears: 16,
    education: ['Ph.D. Computer Science, MIT', 'J.D., Stanford Law School'],
    casesHandled: 340,
    email: 'e.rostova@cosmoslaw.com',
    linkedin: 'https://linkedin.com',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'julian-montgomery',
    slug: 'julian-montgomery',
    name: 'Julian Montgomery, Esq.',
    title: 'Chair of Real Estate & Infrastructure',
    role: 'Partner',
    specialization: ['Real Estate & Infrastructure', 'Project Finance', 'REIT Restructuring'],
    bio: 'Julian Montgomery has orchestrated monumental urban redevelopment projects across London, New York, and Dubai, advising sovereign wealth funds on sustainable asset portfolios.',
    experienceYears: 18,
    education: ['J.D., Yale Law School', 'B.S. Urban Architecture, Cornell University'],
    casesHandled: 290,
    email: 'j.montgomery@cosmoslaw.com',
    linkedin: 'https://linkedin.com',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800',
  },
];
