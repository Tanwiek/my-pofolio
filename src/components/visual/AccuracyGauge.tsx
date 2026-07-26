'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface AccuracyGaugeProps {
  value: number; // 0 - 100
  title: string;
  subtitle?: string;
  color?: 'blue' | 'purple' | 'cyan' | 'emerald';
}

export const AccuracyGauge = ({ value, title, subtitle, color = 'cyan' }: AccuracyGaugeProps) => {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  const colorMap = {
    blue: { stroke: '#3b82f6', text: 'text-blue-400', glow: 'rgba(59, 130, 246, 0.4)' },
    purple: { stroke: '#9333ea', text: 'text-purple-400', glow: 'rgba(147, 51, 234, 0.4)' },
    cyan: { stroke: '#06b6d4', text: 'text-cyan-400', glow: 'rgba(6, 182, 212, 0.4)' },
    emerald: { stroke: '#10b981', text: 'text-emerald-400', glow: 'rgba(16, 185, 129, 0.4)' },
  };

  const selectedColor = colorMap[color];

  return (
    <div className="glass-card p-5 rounded-2xl flex items-center gap-4 border border-slate-800">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            className="stroke-slate-800 fill-none"
            strokeWidth="8"
          />
          <motion.circle
            cx="50"
            cy="50"
            r={radius}
            className="fill-none"
            stroke={selectedColor.stroke}
            strokeWidth="8"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${selectedColor.glow})` }}
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className={`text-xl font-extrabold ${selectedColor.text}`}>{value}%</span>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-bold text-white">{title}</h4>
        {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
      </div>
    </div>
  );
};
