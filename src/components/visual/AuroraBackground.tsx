'use client';

import React from 'react';

export const AuroraBackground = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative min-h-screen bg-[#030611] text-slate-100 overflow-hidden">
      {/* Dynamic Aurora Glow Orbs */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] animate-pulse-glow" />
      <div className="pointer-events-none absolute top-1/3 -right-40 w-[30rem] h-[30rem] bg-purple-600/15 rounded-full blur-[140px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
      <div className="pointer-events-none absolute -bottom-40 left-1/4 w-[36rem] h-[36rem] bg-cyan-500/15 rounded-full blur-[160px] animate-pulse-glow" style={{ animationDelay: '4s' }} />

      {/* Subtle Grid Overlay */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-[0.03]" 
        style={{ 
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 0)`, 
          backgroundSize: '32px 32px' 
        }} 
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
};
