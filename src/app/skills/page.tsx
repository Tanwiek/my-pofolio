'use client';

import React, { useState } from 'react';
import { AuroraBackground } from '@/components/visual/AuroraBackground';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { motion } from 'framer-motion';
import { Code2, Brain, Cpu, Database, Server, Layers, Star } from 'lucide-react';

export default function SkillsPage() {
  const [activeTrack, setActiveTrack] = useState<'ALL' | 'SOFTWARE_ENGINEERING' | 'INFRASTRUCTURE'>('ALL');

  const skills = [
    { name: 'PHP & Web Backend', category: 'Backend', track: 'SOFTWARE_ENGINEERING', confidence: 95, years: 3 },
    { name: 'SQL & Database Architecture', category: 'Database', track: 'SOFTWARE_ENGINEERING', confidence: 94, years: 3 },
    { name: 'HTML5 / CSS3 / JavaScript', category: 'Frontend', track: 'SOFTWARE_ENGINEERING', confidence: 96, years: 3 },
    { name: 'Go (Golang)', category: 'Backend', track: 'SOFTWARE_ENGINEERING', confidence: 88, years: 2 },
    { name: 'C++ Systems Programming', category: 'Systems', track: 'SOFTWARE_ENGINEERING', confidence: 86, years: 2 },
    { name: 'Flutter & Mobile Applications', category: 'Mobile', track: 'SOFTWARE_ENGINEERING', confidence: 90, years: 2 },
    { name: 'WordPress Development', category: 'CMS', track: 'SOFTWARE_ENGINEERING', confidence: 92, years: 2.5 },
    { name: 'Hardware Maintenance & CPU Diagnostics', category: 'Infrastructure', track: 'INFRASTRUCTURE', confidence: 95, years: 3 },
    { name: 'Ethical Hacking & Cisco Networking', category: 'Security', track: 'INFRASTRUCTURE', confidence: 90, years: 2 },
    { name: 'Project Management & Team Leadership', category: 'Management', track: 'SOFTWARE_ENGINEERING', confidence: 93, years: 3 },
  ];

  const filteredSkills = skills.filter((s) => activeTrack === 'ALL' || s.track === activeTrack);

  return (
    <AuroraBackground>
      <Navbar />
      <CommandPalette />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
            <Cpu className="w-4 h-4 text-cyan-400" />
            Tanwie Keron • Skill Graph &amp; Technical Matrix
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Engineering &amp; Technical <span className="text-gradient-cyan">Capabilities</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Breakdown of core proficiencies across full-stack web development (PHP, SQL, JavaScript), systems programming (Go, C++), mobile development (Flutter), and server room hardware maintenance.
          </p>

          {/* Track Selector Buttons */}
          <div className="flex flex-wrap gap-2 mt-6">
            <button
              onClick={() => setActiveTrack('ALL')}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition ${activeTrack === 'ALL' ? 'bg-cyan-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'}`}
            >
              All Skills ({skills.length})
            </button>
            <button
              onClick={() => setActiveTrack('SOFTWARE_ENGINEERING')}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition flex items-center gap-2 ${activeTrack === 'SOFTWARE_ENGINEERING' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'}`}
            >
              <Code2 className="w-3.5 h-3.5" /> Software Engineering
            </button>
            <button
              onClick={() => setActiveTrack('INFRASTRUCTURE')}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition flex items-center gap-2 ${activeTrack === 'INFRASTRUCTURE' ? 'bg-purple-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'}`}
            >
              <Server className="w-3.5 h-3.5" /> Hardware &amp; Security
            </button>
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-card p-6 rounded-2xl border border-slate-800 bg-slate-900/60"
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-bold text-white text-base">{skill.name}</h3>
                  <span className="text-xs font-mono text-slate-400">{skill.category}</span>
                </div>
                <div className="text-right">
                  <span className="block text-sm font-bold text-cyan-400 font-mono">{skill.confidence}%</span>
                  <span className="text-[10px] text-slate-500 font-mono">{skill.years} Yrs Exp</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.confidence}%` }}
                  transition={{ duration: 1, delay: idx * 0.05 }}
                  className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
    </AuroraBackground>
  );
}
