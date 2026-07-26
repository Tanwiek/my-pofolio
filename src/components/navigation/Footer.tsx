'use client';

import React from 'react';
import Link from 'next/link';
import { Github, Linkedin, Mail, Terminal, ExternalLink } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-900 bg-slate-950/90 text-slate-400 text-xs py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        {/* Col 1 */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-lg bg-blue-600/30 flex items-center justify-center border border-blue-500/50">
              <Terminal className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <span className="font-extrabold text-sm text-white">Tanwie Keron Portfolio System</span>
          </div>
          <p className="text-slate-400 max-w-sm leading-relaxed mb-4">
            Unified production-ready platform demonstrating senior software architecture, distributed systems, machine learning engineering, and responsive UI design.
          </p>
          <div className="flex items-center gap-3">
            <a href="https://github.com/Tanwiek" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://linkedin.com/in/tanwiekeron" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="mailto:tanwiekeron99@gmail.com" className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3 font-mono">Career Paths</h4>
          <ul className="space-y-2">
            <li>
              <Link href="/software-engineering" className="hover:text-blue-400 transition">Software Engineering Portfolio</Link>
            </li>
            <li>
              <Link href="/data-science" className="hover:text-purple-400 transition">Data Science & ML Portfolio</Link>
            </li>
            <li>
              <Link href="/skills" className="hover:text-cyan-400 transition">Interactive Skill Matrix</Link>
            </li>
            <li>
              <Link href="/timeline" className="hover:text-emerald-400 transition">Career Experience Timeline</Link>
            </li>
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3 font-mono">Resources & Admin</h4>
          <ul className="space-y-2">
            <li>
              <Link href="/blog" className="hover:text-white transition">Technical Insights & Blog</Link>
            </li>
            <li>
              <Link href="/certificates" className="hover:text-white transition">Verified Certifications</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition">Get in Touch</Link>
            </li>
            <li>
              <Link href="/admin/login" className="hover:text-emerald-400 transition flex items-center gap-1">
                Admin CMS Portal <ExternalLink className="w-3 h-3" />
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-900/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500">
        <span>© 2026 Tanwie Keron. Engineered with Next.js 14, TypeScript & Prisma.</span>
        <div className="flex items-center gap-4 mt-2 sm:mt-0">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            System Status: All Systems Operational
          </span>
        </div>
      </div>
    </footer>
  );
};
