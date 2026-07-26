'use client';

import React, { useState } from 'react';
import { AuroraBackground } from '@/components/visual/AuroraBackground';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { Mail, Send, CheckCircle2, AlertCircle, MapPin, Linkedin, Github } from 'lucide-react';
import { playAudioFeedback } from '@/lib/utils';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', content: '' });
  const [status, setStatus] = useState<'IDLE' | 'SUBMITTING' | 'SUCCESS' | 'ERROR'>('IDLE');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('SUBMITTING');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus('SUCCESS');
        playAudioFeedback('success');
        setForm({ name: '', email: '', subject: '', content: '' });
      } else {
        setStatus('ERROR');
      }
    } catch {
      setStatus('ERROR');
    }
  };

  return (
    <AuroraBackground>
      <Navbar />
      <CommandPalette />

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Left Info Column */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-4">
              <Mail className="w-4 h-4 text-cyan-400" />
              Get in Touch • Open for High-Impact Roles
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Let&apos;s Build <span className="text-gradient-cyan">Together</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
              Interested in consulting, senior staff software engineering roles, distributed systems consulting, or machine learning model deployment? Send a message directly into the database inbox.
            </p>

            <div className="space-y-4 text-xs font-mono text-slate-300 mb-8">
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>tanwiekeron99@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <MapPin className="w-4 h-4 text-purple-400" />
                <span>Douala, Cameroon</span>
              </div>
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-emerald-400 font-bold">+237 670773731</span>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="glass-panel p-8 rounded-3xl border border-slate-800 bg-slate-950/80 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6">Send Direct Message</h3>

            {status === 'SUCCESS' && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-3 mb-6">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Message submitted successfully! Stored directly in Admin CMS inbox.</span>
              </div>
            )}

            {status === 'ERROR' && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-3 mb-6">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                <span>Failed to submit message. Please try again.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Sarah Connor"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="e.g. sarah@techcorp.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="e.g. Distributed Systems Staff Role"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">Message Content</label>
                <textarea
                  required
                  rows={4}
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'SUBMITTING'}
                className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-lg transition"
              >
                {status === 'SUBMITTING' ? 'Transmitting...' : 'Transmit Message'}
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </AuroraBackground>
  );
}
