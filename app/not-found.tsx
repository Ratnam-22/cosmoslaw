import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy-dark text-white flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="w-16 h-16 rounded-full bg-gold/10 text-gold flex items-center justify-center mb-6 border border-gold/30">
        <ShieldAlert className="w-8 h-8" />
      </div>

      <span className="text-xs uppercase tracking-widest font-semibold text-gold">404 Exception</span>

      <h1 className="font-serif text-4xl sm:text-6xl font-normal mt-2 text-white">
        Page or Record Not Found
      </h1>

      <p className="mt-4 text-base text-gray-300 font-light max-w-md">
        The requested legal resource, article, or practice URL is unavailable or restricted.
      </p>

      <div className="mt-8 flex items-center space-x-4">
        <Link href="/">
          <Button variant="gold" size="lg" icon={<ArrowLeft className="w-4 h-4" />} iconPosition="left">
            Return to Home Platform
          </Button>
        </Link>
      </div>
    </div>
  );
}
