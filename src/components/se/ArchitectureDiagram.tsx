'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Server, Cpu, Database, Network, ShieldCheck, ArrowRight, Layers } from 'lucide-react';

interface ArchitectureDiagramProps {
  diagramText?: string;
  title?: string;
}

export const ArchitectureDiagram = ({ title = 'System Architecture & Data Topology' }: ArchitectureDiagramProps) => {
  const [activeNode, setActiveNode] = useState<string | null>('raft');

  const nodes = [
    { id: 'gateway', name: 'API Gateway & Ingress', type: 'Gateway', icon: Network, desc: 'TLS termination, rate limiting, and gRPC payload validation.' },
    { id: 'mesh', name: 'Event Stream Mesh', type: 'Router', icon: Server, desc: 'Zero-allocation ring buffer routing to target worker nodes.' },
    { id: 'raft', name: 'Raft Consensus Cluster', type: 'Consensus Engine', icon: Cpu, desc: 'Strict Leader/Replica state machine with dynamic quorum checks.' },
    { id: 'db', name: 'NVMe Append Log (RocksDB)', type: 'Persistence Layer', icon: Database, desc: 'High-speed immutable log storage with SSTable compaction.' },
    { id: 'auth', name: 'Zero-Trust Auth Layer', type: 'Security Guard', icon: ShieldCheck, desc: 'mTLS certificate verification & JWT token validation.' }
  ];

  return (
    <div className="glass-panel p-6 rounded-2xl border border-blue-500/20 bg-slate-950/70">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-blue-400" />
          {title}
        </h3>
        <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/30">
          Interactive Node Explorer
        </span>
      </div>

      {/* Nodes Map */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-6">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          const isSelected = activeNode === node.id;

          return (
            <React.Fragment key={node.id}>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveNode(node.id)}
                className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-all ${
                  isSelected
                    ? 'bg-blue-600/20 border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                    : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-blue-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">0{index + 1}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-mono text-blue-400 uppercase">{node.type}</span>
                  <h4 className="text-xs font-bold text-white mt-0.5 line-clamp-1">{node.name}</h4>
                </div>
              </motion.button>

              {index < nodes.length - 1 && (
                <div className="hidden md:flex items-center justify-center text-slate-600">
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Node Detail Box */}
      {activeNode && (
        <motion.div
          key={activeNode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 text-sm"
        >
          {(() => {
            const current = nodes.find((n) => n.id === activeNode);
            if (!current) return null;
            return (
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300">
                    {current.type}
                  </span>
                  <h5 className="font-bold text-white">{current.name}</h5>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">{current.desc}</p>
              </div>
            );
          })()}
        </motion.div>
      )}
    </div>
  );
};
