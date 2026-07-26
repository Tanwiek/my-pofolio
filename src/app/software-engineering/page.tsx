'use client';

import React, { useState, useEffect } from 'react';
import { AuroraBackground } from '@/components/visual/AuroraBackground';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { ArchitectureDiagram } from '@/components/se/ArchitectureDiagram';
import { CodeSnippetViewer } from '@/components/se/CodeSnippetViewer';
import { motion } from 'framer-motion';
import { Code2, Terminal, ExternalLink, Github, Layers, Cpu, Server, CheckCircle2, ShieldCheck, ArrowRight, RefreshCw } from 'lucide-react';
import Link from 'next/link';

interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subCategory: string;
  summary: string;
  techStack: string;
  demoUrl?: string;
  githubUrl?: string;
  content?: string;
}

export default function SoftwareEngineeringTrackPage() {
  const [filter, setFilter] = useState('ALL');
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/projects?category=SOFTWARE_ENGINEERING');
      const data = await res.json();
      if (data.success && data.projects) {
        setProjects(data.projects);
      }
    } catch (err) {
      console.error('Failed to fetch SE projects:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const categories = ['ALL', 'Web & Mobile Applications', 'Web Applications', 'Distributed Systems', 'Backend'];

  const filteredProjects = projects.filter(
    (p) => filter === 'ALL' || (p.subCategory && p.subCategory.toLowerCase().includes(filter.toLowerCase()))
  );

  return (
    <AuroraBackground>
      <Navbar />
      <CommandPalette />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 relative z-10">
        {/* Header Hero Section */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono mb-4">
            <Code2 className="w-4 h-4 text-blue-400" />
            <span>Track 01 • Software Engineering & Architecture</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-4 leading-tight">
            Building Enterprise Web Apps & <span className="text-gradient-blue">Scalable Systems</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            Lead programmer specializing in full-stack web platforms, mobile application development with Flutter, database optimization in PHP/SQL, and campus network server room maintenance.
          </p>
        </div>

        {/* System Architecture Topology Viewer Component */}
        <div className="mb-20">
          <ArchitectureDiagram />
        </div>

        {/* Code Snippet Viewer */}
        <div className="mb-20">
          <CodeSnippetViewer />
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono transition ${
                  filter === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            onClick={fetchProjects}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition flex items-center gap-2 text-xs font-mono"
            title="Refresh Database Projects"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Sync DB
          </button>
        </div>

        {/* Dynamic Database Projects Grid */}
        {loading ? (
          <div className="text-center py-16 text-xs font-mono text-slate-400">Loading database projects...</div>
        ) : filteredProjects.length === 0 ? (
          <div className="glass-card p-12 rounded-3xl text-center border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-2">No Projects Match Filter</h3>
            <p className="text-xs text-slate-400 mb-4">Add new projects in the Admin Dashboard or clear active filter.</p>
            <button onClick={() => setFilter('ALL')} className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-mono">
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id || idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card p-8 rounded-3xl border border-slate-800 hover:border-blue-500/40 bg-slate-900/60 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/30">
                      {project.subCategory || 'Software Engineering'}
                    </span>
                    <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Published
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition">
                    {project.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {(project.techStack || 'PHP, SQL, HTML/CSS').split(',').map((tech, i) => (
                      <span key={i} className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-400">
                        {String(tech || '').trim()}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-800/80">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition"
                  >
                    View Project Details <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white transition"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </AuroraBackground>
  );
}
