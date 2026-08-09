'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, Menu, X, ChevronDown, PhoneCall, Globe } from 'lucide-react';
import { clsx } from 'clsx';
import { useUIStore } from '@/store/useUIStore';
import { Button } from '@/components/ui/Button';
import { practiceAreasData } from '@/data/practiceAreas';
import { companyInfo } from '@/data/companyInfo';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const pathname = usePathname();

  const {
    openSearch,
    openConsultation,
    isMobileMenuOpen,
    setMobileMenuOpen,
  } = useUIStore();

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setIsScrolled(currentScroll > 30);
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Practice Areas', href: '/practice-areas', hasMegaMenu: true },
    { label: 'Attorneys', href: '/attorneys' },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Insights', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      {/* Top Reading/Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-navy-deep/10 z-[101] pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-gold via-gold-light to-gold transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-[100] transition-all duration-500 font-sans',
          isScrolled
            ? 'bg-white/85 backdrop-blur-xl border-b border-black/5 py-3 shadow-glass'
            : 'bg-transparent py-5 sm:py-6'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <Link href="/" className="group flex items-center space-x-3 focus:outline-none">
              <div className="w-10 h-10 rounded-lg bg-navy-deep flex items-center justify-center border border-gold/40 shadow-gold group-hover:scale-105 transition-transform duration-300">
                <span className="font-serif text-xl font-bold text-gold">C</span>
              </div>
              <div className="flex flex-col">
                <span
                  className={clsx(
                    'font-serif text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-300',
                    isScrolled ? 'text-navy-deep group-hover:text-gold' : 'text-white group-hover:text-gold'
                  )}
                >
                  COSMOS LAW
                </span>
                <span
                  className={clsx(
                    'text-[9px] uppercase tracking-[0.25em] font-semibold -mt-1 transition-colors duration-300',
                    isScrolled ? 'text-body-muted' : 'text-gray-300'
                  )}
                >
                  ASSOCIATES
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-7">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;

                if (link.hasMegaMenu) {
                  return (
                    <div
                      key={link.href}
                      className="relative"
                      onMouseEnter={() => setIsMegaMenuOpen(true)}
                      onMouseLeave={() => setIsMegaMenuOpen(false)}
                    >
                      <button
                        className={clsx(
                          'flex items-center space-x-1 text-sm font-medium transition-colors py-2 cursor-pointer',
                          isActive || isMegaMenuOpen
                            ? 'text-gold'
                            : isScrolled
                            ? 'text-navy-deep hover:text-gold'
                            : 'text-white/90 hover:text-gold'
                        )}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={clsx(
                            'w-3.5 h-3.5 transition-transform duration-200',
                            isMegaMenuOpen && 'rotate-180 text-gold'
                          )}
                        />
                      </button>

                      {/* Mega Menu Dropdown */}
                      <AnimatePresence>
                        {isMegaMenuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] }}
                            className="absolute top-full left-1/2 -translate-x-1/2 w-[720px] bg-white rounded-2xl shadow-modal border border-black/10 p-6 grid grid-cols-2 gap-4 mt-2"
                          >
                            {practiceAreasData.map((practice) => (
                              <Link
                                key={practice.id}
                                href={`/practice-areas#${practice.slug}`}
                                className="group p-3 rounded-xl hover:bg-navy-deep/5 transition-all duration-200 flex items-start space-x-3"
                              >
                                <div className="p-2 rounded-lg bg-gold/10 text-gold group-hover:bg-gold group-hover:text-navy-deep transition-colors">
                                  <Globe className="w-4 h-4" />
                                </div>
                                <div>
                                  <h4 className="text-sm font-semibold text-navy-deep group-hover:text-gold transition-colors">
                                    {practice.title}
                                  </h4>
                                  <p className="text-xs text-body-muted line-clamp-1 mt-0.5">
                                    {practice.shortDescription}
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={clsx(
                      'relative text-sm font-medium transition-colors py-2',
                      isActive
                        ? 'text-gold'
                        : isScrolled
                        ? 'text-navy-deep hover:text-gold'
                        : 'text-white/90 hover:text-gold'
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={openSearch}
                className={clsx(
                  'p-2.5 rounded-full transition-colors cursor-pointer',
                  isScrolled
                    ? 'text-navy-deep hover:text-gold hover:bg-black/5'
                    : 'text-white hover:text-gold hover:bg-white/10'
                )}
                aria-label="Search website"
              >
                <Search className="w-4 h-4" />
              </button>

              <Button
                variant="gold"
                size="sm"
                isMagnetic
                icon={<Calendar className="w-4 h-4" />}
                onClick={openConsultation}
              >
                Book Consultation
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center space-x-3 lg:hidden">
              <button
                onClick={openSearch}
                className={clsx(
                  'p-2 rounded-full cursor-pointer transition-colors',
                  isScrolled ? 'text-navy-deep' : 'text-white'
                )}
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                className={clsx(
                  'p-2 rounded-lg cursor-pointer transition-colors',
                  isScrolled ? 'text-navy-deep hover:text-gold' : 'text-white hover:text-gold'
                )}
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-0 z-[150] bg-navy-dark text-white flex flex-col justify-between p-6 sm:p-8 lg:hidden font-sans"
          >
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-lg bg-gold text-navy-deep font-serif font-bold text-lg flex items-center justify-center">
                  C
                </div>
                <span className="font-serif text-xl font-bold tracking-tight text-white">COSMOS LAW</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-gray-300 hover:text-white rounded-full"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col space-y-5 my-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl font-medium text-white/90 hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="pt-6 border-t border-white/10 flex flex-col space-y-4">
              <div className="flex items-center space-x-3 text-sm text-gray-300">
                <PhoneCall className="w-4 h-4 text-gold" />
                <span>{companyInfo.contact.phone}</span>
              </div>
              <Button
                variant="gold"
                size="lg"
                className="w-full justify-center"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openConsultation();
                }}
              >
                Book Consultation
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
