'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldCheck, BarChart3, FolderPlus, Inbox, Plus, Trash2, ArrowLeft, LogOut, Activity, RefreshCw, X, Send } from 'lucide-react';

interface ProjectItem {
  id: string;
  title: string;
  category: string;
  subCategory: string;
  views: number;
  published: boolean;
  createdAt: string;
}

interface MessageItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  content: string;
  createdAt: string;
}

interface EventItem {
  id: string;
  type: string;
  path: string;
  createdAt: string;
}

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'ANALYTICS' | 'PROJECTS' | 'MESSAGES'>('ANALYTICS');
  const [loading, setLoading] = useState(true);

  // Real Database State
  const [analytics, setAnalytics] = useState({
    totalVisitors: 0,
    projectViews: 0,
    resumeDownloads: 0,
    messagesCount: 0,
  });

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [recentEvents, setRecentEvents] = useState<EventItem[]>([]);

  // Modal State for New Project
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    category: 'SOFTWARE_ENGINEERING',
    subCategory: 'Distributed Systems',
    summary: '',
    techStack: 'TypeScript, Next.js, Node.js',
  });

  const fetchRealData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/analytics');
      const data = await res.json();
      if (data.success) {
        setAnalytics(data.analytics);
        setProjects(data.projects || []);
        setRecentEvents(data.recentEvents || []);
      }

      const msgRes = await fetch('/api/admin/messages');
      const msgData = await msgRes.json();
      if (msgData.success) {
        setMessages(msgData.messages || []);
      }
    } catch (err) {
      console.error('Failed to fetch admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRealData();
  }, []);

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project from the database?')) return;
    try {
      const res = await fetch(`/api/admin/projects?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setProjects(projects.filter((p) => p.id !== id));
        fetchRealData();
      }
    } catch (err) {
      console.error('Delete project failed:', err);
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProject),
      });

      if (res.ok) {
        setIsModalOpen(false);
        setNewProject({
          title: '',
          category: 'SOFTWARE_ENGINEERING',
          subCategory: 'Distributed Systems',
          summary: '',
          techStack: 'TypeScript, Next.js, Node.js',
        });
        fetchRealData();
      }
    } catch (err) {
      console.error('Failed to create project:', err);
    }
  };

  return (
    <div className="min-h-screen bg-[#030611] text-white p-4 sm:p-8">
      {/* Top Admin Header Bar */}
      <header className="max-w-7xl mx-auto glass-panel p-4 rounded-2xl border border-slate-800 bg-slate-950/80 mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-base text-white flex items-center gap-2">
              PMS Admin Console
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                LIVE DB
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-mono">Authenticated as Tanwie Keron (ADMIN)</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <button
            onClick={fetchRealData}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition"
            title="Refresh Database Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <Link href="/" className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white flex items-center gap-1.5 transition">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Site
          </Link>
          <Link href="/admin/login" className="px-3 py-1.5 rounded-lg bg-rose-600/20 border border-rose-500/30 text-rose-300 hover:bg-rose-600/30 flex items-center gap-1.5 transition">
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-800 pb-4">
          <button
            onClick={() => setActiveTab('ANALYTICS')}
            className={`px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-2 transition ${activeTab === 'ANALYTICS' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'}`}
          >
            <BarChart3 className="w-4 h-4" /> Real Analytics
          </button>
          <button
            onClick={() => setActiveTab('PROJECTS')}
            className={`px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-2 transition ${activeTab === 'PROJECTS' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'}`}
          >
            <FolderPlus className="w-4 h-4" /> Managed Projects ({projects.length})
          </button>
          <button
            onClick={() => setActiveTab('MESSAGES')}
            className={`px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-2 transition ${activeTab === 'MESSAGES' ? 'bg-blue-600 text-white' : 'bg-slate-900 text-slate-400 border border-slate-800'}`}
          >
            <Inbox className="w-4 h-4" /> Live Visitor Inbox ({messages.length})
          </button>
        </div>

        {/* Tab 1: Real Live Analytics */}
        {activeTab === 'ANALYTICS' && (
          <div className="space-y-8">
            {/* Real Counter Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass-card p-5 rounded-2xl border border-slate-800 bg-slate-900/60">
                <span className="block text-xs font-mono text-slate-400 mb-1">Total Page Visits</span>
                <span className="text-3xl font-extrabold text-blue-400 font-mono">{analytics.totalVisitors.toLocaleString()}</span>
                <span className="block text-[10px] text-slate-500 mt-1">Logged in AnalyticsEvent table</span>
              </div>
              <div className="glass-card p-5 rounded-2xl border border-slate-800 bg-slate-900/60">
                <span className="block text-xs font-mono text-slate-400 mb-1">Cumulative Project Views</span>
                <span className="text-3xl font-extrabold text-purple-400 font-mono">{analytics.projectViews.toLocaleString()}</span>
                <span className="block text-[10px] text-slate-500 mt-1">Sum of views column</span>
              </div>
              <div className="glass-card p-5 rounded-2xl border border-slate-800 bg-slate-900/60">
                <span className="block text-xs font-mono text-slate-400 mb-1">Resume Downloads</span>
                <span className="text-3xl font-extrabold text-cyan-400 font-mono">{analytics.resumeDownloads.toLocaleString()}</span>
                <span className="block text-[10px] text-slate-500 mt-1">Logged download hits</span>
              </div>
              <div className="glass-card p-5 rounded-2xl border border-slate-800 bg-slate-900/60">
                <span className="block text-xs font-mono text-slate-400 mb-1">Database Messages</span>
                <span className="text-3xl font-extrabold text-emerald-400 font-mono">{analytics.messagesCount}</span>
                <span className="block text-[10px] text-slate-500 mt-1">Total submissions in Message table</span>
              </div>
            </div>

            {/* Recent Live Events Stream */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-slate-950/80">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                Live Visitor Event Stream (Prisma Database Log)
              </h3>
              <div className="space-y-2 font-mono text-xs">
                {recentEvents.length === 0 ? (
                  <div className="text-slate-500 text-center py-4">No events logged yet. Visit pages to generate live events!</div>
                ) : (
                  recentEvents.map((evt) => (
                    <div key={evt.id} className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-cyan-400" />
                        <span className="text-cyan-300 font-bold">{evt.type}</span>
                        <span className="text-slate-400">{evt.path}</span>
                      </div>
                      <span className="text-[10px] text-slate-500">{new Date(evt.createdAt).toLocaleTimeString()}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Real Managed Projects */}
        {activeTab === 'PROJECTS' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-white">Database Managed Projects</h2>
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs flex items-center gap-2 shadow-lg transition"
              >
                <Plus className="w-4 h-4" /> Add Project to Database
              </button>
            </div>

            <div className="space-y-3">
              {projects.length === 0 ? (
                <div className="p-8 text-center text-xs text-slate-500">No projects found in database.</div>
              ) : (
                projects.map((p) => (
                  <div key={p.id} className="glass-card p-4 rounded-xl border border-slate-800 bg-slate-900/60 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${p.category === 'SOFTWARE_ENGINEERING' ? 'bg-blue-500/20 text-blue-300' : 'bg-purple-500/20 text-purple-300'}`}>
                          {p.category.replace('_', ' ')}
                        </span>
                        <h4 className="font-bold text-white text-sm">{p.title}</h4>
                      </div>
                      <span className="text-xs text-slate-400 font-mono">{p.subCategory} • {p.views || 0} Views</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button onClick={() => handleDeleteProject(p.id)} className="p-2 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-300 hover:bg-rose-900/60 transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Real Messages Inbox */}
        {activeTab === 'MESSAGES' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white mb-4">Live Database Contact Inbox</h2>
            {messages.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">No messages in database yet. Submit a message on `/contact` to see it arrive here live!</div>
            ) : (
              messages.map((m) => (
                <div key={m.id} className="glass-card p-5 rounded-2xl border border-slate-800 bg-slate-900/60">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-bold text-white text-sm">{m.name} ({m.email})</h4>
                      <span className="text-xs font-mono text-cyan-400">{m.subject}</span>
                    </div>
                    <span className="text-xs font-mono text-slate-500">{new Date(m.createdAt).toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800">{m.content}</p>
                </div>
              ))
            )}
          </div>
        )}
      </main>

      {/* Modal: Create New Project in Prisma Database */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg glass-panel p-6 rounded-3xl border border-slate-700 bg-slate-950">
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
              <h3 className="text-lg font-bold text-white">Create New Project in Database</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1">Project Title</label>
                <input
                  type="text"
                  required
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  placeholder="e.g. Distributed KV Store Engine"
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Track Category</label>
                <select
                  value={newProject.category}
                  onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="SOFTWARE_ENGINEERING">Software Engineering</option>
                  <option value="DATA_SCIENCE">Data Science</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Sub-Category</label>
                <input
                  type="text"
                  value={newProject.subCategory}
                  onChange={(e) => setNewProject({ ...newProject, subCategory: e.target.value })}
                  placeholder="e.g. Distributed Systems / Computer Vision"
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Summary Description</label>
                <textarea
                  required
                  rows={3}
                  value={newProject.summary}
                  onChange={(e) => setNewProject({ ...newProject, summary: e.target.value })}
                  placeholder="Project summary..."
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1">Tech Stack (comma-separated)</label>
                <input
                  type="text"
                  value={newProject.techStack}
                  onChange={(e) => setNewProject({ ...newProject, techStack: e.target.value })}
                  className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold flex items-center justify-center gap-2 mt-4"
              >
                <Send className="w-4 h-4" /> Save Project to Database
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
