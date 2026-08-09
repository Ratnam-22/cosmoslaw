'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useUIStore } from '@/store/useUIStore';
import { practiceAreasData } from '@/data/practiceAreas';
import { attorneysData } from '@/data/attorneys';
import { blogPostsData } from '@/data/blogPosts';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, closeSearch } = useUIStore();
  const [query, setQuery] = useState('');

  if (!isSearchOpen) return null;

  const filteredPractices = practiceAreasData.filter(
    (p) => p.title.toLowerCase().includes(query.toLowerCase()) || p.shortDescription.toLowerCase().includes(query.toLowerCase())
  );

  const filteredAttorneys = attorneysData.filter(
    (a) => a.name.toLowerCase().includes(query.toLowerCase()) || a.specialization.some((s) => s.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredBlog = blogPostsData.filter(
    (b) => b.title.toLowerCase().includes(query.toLowerCase()) || b.excerpt.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[350] flex items-start justify-center pt-16 sm:pt-24 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeSearch}
          className="fixed inset-0 bg-navy-dark/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
          className="relative w-full max-w-3xl bg-white rounded-2xl shadow-modal border border-black/10 z-10 overflow-hidden font-sans"
        >
          {/* Search Input Bar */}
          <div className="p-4 sm:p-6 border-b border-black/10 flex items-center space-x-3">
            <Search className="w-5 h-5 text-gold shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search practices, attorneys, case studies, or legal insights..."
              className="w-full text-base sm:text-lg text-navy-deep bg-transparent outline-none placeholder:text-body-muted/60"
            />
            <button
              onClick={closeSearch}
              className="p-2 text-body-muted hover:text-navy-deep rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Results */}
          <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
            {query.trim() === '' ? (
              <div className="text-center py-8 text-body-muted text-sm">
                Type to search across Cosmos Law Associates database...
              </div>
            ) : (
              <>
                {/* Practices */}
                {filteredPractices.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gold mb-3">
                      Practice Areas ({filteredPractices.length})
                    </h4>
                    <div className="space-y-2">
                      {filteredPractices.map((p) => (
                        <Link
                          key={p.id}
                          href={`/practice-areas#${p.slug}`}
                          onClick={closeSearch}
                          className="flex items-center justify-between p-3 rounded-xl hover:bg-navy-deep/5 transition-colors group"
                        >
                          <div>
                            <span className="font-serif font-medium text-navy-deep group-hover:text-gold transition-colors">
                              {p.title}
                            </span>
                            <p className="text-xs text-body-muted">{p.shortDescription}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Attorneys */}
                {filteredAttorneys.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gold mb-3">
                      Attorneys ({filteredAttorneys.length})
                    </h4>
                    <div className="space-y-2">
                      {filteredAttorneys.map((a) => (
                        <Link
                          key={a.id}
                          href={`/attorneys#${a.slug}`}
                          onClick={closeSearch}
                          className="flex items-center justify-between p-3 rounded-xl hover:bg-navy-deep/5 transition-colors group"
                        >
                          <div>
                            <span className="font-serif font-medium text-navy-deep group-hover:text-gold transition-colors">
                              {a.name}
                            </span>
                            <p className="text-xs text-body-muted">{a.title}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Insights */}
                {filteredBlog.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gold mb-3">
                      Legal Insights ({filteredBlog.length})
                    </h4>
                    <div className="space-y-2">
                      {filteredBlog.map((b) => (
                        <Link
                          key={b.id}
                          href={`/blog/${b.slug}`}
                          onClick={closeSearch}
                          className="flex items-center justify-between p-3 rounded-xl hover:bg-navy-deep/5 transition-colors group"
                        >
                          <div>
                            <span className="font-serif font-medium text-navy-deep group-hover:text-gold transition-colors">
                              {b.title}
                            </span>
                            <p className="text-xs text-body-muted">{b.category} • {b.readTime}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
