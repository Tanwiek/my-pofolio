'use client';

import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/lib/store';
import { Search, X, Code, Brain, FileText, Award, Terminal, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export const CommandPalette = () => {
  const { isCmdPaletteOpen, setCmdPaletteOpen } = useAppStore();
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCmdPaletteOpen(!isCmdPaletteOpen);
      }
      if (e.key === 'Escape' && isCmdPaletteOpen) {
        setCmdPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCmdPaletteOpen, setCmdPaletteOpen]);

  if (!isCmdPaletteOpen) return null;

  const items = [
    { label: 'Software Engineering Portfolio', icon: Code, href: '/software-engineering', category: 'Navigation' },
    { label: 'Data Science Portfolio', icon: Brain, href: '/data-science', category: 'Navigation' },
    { label: 'NexusStream Event Mesh Project', icon: Terminal, href: '/software-engineering/projects/nexus-stream-engine', category: 'Projects (SE)' },
    { label: 'BioSynth Transformer Model', icon: Brain, href: '/data-science/projects/bio-synth-llm', category: 'Projects (DS)' },
    { label: 'Technical Blog & Insights', icon: FileText, href: '/blog', category: 'Blog' },
    { label: 'Skills & Tech Stack Matrix', icon: Code, href: '/skills', category: 'Skills' },
    { label: 'Certificates & Credentials', icon: Award, href: '/certificates', category: 'Certificates' },
    { label: 'Admin CMS Login', icon: Terminal, href: '/admin/login', category: 'Admin' },
  ];

  const filteredItems = items.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (href: string) => {
    setCmdPaletteOpen(false);
    router.push(href);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-xl glass-panel rounded-2xl border border-slate-700 bg-slate-900/95 overflow-hidden shadow-2xl">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800">
          <Search className="w-5 h-5 text-blue-400" />
          <input
            type="text"
            placeholder="Type a command or search projects, skills, blogs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
          />
          <button
            onClick={() => setCmdPaletteOpen(false)}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              No results found for &quot;{query}&quot;
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(item.href)}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-blue-600/20 text-left transition group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-800 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-sm font-medium text-white group-hover:text-blue-300">
                        {item.label}
                      </span>
                      <span className="text-[10px] text-slate-400">{item.category}</span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition" />
                </button>
              );
            })
          )}
        </div>

        {/* Command Footer */}
        <div className="px-4 py-2 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
          <span>Navigate with mouse or arrow keys</span>
          <span className="font-mono bg-slate-800 px-1.5 py-0.5 rounded text-slate-400">ESC to close</span>
        </div>
      </div>
    </div>
  );
};
