export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  company: string;
  quote: string;
  rating: number;
  avatar: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: '1',
    clientName: 'Lord Alistair Sterling',
    clientRole: 'Group Chief Executive',
    company: 'Apex Sovereign Holdings',
    quote: 'Cosmos Law Associates represents the absolute apex of strategic counsel. Their precision during our $5.2B restructuring was flawless, delivering clarity where other firms saw insurmountable risk.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
  },
  {
    id: '2',
    clientName: 'Dr. Chantal Laurent',
    clientRole: 'General Counsel',
    company: 'BioPharma Global Inc.',
    quote: 'Dr. Rostova and the IP practice defended our patent portfolio against aggressive litigation with surgical mastery. They operate with an intellectual rigor akin to top-tier advisory institutions.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=300',
  },
  {
    id: '3',
    clientName: 'Hiroshi Tanaka',
    clientRole: 'Managing Director',
    company: 'Pacific Rim Capital',
    quote: 'In cross-border arbitrations across Singapore and London, Cosmos Law is unmatched. They provide calm, authoritative command in high-stakes courtrooms.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
  },
];
