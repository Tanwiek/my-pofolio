'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { AuroraBackground } from '@/components/visual/AuroraBackground';
import { ParticleField } from '@/components/visual/ParticleField';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { motion } from 'framer-motion';
import { Code2, Brain, ArrowRight, Github, Linkedin, Mail, Sparkles, Download, Cpu, Activity, Database, Network, ShieldCheck } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { playAudioFeedback } from '@/lib/utils';

interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  subCategory: string;
  summary: string;
  techStack: string;
}

export default function DualTrackLandingPage() {
  const { setTrack } = useAppStore();
  const [projects, setProjects] = useState<ProjectItem[]>([]);

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.projects) {
          setProjects(data.projects);
        }
      })
      .catch((err) => console.error('Failed to fetch home projects:', err));
  }, []);

  const handleSelectTrack = (track: 'SOFTWARE_ENGINEERING' | 'DATA_SCIENCE') => {
    playAudioFeedback('click');
    setTrack(track);
  };

  return (
    <AuroraBackground>
      <ParticleField />
      <Navbar />
      <CommandPalette />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        {/* Animated Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs font-mono mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            Tanwie Keron • Software Engineering Portfolio
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6"
          >
            Architecting Web Apps &amp;{' '}
            <span className="text-gradient-purple">Systems</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8"
          >
            Motivated software engineer skilled in PHP, SQL, HTML/CSS, Go, C++, Flutter, and WordPress. Lead programmer building online car rental platforms, hospital management systems, and e-learning portals.
          </motion.p>

          {/* Social Links & Quick Resume Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3 text-xs"
          >
            <a
              href="https://github.com/Tanwiek"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition flex items-center gap-2 font-mono"
            >
              <Github className="w-4 h-4 text-blue-400" />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/tanwiekeron"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition flex items-center gap-2 font-mono"
            >
              <Linkedin className="w-4 h-4 text-blue-400" />
              LinkedIn
            </a>
            <a
              href="/resumes/tanwie-keron-resume.pdf"
              download
              className="px-4 py-2 rounded-xl bg-blue-600/20 border border-blue-500/40 text-blue-300 hover:bg-blue-600/30 transition flex items-center gap-2 font-mono"
            >
              <Download className="w-4 h-4 text-cyan-400" />
              Download Resume (PDF)
            </a>
          </motion.div>
        </div>

        {/* Dual Track Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20">
          {/* Card A: Software Engineering */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl p-8 bg-slate-900/60 border border-blue-500/30 hover:border-blue-400/60 backdrop-blur-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/25 transition-all duration-500" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3.5 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-400 group-hover:scale-110 transition duration-300">
                  <Code2 className="w-8 h-8" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/30">
                  Track 01
                </span>
              </div>

              <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-300 transition">
                Software Engineering
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Build full-stack web platforms in PHP &amp; SQL, mobile apps in Flutter, relational database architectures, and Go microservices.
              </p>

              <div className="space-y-2.5 mb-8 text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <Network className="w-4 h-4 text-blue-400" />
                  <span>Lead programmer at Softwify (Car Rental &amp; Hospital Systems)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-cyan-400" />
                  <span>PHP, SQL, MySQL, HTML5, CSS3, JavaScript</span>
                </div>
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-blue-400" />
                  <span>Flutter, WordPress, Go, C++</span>
                </div>
              </div>
            </div>

            <Link
              href="/software-engineering"
              onClick={() => handleSelectTrack('SOFTWARE_ENGINEERING')}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition group/btn"
            >
              Explore Software Engineering Portfolio
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition" />
            </Link>
          </motion.div>

          {/* Card B: Infrastructure & Security */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-3xl p-8 bg-slate-900/60 border border-purple-500/30 hover:border-purple-400/60 backdrop-blur-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/25 transition-all duration-500" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3.5 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 group-hover:scale-110 transition duration-300">
                  <Brain className="w-8 h-8" />
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/30">
                  Track 02
                </span>
              </div>

              <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition">
                Infrastructure &amp; Security
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Hardware maintenance, CPU diagnostics, security camera installation, server room networking, and Cisco ethical hacking.
              </p>

              <div className="space-y-2.5 mb-8 text-xs text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-purple-400" />
                  <span>Certified Ethical Hacker (Cisco Networking Academy)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <span>IUG Server Room Maintenance &amp; Surveillance</span>
                </div>
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-purple-400" />
                  <span>IFPSTA Informatique Teacher (Hardware &amp; IT)</span>
                </div>
              </div>
            </div>

            <Link
              href="/skills"
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-purple-500/25 transition group/btn"
            >
              Explore Technical Capabilities
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition" />
            </Link>
          </motion.div>
        </div>

        {/* Dynamic Database Managed Projects (Auto-Updates with Admin Dashboard) */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">
                Database Managed Projects
              </h2>
              <p className="text-xs font-mono text-slate-400">
                Live records synced directly from SQLite / Prisma Database
              </p>
            </div>
            <Link href="/admin/dashboard" className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400 hover:text-white transition">
              + Admin CMS
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.length === 0 ? (
              <div className="col-span-3 text-center py-12 text-xs font-mono text-slate-500">
                No projects found in database. Create a project in the Admin Dashboard!
              </div>
            ) : (
              projects.map((p) => (
                <div key={p.id} className="glass-card p-6 rounded-3xl border border-slate-800 bg-slate-900/60 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/30">
                        {p.subCategory || p.category}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" /> Live DB
                      </span>
                    </div>

                    <h3 className="font-bold text-white text-lg mb-2">{p.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed mb-4 line-clamp-3">{p.summary}</p>
                    
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {(p.techStack || 'PHP, SQL, HTML/CSS').split(',').map((tech, i) => (
                        <span key={i} className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400">
                          {String(tech || '').trim()}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/projects/${p.slug}`}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-2 transition"
                  >
                    View Project <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Global Live Stats Counter */}
        <div className="max-w-4xl mx-auto glass-panel p-6 rounded-2xl border border-slate-800 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <span className="block text-2xl sm:text-3xl font-extrabold text-blue-400 font-mono">3+ Yrs</span>
            <span className="text-xs text-slate-400">Software Engineering Exp</span>
          </div>
          <div>
            <span className="block text-2xl sm:text-3xl font-extrabold text-purple-400 font-mono">Softwify</span>
            <span className="text-xs text-slate-400">Lead Programmer Role</span>
          </div>
          <div>
            <span className="block text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono">IUG / IFPSTA</span>
            <span className="text-xs text-slate-400">Software &amp; Teaching Intern</span>
          </div>
          <div>
            <span className="block text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono">CEH / HND</span>
            <span className="text-xs text-slate-400">Cisco Ethical Hacker &amp; HND</span>
          </div>
        </div>
      </main>

      <Footer />
    </AuroraBackground>
  );
}
