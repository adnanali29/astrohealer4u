'use client';

import React, { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { BLOG_POSTS, BLOG_CATEGORIES, BlogPost } from '@/lib/blogData';

export default function BlogTab() {
  const { switchTab, showToast, playTone } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  // Filtered Posts
  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter(post => {
      const matchCat = selectedCategory === 'all' || post.category === selectedCategory;
      const matchSearch =
        searchQuery === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredPost = BLOG_POSTS[0];

  const handleOpenArticle = (post: BlogPost) => {
    playTone(520, 'sine', 0.1);
    setActiveArticle(post);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleShare = (post: BlogPost) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin + '/blog#' + post.slug);
      showToast('Article link copied to clipboard! 📋');
    }
  };

  return (
    <div className="w-full bg-[#FAF9F5] text-stone-900 min-h-screen">

      {/* ── DETAIL ARTICLE VIEW ────────────────────────────────────────── */}
      {activeArticle ? (
        <article className="max-w-4xl mx-auto px-4 py-8 md:py-14 space-y-10 animate-fade-in">
          {/* Breadcrumb & Navigation */}
          <div className="flex items-center justify-between border-b border-stone-200 pb-4">
            <button
              onClick={() => {
                playTone(440, 'sine', 0.08);
                setActiveArticle(null);
              }}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-700 hover:text-purple-800 transition-colors py-1.5 px-3 rounded-lg hover:bg-stone-200/60"
            >
              <span>←</span>
              <span>Back to All Articles</span>
            </button>

            <button
              onClick={() => handleShare(activeArticle)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900 bg-white border border-stone-200 py-1.5 px-3 rounded-full shadow-sm"
            >
              <svg className="w-3.5 h-3.5 text-stone-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              <span>Share Guide</span>
            </button>
          </div>

          {/* Article Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className={`px-3 py-1 rounded-full font-bold uppercase tracking-wider border text-[10px] ${activeArticle.categoryColor}`}>
                {activeArticle.category.toUpperCase()}
              </span>
              <span className="text-stone-400">•</span>
              <span className="text-stone-500 font-medium">{activeArticle.readTime}</span>
              <span className="text-stone-400">•</span>
              <span className="text-stone-500">{activeArticle.publishedAt}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-serif font-black text-stone-900 tracking-tight leading-tight">
              {activeArticle.title}
            </h1>

            <p className="text-sm sm:text-lg text-stone-600 font-light leading-relaxed">
              {activeArticle.subtitle}
            </p>

            {/* Author Profile */}
            <div className="flex items-center gap-3 pt-3 border-t border-stone-200/70">
              <img
                src={activeArticle.author.avatar}
                alt={activeArticle.author.name}
                className="w-11 h-11 rounded-full object-cover border border-amber-300/80 shadow-sm"
              />
              <div>
                <span className="font-serif font-bold text-stone-900 text-sm block leading-tight">
                  {activeArticle.author.name}
                </span>
                <span className="text-[11px] text-purple-800 font-semibold uppercase tracking-wider">
                  {activeArticle.author.role}
                </span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="w-full aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden shadow-xl border border-stone-200 relative bg-stone-100">
            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute bottom-3 right-3 bg-stone-900/80 backdrop-blur-md text-amber-200 text-[10px] font-bold px-3 py-1 rounded-full">
              ✦ Authentic Vedic Knowledge
            </div>
          </div>

          {/* Table of Contents */}
          {activeArticle.tableOfContents && activeArticle.tableOfContents.length > 0 && (
            <div className="bg-white rounded-2xl p-5 border border-amber-200/80 shadow-sm space-y-3">
              <span className="text-xs uppercase tracking-widest font-extrabold text-amber-900 block">
                ✦ Table of Contents:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {activeArticle.tableOfContents.map((toc, idx) => (
                  <a
                    key={toc.id}
                    href={`#${toc.id}`}
                    className="flex items-center gap-2 text-stone-700 hover:text-purple-800 py-1 transition-colors"
                  >
                    <span className="font-mono text-amber-700 font-bold text-[11px]">0{idx + 1}.</span>
                    <span className="underline decoration-stone-200 hover:decoration-purple-800">{toc.title}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Content Sections */}
          <div className="space-y-10 text-stone-800 leading-relaxed font-sans text-sm sm:text-base">
            {activeArticle.content.map(sec => (
              <section key={sec.sectionId} id={sec.sectionId} className="space-y-4 pt-2">
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight pt-2 border-b border-stone-200/70 pb-2">
                  {sec.heading}
                </h2>

                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-stone-700 font-light leading-relaxed">
                    {p}
                  </p>
                ))}

                {/* Callout Box */}
                {sec.callout && (
                  <div className={`rounded-2xl p-5 border shadow-sm space-y-2 ${
                    sec.callout.type === 'warning'
                      ? 'bg-rose-50 border-rose-200 text-rose-950'
                      : sec.callout.type === 'mantra'
                      ? 'bg-purple-50 border-purple-200 text-purple-950'
                      : sec.callout.type === 'ritual'
                      ? 'bg-amber-50/90 border-amber-300 text-amber-950'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  }`}>
                    <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest">
                      <span>
                        {sec.callout.type === 'warning' ? '⚠️' : sec.callout.type === 'mantra' ? '🕉️' : sec.callout.type === 'ritual' ? '🪔' : '💡'}
                      </span>
                      <span>{sec.callout.title}</span>
                    </div>

                    <p className="text-xs sm:text-sm whitespace-pre-line font-medium leading-relaxed">
                      {sec.callout.text}
                    </p>

                    {sec.callout.sanskrit && (
                      <div className="pt-2 text-center bg-white/70 rounded-xl p-3 border border-purple-200/60">
                        <span className="font-serif text-base sm:text-lg font-bold text-purple-900 tracking-wide block">
                          {sec.callout.sanskrit}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* List items */}
                {sec.list && (
                  <ul className="space-y-2 pl-2">
                    {sec.list.map((item, lIdx) => (
                      <li key={lIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                        <span className="text-amber-700 font-bold shrink-0 mt-0.5">✦</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Related Remedial Products */}
          {activeArticle.relatedProducts && activeArticle.relatedProducts.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md space-y-5 mt-10">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-800 block">
                    ✦ AUTHENTIC REMEDY RECOMMENDED
                  </span>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-stone-900">
                    Sacred Relics Mentioned in this Guide
                  </h3>
                </div>
                <button
                  onClick={() => switchTab('shop')}
                  className="text-xs font-bold text-purple-800 hover:text-purple-950 underline"
                >
                  View All in Shop →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeArticle.relatedProducts.map(prod => (
                  <div
                    key={prod.id}
                    onClick={() => switchTab('shop')}
                    className="flex items-center gap-4 bg-stone-50 hover:bg-amber-50/50 p-3 rounded-2xl border border-stone-200/80 cursor-pointer transition-all hover:scale-[1.01] group"
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-white border border-stone-200">
                      <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="flex-1">
                      <span className="text-[9px] bg-amber-400/30 text-amber-900 font-bold px-2 py-0.5 rounded-full uppercase">
                        {prod.tag}
                      </span>
                      <h4 className="font-serif font-bold text-xs sm:text-sm text-stone-900 mt-1 group-hover:text-purple-800 transition-colors">
                        {prod.name}
                      </h4>
                      <div className="flex items-baseline gap-2 mt-0.5">
                        <span className="font-bold text-xs text-stone-900">₹{prod.price.toLocaleString('en-IN')}</span>
                        <span className="text-[10px] text-stone-400 line-through">₹{prod.originalPrice.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-stone-900 group-hover:translate-x-1 transition-transform pr-2">
                      →
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Consultation CTA Banner */}
          <div className="bg-gradient-to-r from-stone-900 via-purple-950 to-stone-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-amber-300/40 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left z-10">
              <span className="bg-amber-400 text-stone-950 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                Personalized Kundli Analysis
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                Unsure which remedy is suitable for your natal chart?
              </h3>
              <p className="text-xs sm:text-sm text-purple-200/85 font-light max-w-lg">
                Speak directly with certified Vedic Astrologers for a custom Kundli and Dasha breakdown. 100% confidential via Chat, Voice Call, or Video.
              </p>
            </div>
            <button
              onClick={() => {
                switchTab('consultation');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-black text-xs uppercase tracking-widest rounded-full transition-all shadow-md active:scale-95 shrink-0 z-10"
            >
              Book Vedic Session →
            </button>
          </div>

          {/* Bottom Back Button */}
          <div className="pt-6 text-center">
            <button
              onClick={() => {
                playTone(440, 'sine', 0.08);
                setActiveArticle(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-600 hover:text-stone-900 bg-white border border-stone-300 py-2 px-5 rounded-full shadow-sm hover:shadow"
            >
              <span>← Back to All Articles</span>
            </button>
          </div>
        </article>
      ) : (

        /* ── MAIN BLOG LISTING & OVERVIEW ───────────────────────────────── */
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-14 space-y-10">

          {/* Header Title Section */}
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-300/60 text-amber-900 px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
              <span>✦</span>
              <span>VEDIC JYOTISH & SACRED ALCHEMY</span>
              <span>✦</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-black text-stone-900 tracking-tight">
              Spiritual Wisdom & Remedial Guides
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-stone-600 font-light leading-relaxed">
              Empirical insights on crystal energization, planetary remedies, Kundli doshas, and authentic spiritual rituals by certified practitioners.
            </p>

            {/* Search Input */}
            <div className="relative max-w-md mx-auto pt-2">
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search articles (e.g. Pyrite, Sade Sati, Anxiety, Rudraksha)..."
                className="w-full pl-11 pr-4 py-3 bg-white border border-stone-300 rounded-full text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 shadow-sm"
              />
              <svg className="w-4 h-4 text-stone-400 absolute left-4 top-[23px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {BLOG_CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  playTone(440, 'sine', 0.08);
                  setSelectedCategory(cat.id);
                }}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 border ${
                  selectedCategory === cat.id
                    ? 'bg-stone-900 text-white border-stone-900 shadow-md scale-105'
                    : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400 hover:text-stone-900 shadow-sm'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* ── FEATURED HERO ARTICLE (IF ALL CATEGORIES SELECTED) ──────────── */}
          {selectedCategory === 'all' && searchQuery === '' && featuredPost && (
            <div
              onClick={() => handleOpenArticle(featuredPost)}
              className="bg-white rounded-3xl overflow-hidden border border-amber-200/90 shadow-xl cursor-pointer group hover:shadow-2xl transition-all duration-500 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8"
            >
              <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-500 text-stone-950 font-black text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                      FEATURED COMPREHENSIVE GUIDE
                    </span>
                    <span className="text-stone-400">•</span>
                    <span className="text-xs text-stone-500 font-medium">{featuredPost.readTime}</span>
                  </div>

                  <h2 className="text-xl sm:text-3xl font-serif font-black text-stone-900 leading-tight group-hover:text-purple-800 transition-colors">
                    {featuredPost.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed line-clamp-3">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                  <div className="flex items-center gap-3">
                    <img
                      src={featuredPost.author.avatar}
                      alt={featuredPost.author.name}
                      className="w-9 h-9 rounded-full object-cover border border-amber-300"
                    />
                    <div>
                      <span className="text-xs font-bold text-stone-900 block leading-none">{featuredPost.author.name}</span>
                      <span className="text-[10px] text-stone-500 font-medium">{featuredPost.publishedAt}</span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-800 group-hover:text-purple-950 group-hover:translate-x-1 transition-all">
                    <span>Read Complete Guide</span>
                    <span>→</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 border border-stone-200 relative">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-amber-200 text-[10px] font-bold px-2.5 py-1 rounded-full">
                  Step-by-Step Ritual
                </div>
              </div>
            </div>
          )}

          {/* ── ARTICLES GRID ──────────────────────────────────────────────── */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-stone-500">
                {filteredPosts.length} Guides Available
              </span>
              <span className="text-xs text-stone-400">
                Empirical Vedic & Crystal Science
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map(post => (
                <article
                  key={post.id}
                  onClick={() => handleOpenArticle(post)}
                  className="bg-white rounded-3xl overflow-hidden border border-stone-200/90 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  <div className="space-y-4">
                    {/* Post Image */}
                    <div className="w-full aspect-[16/10] overflow-hidden bg-stone-100 relative">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[9px] border shadow-sm ${post.categoryColor}`}>
                          {post.category}
                        </span>
                      </div>
                      <div className="absolute bottom-3 right-3 bg-stone-900/80 backdrop-blur-md text-white text-[10px] font-medium px-2 py-0.5 rounded-md">
                        {post.readTime}
                      </div>
                    </div>

                    {/* Post Content */}
                    <div className="p-5 space-y-2">
                      <span className="text-[10px] text-stone-400 font-mono block">
                        {post.publishedAt}
                      </span>
                      <h3 className="text-base sm:text-lg font-serif font-bold text-stone-900 leading-snug group-hover:text-purple-800 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-xs text-stone-600 font-light leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="p-5 pt-0 border-t border-stone-100 flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2 pt-3">
                      <img
                        src={post.author.avatar}
                        alt={post.author.name}
                        className="w-7 h-7 rounded-full object-cover border border-amber-300/70"
                      />
                      <span className="text-[11px] font-semibold text-stone-700">
                        {post.author.name}
                      </span>
                    </div>

                    <span className="text-xs font-bold text-purple-800 group-hover:text-purple-950 group-hover:translate-x-1 transition-all pt-3">
                      Read Guide →
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 space-y-3">
                <span className="text-3xl">🔍</span>
                <h3 className="font-serif font-bold text-stone-800 text-lg">No Guides Found</h3>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">
                  We could not find any guides matching "{searchQuery}". Try searching for Pyrite, Rudraksha, Sade Sati, or Anxiety.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="px-4 py-2 bg-stone-900 text-white text-xs font-bold rounded-full uppercase tracking-wider"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
}

