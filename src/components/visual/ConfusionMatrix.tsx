'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface ConfusionMatrixProps {
  matrix: number[][]; // 2x2 matrix [[TP, FN], [FP, TN]]
  accuracy?: number;
  f1Score?: number;
  precision?: number;
  recall?: number;
}

export const ConfusionMatrix = ({ matrix, accuracy = 94.6, f1Score = 0.932, precision = 0.941, recall = 0.924 }: ConfusionMatrixProps) => {
  const [tp, fn] = matrix[0] || [4820, 180];
  const [fp, tn] = matrix[1] || [220, 4780];
  const total = tp + fn + fp + tn;

  return (
    <div className="glass-panel p-6 rounded-2xl border border-cyan-500/20 bg-slate-900/60 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            Model Confusion Matrix & Metrics
          </h3>
          <p className="text-xs text-slate-400">Binary classification prediction distribution across test set</p>
        </div>
        <span className="px-3 py-1 text-xs font-mono rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
          Total Samples: {total.toLocaleString()}
        </span>
      </div>

      {/* Grid Matrix */}
      <div className="grid grid-cols-2 gap-3 mb-6 font-mono text-sm">
        {/* TP */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/40 flex flex-col justify-between">
          <span className="text-xs text-cyan-300 font-sans uppercase tracking-wider font-semibold">True Positive (TP)</span>
          <div className="my-2">
            <span className="text-2xl font-black text-cyan-400">{tp.toLocaleString()}</span>
            <span className="text-xs text-cyan-500/80 ml-2">({((tp / total) * 100).toFixed(1)}%)</span>
          </div>
          <span className="text-[10px] text-slate-400 font-sans">Predicted Positive & Actual Positive</span>
        </motion.div>

        {/* FN */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }} className="p-4 rounded-xl bg-slate-800/40 border border-slate-700 flex flex-col justify-between">
          <span className="text-xs text-slate-400 font-sans uppercase tracking-wider font-semibold">False Negative (FN)</span>
          <div className="my-2">
            <span className="text-2xl font-bold text-rose-400">{fn.toLocaleString()}</span>
            <span className="text-xs text-rose-500/80 ml-2">({((fn / total) * 100).toFixed(1)}%)</span>
          </div>
          <span className="text-[10px] text-slate-400 font-sans">Predicted Negative but Actual Positive</span>
        </motion.div>

        {/* FP */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="p-4 rounded-xl bg-slate-800/40 border border-slate-700 flex flex-col justify-between">
          <span className="text-xs text-slate-400 font-sans uppercase tracking-wider font-semibold">False Positive (FP)</span>
          <div className="my-2">
            <span className="text-2xl font-bold text-amber-400">{fp.toLocaleString()}</span>
            <span className="text-xs text-amber-500/80 ml-2">({((fp / total) * 100).toFixed(1)}%)</span>
          </div>
          <span className="text-[10px] text-slate-400 font-sans">Predicted Positive but Actual Negative</span>
        </motion.div>

        {/* TN */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/40 flex flex-col justify-between">
          <span className="text-xs text-cyan-300 font-sans uppercase tracking-wider font-semibold">True Negative (TN)</span>
          <div className="my-2">
            <span className="text-2xl font-black text-cyan-400">{tn.toLocaleString()}</span>
            <span className="text-xs text-cyan-500/80 ml-2">({((tn / total) * 100).toFixed(1)}%)</span>
          </div>
          <span className="text-[10px] text-slate-400 font-sans">Predicted Negative & Actual Negative</span>
        </motion.div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-4 gap-2 text-center pt-3 border-t border-slate-800">
        <div className="p-2 rounded-lg bg-slate-800/30">
          <span className="block text-[10px] text-slate-400 uppercase">Accuracy</span>
          <span className="text-sm font-bold text-cyan-300">{accuracy}%</span>
        </div>
        <div className="p-2 rounded-lg bg-slate-800/30">
          <span className="block text-[10px] text-slate-400 uppercase">F1 Score</span>
          <span className="text-sm font-bold text-purple-300">{f1Score}</span>
        </div>
        <div className="p-2 rounded-lg bg-slate-800/30">
          <span className="block text-[10px] text-slate-400 uppercase">Precision</span>
          <span className="text-sm font-bold text-emerald-300">{precision}</span>
        </div>
        <div className="p-2 rounded-lg bg-slate-800/30">
          <span className="block text-[10px] text-slate-400 uppercase">Recall</span>
          <span className="text-sm font-bold text-blue-300">{recall}</span>
        </div>
      </div>
    </div>
  );
};
