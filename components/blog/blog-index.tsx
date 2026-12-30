'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import { GlowCard } from '@/components/motion/kendal/glow-card';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { Input } from '@/components/ui/input';
import type { PublicBlogPostSummary } from '@/types/blog';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function BlogIndex({ posts }: { posts: PublicBlogPostSummary[] }) {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category))).sort((a, b) =>
      a.localeCompare(b),
    );
    return ['All', ...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedCategory !== 'All' && post.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q)
      );
    });
  }, [posts, selectedCategory, query]);

  if (posts.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-[24px] border border-[#0E2A20]/12 bg-[#FFFFFF] p-12 text-center shadow-[var(--shadow-soft-sm)]">
        <p className="font-[family-name:var(--font-poppins)] text-lg font-medium text-[#0E2A20]">
          No articles yet. New insights are coming soon.
        </p>
      </div>
    );
  }

  const showFeatured =
    selectedCategory === 'All' && query.trim().length === 0 && filteredPosts.length > 0;
  const featuredPost = showFeatured ? filteredPosts[0] : null;
  const gridPosts = showFeatured ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div className="space-y-12">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center gap-1.5 rounded-[20px] border border-[#0E2A20]/12 bg-[#DCE5DA]/65 p-1.5"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-[14px] px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] ${
                  active ? 'text-[#F9F4EE]' : 'text-[#0E2A20] hover:text-[#224F3B]'
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId={prefersReduced ? undefined : 'blog-category-pill'}
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 34 }
                    }
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[14px] bg-[#0E2A20]"
                  />
                ) : null}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#224F3B]"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search articles"
            className="h-11 rounded-full bg-[#FFFFFF] pl-10 pr-10"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#224F3B] hover:bg-[#DCE5DA]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {featuredPost ? (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.52, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <GlowCard className="border border-[#0E2A20]/14 bg-[#0E2A20] shadow-[var(--shadow-soft-lg)] hover:border-[#EFB748]">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group block p-8 text-[#F9F4EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748] sm:p-11"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#EFB748]">
                <span>Featured</span>
                <span aria-hidden="true">·</span>
                <span>{featuredPost.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#DCE5DA]/80">{featuredPost.read_time}</span>
              </div>
              <h2 className="mt-4 max-w-3xl font-[family-name:var(--font-poppins)] text-[length:var(--text-h2)] font-semibold leading-[1.15] text-[#F9F4EE]">
                {featuredPost.title}
              </h2>
              <p className="mt-4 max-w-2xl text-[length:var(--text-body-lg)] leading-relaxed text-[#DCE5DA]/85">
                {featuredPost.summary}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F9F4EE]/12 pt-5 text-sm">
                <span className="text-[#DCE5DA]/78">
                  {featuredPost.author} · {formatDate(featuredPost.created_at)}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#EFB748]">
                  <span>Read article</span>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform duration-200 ${
                      prefersReduced ? '' : 'group-hover:translate-x-0.5'
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </GlowCard>
        </motion.div>
      ) : null}

      {filteredPosts.length === 0 ? (
        <div className="rounded-[20px] border border-[#0E2A20]/12 bg-[#FFFFFF] p-10 text-center text-sm text-[#224F3B]">
          No articles match your search.
        </div>
      ) : null}

      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gridPosts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : {
                      duration: 0.45,
                      delay: Math.min(idx * 0.07, 0.28),
                      ease: 'easeOut',
                    }
              }
              className="h-full"
            >
              <GlowCard className="h-full border border-[#0E2A20]/12 bg-[#FFFFFF] shadow-[var(--shadow-soft-sm)] hover:border-[#EFB748]">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col justify-between p-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EFB748]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#224F3B]">
                      <span>{post.category}</span>
                      <span>{post.read_time}</span>
                    </div>
                    <h2 className="mt-4 font-[family-name:var(--font-poppins)] text-[length:var(--text-h4)] font-semibold leading-snug text-[#0E2A20]">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#224F3B]">{post.summary}</p>
                  </div>
                  <div className="mt-7 flex items-center justify-between border-t border-[#0E2A20]/10 pt-4 text-xs text-[#224F3B]/80">
                    <span>
                      {post.author} · {formatDate(post.created_at)}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 text-[#0E2A20] transition-transform duration-200 ${
                        prefersReduced ? '' : 'group-hover:translate-x-0.5'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      ) : null}
    </div>
  );
}