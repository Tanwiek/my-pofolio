'use client';

import React, { use, useState, useEffect } from 'react';
import { AuroraBackground } from '@/components/visual/AuroraBackground';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { ArchitectureDiagram } from '@/components/se/ArchitectureDiagram';
import { ExternalLink, Github, ArrowLeft, Database, Layers, CheckCircle2, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

interface ProjectDetail {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  subCategory?: string;
  summary: string;
  content?: string;
  techStack: string;
  githubUrl?: string;
  demoUrl?: string;
}

export default function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/projects?slug=${slug}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.project) {
          setProject(data.project);
        }
      })
      .catch((err) => console.error('Failed to fetch project detail:', err))
      .finally(() => setLoading(false));
  }, [slug]);

  const displayProject = project || {
    title: slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
    subtitle: 'Database Managed Project Record',
    category: 'SOFTWARE_ENGINEERING',
    subCategory: 'Web & Mobile Systems',
    summary: 'Full-stack application developed by Tanwie Keron.',
    content: 'Detailed project architecture and implementation notes.',
    techStack: 'PHP, SQL, JavaScript, HTML5, CSS3',
    githubUrl: 'https://github.com/Tanwiek',
  };

  return (
    <AuroraBackground>
      <Navbar />
      <CommandPalette />

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white mb-8 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Overview
        </Link>

        {loading ? (
          <div className="text-center py-20 text-xs font-mono text-slate-400">Loading project detail from database...</div>
        ) : (
          <div>
            {/* Header */}
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/30">
                  {displayProject.subCategory || displayProject.category}
                </span>
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Database Record
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
                {displayProject.title}
              </h1>

              {displayProject.subtitle && (
                <p className="text-slate-300 text-lg mb-6 leading-relaxed font-mono">
                  {displayProject.subtitle}
                </p>
              )}

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-3xl">
                {displayProject.summary}
              </p>

              {/* Links & Tech Stack */}
              <div className="flex flex-wrap items-center gap-4">
                {displayProject.githubUrl && (
                  <a
                    href={displayProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono flex items-center gap-2 hover:border-slate-700 transition"
                  >
                    <Github className="w-4 h-4 text-blue-400" /> View Repository
                  </a>
                )}
                {displayProject.demoUrl && (
                  <a
                    href={displayProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono flex items-center gap-2 transition"
                  >
                    Live Demo <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Tech Stack Grid */}
            <div className="glass-card p-6 rounded-3xl border border-slate-800 bg-slate-900/60 mb-12">
              <h3 className="text-sm font-bold text-white mb-3 font-mono">Technologies &amp; Architecture</h3>
              <div className="flex flex-wrap gap-2">
                {(displayProject.techStack || 'PHP, SQL, HTML/CSS').split(',').map((tech, i) => (
                  <span key={i} className="text-xs font-mono px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300">
                    {String(tech || '').trim()}
                  </span>
                ))}
              </div>
            </div>

            {/* Content Body */}
            {displayProject.content && (
              <div className="glass-panel p-8 rounded-3xl border border-slate-800 bg-slate-950/80 text-sm text-slate-300 leading-relaxed space-y-4">
                <h3 className="text-lg font-bold text-white">Project Overview &amp; Key Features</h3>
                <p className="whitespace-pre-line">{displayProject.content}</p>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </AuroraBackground>
  );
}
