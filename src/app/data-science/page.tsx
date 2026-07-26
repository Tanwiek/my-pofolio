'use client';

import React, { useState } from 'react';
import { AuroraBackground } from '@/components/visual/AuroraBackground';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { ConfusionMatrix } from '@/components/visual/ConfusionMatrix';
import { AccuracyGauge } from '@/components/visual/AccuracyGauge';
import { motion } from 'framer-motion';
import { Brain, Cpu, Activity, ExternalLink, Github, BookOpen, Sparkles, ArrowRight, Layers } from 'lucide-react';
import Link from 'next/link';

export default function DataScienceTrackPage() {
  const [filter, setFilter] = useState('ALL');

  const categories = ['ALL', 'Deep Learning & NLP', 'Computer Vision', 'Machine Learning'];

  const dsProjects = [
    {
      slug: 'bio-synth-llm',
      title: 'BioSynth: Fine-Tuned Bio-Molecular Transformer',
      subCategory: 'Deep Learning & NLP',
      summary: '13B domain-specific transformer model predicting target binding affinities (pKd/IC50) for candidate molecules with 94.6% validation accuracy.',
      techStack: ['PyTorch', 'Transformers', 'CUDA', 'FlashAttention-2', 'Weights & Biases', 'RDKit'],
      accuracy: 94.6,
      f1Score: 0.932,
      precision: 0.941,
      recall: 0.924,
      matrix: [
        [4820, 180],
        [220, 4780]
      ],
      kaggleUrl: 'https://kaggle.com/alexvance/biosynth-benchmark',
      githubUrl: 'https://github.com/alexvance-dev/biosynth',
    },
    {
      slug: 'neural-vision-ocr',
      title: 'NeuroVision: Multi-Modal Document Extraction',
      subCategory: 'Computer Vision',
      summary: 'LayoutLMv3 computer vision pipeline processing 500k daily document scans with 99.1% precision and sub-50ms latency.',
      techStack: ['Python', 'PyTorch', 'OpenCV', 'LayoutLMv3', 'FastAPI', 'ONNX Runtime'],
      accuracy: 99.1,
      f1Score: 0.988,
      precision: 0.991,
      recall: 0.985,
      matrix: [
        [9910, 90],
        [110, 9890]
      ],
      githubUrl: 'https://github.com/alexvance-dev/neuro-vision',
    },
  ];

  const filteredDs = dsProjects.filter(
    (p) => filter === 'ALL' || p.subCategory.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <AuroraBackground>
      <Navbar />
      <CommandPalette />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        {/* Track Hero */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono mb-4">
            <Brain className="w-4 h-4 text-purple-400" />
            Data Science &amp; Machine Intelligence Track
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Predictive Analytics, LLM Fine-Tuning &amp; <span className="text-gradient-purple">Computer Vision</span>
          </h1>
          <p className="text-slate-300 max-w-3xl text-sm sm:text-base leading-relaxed">
            Developing production machine learning pipelines, fine-tuned domain transformers, bio-molecular target models, and real-time inference optimization.
          </p>

          {/* Metric Badges Header */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <AccuracyGauge value={94.6} title="Target Binding Accuracy" subtitle="13B BioSynth Transformer" color="purple" />
            <AccuracyGauge value={99.1} title="Extraction Precision" subtitle="NeuroVision LayoutLMv3" color="cyan" />
            <AccuracyGauge value={98.4} title="ROC-AUC Performance" subtitle="Cross-validation Benchmark" color="emerald" />
            <AccuracyGauge value={92.4} title="Recall Score" subtitle="Sensitivity Threshold" color="blue" />
          </div>
        </div>

        {/* Featured Live Model Confusion Matrix Section */}
        <section className="mb-20">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-400" />
              Featured Model Evaluation &amp; Confusion Matrix
            </h2>
            <span className="text-xs text-slate-400 font-mono">Validation Test Set Metrics</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <ConfusionMatrix
              matrix={dsProjects[0].matrix}
              accuracy={dsProjects[0].accuracy}
              f1Score={dsProjects[0].f1Score}
              precision={dsProjects[0].precision}
              recall={dsProjects[0].recall}
            />

            <div className="glass-panel p-6 rounded-2xl border border-purple-500/20 bg-slate-900/60 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-purple-300 mb-2">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                  Model Feature Importance &amp; Weight Distribution
                </div>
                <h3 className="text-lg font-bold text-white mb-4">BioSynth Target Affinity Predictor</h3>

                <div className="space-y-3 font-mono text-xs mb-6">
                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>Binding Pocket Hydrophobicity</span>
                      <span className="text-purple-400 font-bold">34.0%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full" style={{ width: '34%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>Hydrogen Bond Donors / Acceptors</span>
                      <span className="text-cyan-400 font-bold">26.0%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full bg-cyan-500 rounded-full" style={{ width: '26%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>SMILES Token Position Encoding</span>
                      <span className="text-emerald-400 font-bold">21.0%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: '21%' }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-300 mb-1">
                      <span>Electrostatic Surface Potential</span>
                      <span className="text-blue-400 font-bold">19.0%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: '19%' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-500/20 text-xs text-purple-200">
                💡 Model trained across 32 x NVIDIA A100 GPUs using FP16 mixed precision with FlashAttention-2.
              </div>
            </div>
          </div>
        </section>

        {/* Data Science Projects Showcase */}
        <section className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-purple-400" />
                Data Science &amp; AI Projects
              </h2>
              <p className="text-xs text-slate-400">Filter by machine learning domain or model type</p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition ${
                    filter === cat
                      ? 'bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.4)]'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredDs.map((project) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                className="glass-card p-6 rounded-2xl border border-purple-500/20 bg-slate-900/60 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-300 border border-purple-500/30">
                      {project.subCategory}
                    </span>
                    <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                      Val Acc: {project.accuracy}%
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 hover:text-purple-300 transition">
                    <Link href={`/data-science/projects/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed mb-6">
                    {project.summary}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800/80 text-xs">
                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white flex items-center gap-1 font-mono transition"
                    >
                      <Github className="w-3.5 h-3.5 text-purple-400" />
                      Code
                    </a>
                    {project.kaggleUrl && (
                      <a
                        href={project.kaggleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-white flex items-center gap-1 font-mono transition"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                        Kaggle Notebook
                      </a>
                    )}
                  </div>

                  <Link
                    href={`/data-science/projects/${project.slug}`}
                    className="text-purple-400 hover:text-purple-300 font-semibold flex items-center gap-1 transition"
                  >
                    View Model Card
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </AuroraBackground>
  );
}
