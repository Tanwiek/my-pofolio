'use client';

import React, { useState } from 'react';
import { AuroraBackground } from '@/components/visual/AuroraBackground';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { motion } from 'framer-motion';
import { BookOpen, Clock, ArrowRight, Tag, Search } from 'lucide-react';
import Link from 'next/link';

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const articles = [
    {
      slug: 'building-car-rental-applications-php-mysql',
      title: 'Building Full-Stack Online Car Rental Applications with PHP & MySQL',
      summary: 'Architectural lessons learned as lead programmer at Softwify when designing relational database schemas, user booking workflows, and dynamic fleet search engines.',
      category: 'Software Engineering',
      readTime: '6 min read',
      date: 'Aug 2025',
      tags: ['PHP', 'MySQL', 'Web Engineering', 'Database Design'],
    },
    {
      slug: 'implementing-elearning-systems-wordpress-flutter',
      title: 'Implementing Campus E-Learning Management Systems in WordPress & Flutter',
      summary: 'How we built a web and mobile educational portal for IUG university student defense projects, incorporating campus network surveillance integrations.',
      category: 'Mobile & Web',
      readTime: '8 min read',
      date: 'Apr 2026',
      tags: ['Flutter', 'WordPress', 'PHP', 'Mobile Dev'],
    },
    {
      slug: 'network-security-hardware-maintenance-server-rooms',
      title: 'Network Security & Hardware Maintenance Strategies for Server Rooms',
      summary: 'Practical guide on CPU assembly diagnostics, Cisco network switch maintenance, and IP camera surveillance installation across university campuses.',
      category: 'Infrastructure & Security',
      readTime: '7 min read',
      date: 'Jan 2026',
      tags: ['Networking', 'Ethical Hacking', 'Hardware', 'Security'],
    },
  ];

  const filteredArticles = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <AuroraBackground>
      <Navbar />
      <CommandPalette />

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono mb-4">
            <BookOpen className="w-4 h-4 text-blue-400" />
            Tanwie Keron • Technical Publications &amp; Insights
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Engineering &amp; System <span className="text-gradient-blue">Insights</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed mb-8">
            Technical breakdowns on web application architecture, mobile development with Flutter, database optimization, and ethical hacking.
          </p>

          {/* Search Filter Bar */}
          <div className="relative max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search articles by keyword or tag..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
            />
          </div>
        </div>

        {/* Articles List */}
        <div className="space-y-6">
          {filteredArticles.map((article, idx) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 bg-slate-900/60 hover:border-blue-500/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/30">
                  {article.category}
                </span>
                <div className="flex items-center gap-3 text-xs font-mono text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {article.readTime}
                  </span>
                  <span>• {article.date}</span>
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 hover:text-blue-300 transition">
                {article.title}
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {article.summary}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-400">
                      #{tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/blog/${article.slug}`}
                  className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1.5 font-mono"
                >
                  Read Full Publication <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </main>

      <Footer />
    </AuroraBackground>
  );
}
