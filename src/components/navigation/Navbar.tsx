'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { Code2, Brain, Search, Terminal, Volume2, VolumeX, ShieldCheck } from 'lucide-react';

export const Navbar = () => {
  const pathname = usePathname();
  const { currentTrack, setTrack, isSoundEnabled, toggleSound, setCmdPaletteOpen } = useAppStore();

  const isSE = pathname.startsWith('/software-engineering') || currentTrack === 'SOFTWARE_ENGINEERING';
  const isDS = pathname.startsWith('/data-science') || currentTrack === 'DATA_SCIENCE';

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-purple-600 to-cyan-400 p-[1px] shadow-lg group-hover:scale-105 transition">
            <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center">
              <Terminal className="w-4 h-4 text-blue-400 group-hover:text-cyan-300 transition" />
            </div>
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight text-white flex items-center gap-1.5">
              Tanwie Keron
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </span>
            <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest">
              {isDS ? 'Data Science Track' : isSE ? 'Software Eng Track' : 'Unified PMS'}
            </span>
          </div>
        </Link>

        {/* Dual Track Quick Switcher Pills */}
        <div className="hidden md:flex items-center p-1 rounded-full bg-slate-900/90 border border-slate-800 text-xs">
          <Link
            href="/software-engineering"
            onClick={() => setTrack('SOFTWARE_ENGINEERING')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full transition font-medium ${
              isSE ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            Software Engineering
          </Link>
          <Link
            href="/data-science"
            onClick={() => setTrack('DATA_SCIENCE')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full transition font-medium ${
              isDS ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.5)]' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            Data Science
          </Link>
        </div>

        {/* Navigation Items & Actions */}
        <div className="flex items-center gap-3">
          <Link href="/blog" className="hidden sm:inline-block text-xs font-medium text-slate-300 hover:text-blue-400 transition">
            Blog
          </Link>
          <Link href="/skills" className="hidden sm:inline-block text-xs font-medium text-slate-300 hover:text-blue-400 transition">
            Skills
          </Link>
          <Link href="/timeline" className="hidden sm:inline-block text-xs font-medium text-slate-300 hover:text-blue-400 transition">
            Timeline
          </Link>
          <Link href="/certificates" className="hidden sm:inline-block text-xs font-medium text-slate-300 hover:text-blue-400 transition">
            Certificates
          </Link>

          {/* Command Palette Button */}
          <button
            onClick={() => setCmdPaletteOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white text-xs transition"
            title="Search (Cmd + K)"
          >
            <Search className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden sm:inline-block font-mono text-[10px] bg-slate-800 px-1 rounded text-slate-400">⌘K</kbd>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white text-xs transition"
            title="Toggle Sound Effects"
          >
            {isSoundEnabled ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          {/* Admin CMS Badge Link */}
          <Link
            href="/admin/login"
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-emerald-400 transition flex items-center gap-1"
            title="Admin CMS Portal"
          >
            <ShieldCheck className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  );
};
