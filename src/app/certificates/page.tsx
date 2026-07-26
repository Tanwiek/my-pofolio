'use client';

import React from 'react';
import { AuroraBackground } from '@/components/visual/AuroraBackground';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, ExternalLink, CheckCircle2 } from 'lucide-react';

export default function CertificatesPage() {
  const certificates = [
    {
      title: 'Certified Ethical Hacker (Penetration Tester)',
      issuer: 'Cisco Networking Academy',
      issueDate: '2025',
      credentialId: 'CISCO-CEH-TANWIE-KERON',
      verificationUrl: 'https://www.netacad.com',
      skills: ['Penetration Testing', 'Network Security', 'Ethical Hacking', 'System Auditing'],
    },
    {
      title: 'Software Engineer Internship Attestation',
      issuer: 'Softwify Company & IUG',
      issueDate: '2025',
      credentialId: 'SOFTWIFY-SE-2025',
      verificationUrl: 'https://softwify.com',
      skills: ['Lead Programmer', 'Full-Stack Web Development', 'PHP/SQL', 'Database Design'],
    },
    {
      title: 'Higher National Diploma (HND) in Computer Engineering',
      issuer: 'University Institute of Golf of Guinea (IUG)',
      issueDate: '2025',
      credentialId: 'HND-CE-SE-2025',
      verificationUrl: 'https://iug-edu.cm',
      skills: ['Software Engineering Option', 'Go', 'C++', 'PHP', 'Systems Architecture'],
    },
  ];

  return (
    <AuroraBackground>
      <Navbar />
      <CommandPalette />

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono mb-4">
            <Award className="w-4 h-4 text-purple-400" />
            Verified Accreditations &amp; Certifications
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Professional <span className="text-gradient-purple">Certifications</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Verified academic diplomas, software engineering attestations, and ethical hacking credentials awarded by Cisco Networking Academy and Softwify.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 rounded-3xl border border-slate-800 bg-slate-900/60 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified
                  </span>
                </div>

                <h3 className="font-bold text-white text-lg mb-2">{cert.title}</h3>
                <span className="block text-xs font-mono text-slate-400 mb-1">{cert.issuer}</span>
                <span className="block text-[11px] font-mono text-slate-500 mb-6">Issued: {cert.issueDate}</span>

                <div className="space-y-2 mb-6">
                  {cert.skills.map((s, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={cert.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-purple-500/40 text-slate-300 hover:text-white text-xs font-mono flex items-center justify-center gap-2 transition"
              >
                Verify Credential <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
    </AuroraBackground>
  );
}
