'use client';

import React, { use } from 'react';
import { AuroraBackground } from '@/components/visual/AuroraBackground';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/navigation/Footer';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { CodeSnippetViewer } from '@/components/se/CodeSnippetViewer';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const isRust = slug.includes('rust');

  return (
    <AuroraBackground>
      <Navbar />
      <CommandPalette />

      <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white mb-8 transition">
          <ArrowLeft className="w-4 h-4" /> Back to Articles
        </Link>

        <article className="glass-panel p-8 rounded-3xl border border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-3 text-xs font-mono text-slate-400 mb-4">
            <span className="text-blue-400 font-bold px-2.5 py-1 rounded bg-blue-500/10 border border-blue-500/30">
              {isRust ? 'Software Engineering' : 'Data Science'}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> 8 min read</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> July 2026</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-6 leading-tight">
            {isRust
              ? 'Building Lock-Free Ring Buffers for High-Frequency Streaming in Rust'
              : 'Optimizing 13B Transformer Inference with FlashAttention-2 & Quantization'}
          </h1>

          <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed mb-8">
            <p className="text-base text-slate-200 leading-relaxed mb-6 font-medium">
              When scaling streaming infrastructure to millions of messages per second, traditional mutex locks introduce thread contention and context-switching overheads.
            </p>

            <h3 className="text-lg font-bold text-white mb-3">Key Technical Innovations</h3>
            <ul className="list-disc pl-5 space-y-2 mb-6 text-slate-300">
              <li>Atomic Compare-And-Swap (CAS) instructions avoiding kernel lock acquisition.</li>
              <li>Cache-line alignment to eliminate false sharing between concurrent thread pointers.</li>
              <li>Off-heap slab memory allocation strategy guaranteeing bounded GC pauses.</li>
            </ul>
          </div>

          {/* Code Example */}
          <div className="mb-8">
            <CodeSnippetViewer
              code={isRust ? `use std::sync::atomic::{AtomicUsize, Ordering};\n\npub struct RingBuffer<T, const N: usize> {\n    buffer: [UnsafeCell<MaybeUninit<T>>; N],\n    head: AtomicUsize,\n    tail: AtomicUsize,\n}` : `import torch\nimport torch.nn as nn\nfrom flash_attn import flash_attn_qkvpacked_func\n\n# FlashAttention-2 forward pass\noutput = flash_attn_qkvpacked_func(qkv, causal=True)`}
              language={isRust ? 'rust' : 'python'}
              filename={isRust ? 'lock_free_ring.rs' : 'flash_attention.py'}
            />
          </div>
        </article>
      </main>

      <Footer />
    </AuroraBackground>
  );
}
