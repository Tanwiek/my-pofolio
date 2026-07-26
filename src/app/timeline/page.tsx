'use client';

import React from 'react';
import { AuroraBackground } from '@/components/visual/AuroraBackground';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, Award, CheckCircle2 } from 'lucide-react';

export default function TimelinePage() {
  const experiences = [
    {
      company: 'IUG (University Institute of Golf of Guinea)',
      position: 'Software Engineering Intern',
      type: 'WORK',
      period: '2nd Feb 2026 - 2nd Apr 2026',
      description: 'Learned Flutter and WordPress for mobile & web development. Developed campus e-learning management system for defense applications.',
      highlights: [
        'Developed an e-learning management system for school students and faculty.',
        'Installed security camera networks and connected them across different campus locations.',
        'Built custom web applications for HND student defense projects.',
        'Executed computer hardware maintenance across central processing units and campus network switches.'
      ],
      techStack: ['Flutter', 'WordPress', 'PHP', 'SQL', 'HTML/CSS', 'Networking'],
    },
    {
      company: 'IFPSTA (Institut de Formation Professionnelle)',
      position: 'Informatique Teacher',
      type: 'WORK',
      period: '13th Oct 2025 - 26th Jan 2026',
      description: 'Instructed students in computer hardware maintenance, operating system diagnostics, networking, and word processing.',
      highlights: [
        'Taught hardware maintenance courses and computer literacy to technical students.',
        'Trained students on network troubleshooting, CPU assembly, and operating system diagnostics.'
      ],
      techStack: ['Hardware Maintenance', 'Networking', 'Technical Instruction'],
    },
    {
      company: 'SOFTWIFY',
      position: 'Software Engineering Intern (Lead Programmer)',
      type: 'WORK',
      period: '1st Jul 2025 - 31st Aug 2025',
      description: 'Lead programmer for client web applications including car rental and hospital management systems.',
      highlights: [
        'Served as lead programmer overseeing project delivery from inception to final deployment.',
        'Developed online car rental application with real-time vehicle booking and payment workflows.',
        'Built online hospital management system for patient records and appointment scheduling.'
      ],
      techStack: ['PHP', 'SQL', 'HTML/CSS', 'JavaScript', 'MySQL'],
    },
    {
      company: 'University Institute of Golf of Guinea',
      position: 'Bachelor of Technology in Computer Engineering',
      type: 'EDUCATION',
      period: '2025 - 2026',
      description: 'Final year Bachelor of Technology degree program specializing in Software Engineering and Computer Systems.',
      highlights: [
        'Specializing in Advanced Software Engineering, Computer Architecture, and Mobile Application Platforms.'
      ],
      techStack: ['Software Engineering', 'Go', 'C++', 'SQL'],
    },
    {
      company: 'University Institute of Golf of Guinea',
      position: 'Higher National Diploma (HND) - Computer Engineering',
      type: 'EDUCATION',
      period: '2023 - 2025',
      description: 'Completed Higher National Diploma (HND) in Computer Engineering option Software Engineering.',
      highlights: [
        'Graduated with HND Diploma in Software Engineering option.',
        'GPA: Lower Credit (2.69).'
      ],
      techStack: ['Software Engineering', 'C++', 'PHP', 'SQL', 'HTML/CSS'],
    },
  ];

  return (
    <AuroraBackground>
      <Navbar />
      <CommandPalette />

      <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-4">
            <Calendar className="w-4 h-4 text-emerald-400" />
            Tanwie Keron • Career Timeline
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Work Experience &amp; <span className="text-gradient-cyan">Education</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Professional timeline covering lead programmer roles at Softwify, informatique teaching at IFPSTA, software engineering at IUG, and academic achievements.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
          {experiences.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Bullet Node */}
              <div className={`absolute -left-[31px] sm:-left-[47px] top-0 w-8 h-8 rounded-full border flex items-center justify-center transition ${
                item.type === 'WORK'
                  ? 'bg-blue-950 border-blue-500 text-blue-400'
                  : 'bg-emerald-950 border-emerald-500 text-emerald-400'
              }`}>
                {item.type === 'WORK' ? <Briefcase className="w-4 h-4" /> : <GraduationCap className="w-4 h-4" />}
              </div>

              {/* Experience Card */}
              <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 bg-slate-900/60">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-md ${
                    item.type === 'WORK' ? 'bg-blue-500/20 text-blue-300' : 'bg-emerald-500/20 text-emerald-300'
                  }`}>
                    {item.period}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{item.company}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{item.position}</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">{item.description}</p>

                {/* Highlights Bullet List */}
                <div className="space-y-2 mb-6">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800">
                  {item.techStack.map((tech, i) => (
                    <span key={i} className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-400">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      <Footer />
    </AuroraBackground>
  );
}
