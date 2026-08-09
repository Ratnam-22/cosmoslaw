'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, User } from 'lucide-react';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { blogPostsData } from '@/data/blogPosts';

export const BlogPreviewSection: React.FC = () => {
  return (
    <section id="blog" className="py-24 sm:py-32 bg-body-bg relative font-sans border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          subtitle="Thought Leadership"
          title="Latest Intelligence & Legal Analysis"
          description="Perspectives on emerging regulatory frameworks, SEC mandates, and strategic corporate risk."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPostsData.map((post) => (
            <Card
              key={post.id}
              variant="white"
              hoverEffect={true}
              padding="none"
              className="group flex flex-col justify-between border border-black/5 hover:border-gold/40 transition-all duration-300 overflow-hidden"
            >
              {/* Featured Image with Zoom Effect */}
              <div className="relative h-56 w-full overflow-hidden bg-navy-dark">
                <Image
                  src={post.featuredImage}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 opacity-90"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="gold">{post.category}</Badge>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center space-x-3 text-xs text-body-muted mb-2">
                    <span>{post.publishedAt}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-gold" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-navy-deep group-hover:text-gold transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-body-muted font-light line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-navy-deep font-medium">
                    <User className="w-3.5 h-3.5 text-gold" />
                    <span>{post.author.name}</span>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-semibold text-gold uppercase tracking-wider flex items-center space-x-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Read Insight</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
