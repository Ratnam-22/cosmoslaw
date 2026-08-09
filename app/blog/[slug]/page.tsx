import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Clock, User, Share2, ArrowLeft, Bookmark } from 'lucide-react';
import { blogPostsData } from '@/data/blogPosts';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export async function generateStaticParams() {
  return blogPostsData.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPostsData.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPostsData.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <article className="pt-28 pb-24 bg-white font-sans">
      {/* Header Banner */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link href="/blog" className="inline-flex items-center space-x-2 text-xs font-semibold text-gold uppercase tracking-widest hover:underline">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Insights</span>
        </Link>

        <Badge variant="gold">{post.category}</Badge>

        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-navy-deep leading-tight">
          {post.title}
        </h1>

        <p className="text-base sm:text-xl text-body-muted font-light leading-relaxed">
          {post.excerpt}
        </p>

        {/* Author & Meta Bar */}
        <div className="pt-4 border-t border-b border-black/10 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border border-gold/40">
              <Image src={post.author.avatar} alt={post.author.name} fill className="object-cover" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-semibold text-navy-deep">{post.author.name}</h4>
              <p className="text-xs text-body-muted">{post.author.title}</p>
            </div>
          </div>

          <div className="flex items-center space-x-6 text-xs text-body-muted">
            <span>{post.publishedAt}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gold" />
              {post.readTime}
            </span>
          </div>
        </div>
      </div>

      {/* Featured Banner Image */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 my-10">
        <div className="relative h-80 sm:h-[450px] w-full rounded-2xl overflow-hidden shadow-luxury border border-black/10">
          <Image src={post.featuredImage} alt={post.title} fill className="object-cover" priority />
        </div>
      </div>

      {/* Main Content & Sticky TOC Grid */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Sticky Table of Contents */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 h-fit hidden lg:block">
          <div className="p-6 rounded-2xl bg-body-bg border border-black/5 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gold flex items-center gap-2">
              <Bookmark className="w-4 h-4" />
              Table of Contents
            </h4>
            <ul className="space-y-2 text-xs text-body-muted">
              {post.tableOfContents.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="hover:text-gold transition-colors font-medium">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Article Body */}
        <div className="lg:col-span-8 space-y-6 text-navy-deep text-base leading-relaxed font-light">
          <div
            className="prose prose-navy max-w-none space-y-6"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Social Sharing & Tags */}
          <div className="pt-8 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-body-muted">Tags:</span>
              {post.tags.map((tag, i) => (
                <Badge key={i} variant="outline" className="text-[10px]">
                  {tag}
                </Badge>
              ))}
            </div>

            <Button variant="ghost" size="sm" icon={<Share2 className="w-4 h-4" />}>
              Share Article
            </Button>
          </div>
        </div>
      </div>

      {/* Related Insights */}
      {relatedPosts.length > 0 && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-12 border-t border-black/10">
          <h3 className="font-serif text-2xl font-semibold text-navy-deep mb-8">Related Legal Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedPosts.map((related) => (
              <Link
                key={related.id}
                href={`/blog/${related.slug}`}
                className="group p-6 rounded-2xl bg-body-bg border border-black/5 hover:border-gold/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <Badge variant="gold" className="text-[10px] mb-2">
                    {related.category}
                  </Badge>
                  <h4 className="font-serif text-lg font-semibold text-navy-deep group-hover:text-gold transition-colors">
                    {related.title}
                  </h4>
                  <p className="text-xs text-body-muted mt-2 line-clamp-2">{related.excerpt}</p>
                </div>
                <span className="text-xs font-semibold text-gold uppercase tracking-wider mt-4">Read Article →</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
