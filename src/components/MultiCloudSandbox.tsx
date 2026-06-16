/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { initialArchitectureNodes } from '../data';
import { ArchitectureNode } from '../types';
import { Network, Server, Database, ShieldAlert, Cpu, Heart, Check, Zap, Play, HelpCircle } from 'lucide-react';

export default function MultiCloudSandbox() {
  const [nodes, setNodes] = useState<ArchitectureNode[]>(initialArchitectureNodes);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('dns-cloudflare');
  const [chaosActive, setChaosActive] = useState<boolean>(false);
  const [sandboxLogs, setSandboxLogs] = useState<string[]>([
    'Sandbox system initiated. Global multi-cloud state: HEALTHY.',
    'Weighted traffic ratio: AWS US-East (50%) | GCP West-Europe (50%).'
  ]);

  const activeNode = nodes.find(n => n.id === selectedNodeId) || nodes[0];

  const triggerChaosMock = () => {
    if (chaosActive) {
      // Restore system
      setNodes(initialArchitectureNodes);
      setChaosActive(false);
      setSandboxLogs(prev => [
        `[${new Date().toLocaleTimeString()}] Chaos solved! Re-establishing AWS US-East routes...`,
        `[${new Date().toLocaleTimeString()}] Restored AWS Application Load Balancer sync.`,
        `[${new Date().toLocaleTimeString()}] AWS EKS nodes joined cluster safely and passed health tests.`,
        `[${new Date().toLocaleTimeString()}] System state nominal. Rebalanced weights back to 50/50.`
      ]);
    } else {
      // Break AWS EKS Node & ALB
      setNodes(prev => prev.map(node => {
        if (node.id === 'aws-compute') {
          return { ...node, health: 'critical', metrics: { cpu: 99, memory: 95, network: '0 KB/s' } };
        }
        if (node.id === 'aws-ingress') {
          return { ...node, health: 'degraded', metrics: { cpu: 8, memory: 12, network: '45 KB/s' } };
        }
        if (node.id === 'dns-cloudflare') {
          return { ...node, metrics: { ...node.metrics, network: '4.8 GB/s (AWS routing disabled)' } };
        }
        if (node.id === 'gcp-compute') {
          return { 
            ...node, 
            health: 'healthy', 
            metrics: { cpu: 82, memory: 75, network: '3.7 GB/s (Autoscaled)' } 
          };
        }
        return node;
      }));
      setChaosActive(true);
      setSandboxLogs(prev => [
        `[${new Date().toLocaleTimeString()}] 🔥 CRITICAL: Injecting high latency chaos on aws-production-east...`,
        `[${new Date().toLocaleTimeString()}] [PROACTIVE HEAL] Cloudflare DNS detected failure in US-East subnet heartbeat!`,
        `[${new Date().toLocaleTimeString()}] [PROACTIVE HEAL] Isolating AWS US-East Availability Zones from anycast maps.`,
        `[${new Date().toLocaleTimeString()}] Weighted traffic ratio updated: AWS (0%) | GCP GKE (100%).`,
        `[${new Date().toLocaleTimeString()}] [AUTOSCALER] GCP GKE triggered pod expansion quota [+4 replicas expanded]`,
        `[${new Date().toLocaleTimeString()}] CockroachDB reports: Zero records corrupted. GCP replica safely acquired master lock.`
      ]);
    }
  };

  return (
    <div id="failover" className="my-10 bg-[#0e121a]/60 border border-slate-800/80 rounded-2xl p-6 relative overflow-hidden backdrop-blur-sm">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-to-br from-blue-600/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>

      {/* Header section of the component */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-850">
        <div>
          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
            Resilience Evaluation Arena
          </span>
          <h2 className="text-2xl mt-4 font-bold font-display tracking-tight text-white flex items-center gap-2">
            <Network className="h-6 w-6 text-blue-500 animate-pulse" />
            High Availability Multi-Cloud Sandbox
          </h2>
          <p className="text-sm text-slate-400 mt-1.5 max-w-xl">
            Simulate regional cloud outages to check how Kaushal's automated failover and geo-DNS steering systems protect user transaction flows.
          </p>
        </div>

        <div>
          <button 
            onClick={triggerChaosMock}
            className={`px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full font-display flex items-center gap-2.5 shadow-lg transition-all ${
              chaosActive 
                ? 'bg-rose-600 hover:bg-rose-500 text-white border border-rose-500 shadow-rose-950/20' 
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-950/20'
            }`}
          >
            <ShieldAlert className={`h-4.5 w-4.5 ${chaosActive ? 'animate-bounce' : 'animate-pulse'}`} />
            {chaosActive ? 'Restore AWS System State' : 'Simulate AWS Regional Failure (Chaos Test)'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left column - Visual Network Flow Container */}
        <div className="lg:col-span-7 flex flex-col justify-start bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 relative min-h-[380px]">
          <div className="absolute top-3 right-3 flex items-center gap-2 text-[10px] font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
            <span className={`inline-block h-1.5 w-1.5 rounded-full ${chaosActive ? 'bg-amber-400 animate-ping' : 'bg-emerald-400 animate-pulse'}`}></span>
            {chaosActive ? 'DEMAND WEIGHT SHIFTED' : 'BALANCED LOAD MAP'}
          </div>

          <h3 className="text-xs font-mono text-slate-400 font-semibold mb-6 flex items-center gap-1.5">
            <span>LIVE TRAFFIC TOPOLOGY DIAGRAM</span>
            <span className="flex-1 border-t border-slate-900"></span>
          </h3>

          <div className="flex flex-col gap-6 items-center w-full relative">
            
            {/* Row 1: Global Edge Entry Node */}
            <div className="w-full max-w-xs flex justify-center z-10">
              {nodes.filter(n => n.type === 'dns').map(node => (
                <button
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`w-full p-3 rounded-xl border text-left transition-all ${
                    selectedNodeId === node.id 
                      ? 'bg-blue-950/35 border-blue-550 shadow-md ring-1 ring-blue-500/20' 
                      : 'bg-slate-900/90 border-slate-800/80 hover:border-slate-705'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-xs font-mono text-slate-500 font-semibold">GLOBAL EDGE ENTRY</span>
                    <span className="text-[9px] uppercase px-1.5 bg-blue-950/80 text-blue-300 rounded font-mono border border-blue-800/60">
                      Weighted DNS
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-200 mt-1 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse"></span>
                    {node.name}
                  </h4>
                </button>
              ))}
            </div>

            {/* In-Between connecting lines visual representation */}
            <div className="w-full flex justify-between max-w-lg mt-1 select-none">
              <span className="text-[10px] font-mono text-slate-500 ml-4">Weight: {chaosActive ? '0%' : '50%'}</span>
              <span className="text-[10px] font-mono text-slate-500 mr-4">Weight: {chaosActive ? '100%' : '50%'}</span>
            </div>

            {/* Rows of cloud nodes (AWS side-by-side with GCP) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-xl z-10">
              
              {/* Left Column - AWS Infrastructure Stack */}
              <div className="space-y-4 relative border-r md:border-r-0 border-slate-800/20 pr-0 md:pr-1">
                <div className="text-[10px] font-mono text-slate-500 text-center uppercase tracking-wide py-1 bg-slate-900 border border-slate-800/50 rounded-lg">
                  AWS Multi-AZ Subnet
                </div>

                {nodes.filter(n => n.platform === 'aws').map(node => (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`w-full p-3 rounded-xl border text-left transition-all ${
                      selectedNodeId === node.id 
                        ? 'bg-blue-950/35 border-blue-550 shadow-md ring-1 ring-blue-500/20' 
                        : 'bg-slate-900/90 border-slate-800/80 hover:border-slate-705'
                    } ${
                      node.health === 'critical' ? 'border-rose-900 bg-rose-950/10 ring-1 ring-rose-500/25' : ''
                    } ${
                      node.health === 'degraded' ? 'border-amber-900 bg-amber-950/10' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[9px] font-mono text-amber-400 font-semibold uppercase">
                        {node.type === 'ingress' ? 'Gateway' : 'Compute'}
                      </span>
                      <span className={`text-[9px] uppercase px-1.5 rounded font-mono ${
                        node.health === 'healthy' 
                          ? 'bg-emerald-950/60 text-emerald-400' 
                          : node.health === 'degraded'
                          ? 'bg-amber-950/80 text-amber-400 animate-pulse'
                          : 'bg-rose-950/80 text-rose-400 animate-ping'
                      }`}>
                        {node.health === 'healthy' ? 'ONLINE' : node.health === 'degraded' ? 'SPIKE' : 'FAILED'}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-slate-200 mt-1 flex items-center gap-1.5">
                      {node.name}
                    </h4>
                  </button>
                ))}
              </div>

              {/* Right Column - GCP Infrastructure Stack */}
              <div className="space-y-4">
                <div className="text-[10px] font-mono text-slate-500 text-center uppercase tracking-wide py-1 bg-slate-900 border border-slate-800/50 rounded-lg">
                  GCP Autonomous Subnet
                </div>

                {nodes.filter(n => n.platform === 'gcp').map(node => (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`w-full p-3 rounded-xl border text-left transition-all ${
                      selectedNodeId === node.id 
                        ? 'bg-blue-950/35 border-blue-550 shadow-md ring-1 ring-blue-500/20' 
                        : 'bg-slate-900/90 border-slate-800/80 hover:border-slate-705'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[9px] font-mono text-blue-400 font-semibold uppercase">
                        {node.type === 'ingress' ? 'WAF Forward' : 'GKE Cluster'}
                      </span>
                      <span className="text-[9px] uppercase px-1.5 bg-emerald-950/60 text-emerald-400 rounded font-mono">
                        ONLINE
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-slate-200 mt-1 flex items-center gap-1.5">
                      {node.name}
                    </h4>
                  </button>
                ))}
              </div>

            </div>

            {/* Bottom Row: Unified Distributed Storage Layer */}
            <div className="w-full max-w-sm flex justify-center z-10 mt-2">
              {nodes.filter(n => n.type === 'database').map(node => (
                <button
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                    selectedNodeId === node.id 
                      ? 'bg-blue-950/35 border-blue-550 shadow-md ring-1 ring-blue-500/20' 
                      : 'bg-slate-900/90 border-slate-800/80 hover:border-slate-705'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[9px] font-mono text-blue-400 font-semibold tracking-wider">BRIDGED DATA STORE</span>
                    <span className="text-[9px] uppercase px-1.5 bg-blue-950/80 text-blue-400 rounded font-mono border border-blue-800/40">
                      ACTIVE-ACTIVE SYNC
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-slate-200 mt-1 flex items-center gap-2">
                    <Database className="h-4.5 w-4.5 text-blue-500" />
                    {node.name}
                  </h4>
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Right column - Deep inspect panels */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          
          <div className="bg-[#0e121a]/85 rounded-2xl border border-slate-800 p-5 flex-grow">
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 font-bold mb-4 flex items-center gap-1.5">
              <span>NODE TELEMETRY METRICS</span>
              <span className="flex-1 border-t border-slate-850"></span>
            </h3>

            {/* active Node Meta specs */}
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-lg font-bold font-display text-white">{activeNode.name}</h4>
                  <p className="text-xs text-blue-400 font-mono uppercase mt-0.5">{activeNode.type} layer • {activeNode.platform.toUpperCase()}</p>
                </div>
                <div className={`px-2.5 py-1 rounded-full text-[10px] font-mono uppercase font-bold tracking-wider ${
                  activeNode.health === 'healthy' 
                    ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-900/60' 
                    : activeNode.health === 'degraded'
                    ? 'bg-amber-950/80 text-amber-400 border border-amber-900/60'
                    : 'bg-rose-950/80 text-rose-400 border border-rose-900/60 animate-pulse'
                }`}>
                  {activeNode.health}
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/90 p-3 rounded-xl border border-slate-900">
                {activeNode.details}
              </p>

              {/* Node statistics */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="bg-slate-900/80 border border-slate-850 p-2.5 rounded-xl text-center">
                  <span className="text-[10px] font-mono text-slate-500 block">CPU LOAD</span>
                  <span className={`text-sm font-semibold font-mono ${
                    activeNode.metrics.cpu > 80 ? 'text-rose-400' : 'text-slate-100'
                  }`}>{activeNode.metrics.cpu}%</span>
                </div>
                <div className="bg-slate-900/80 border border-slate-850 p-2.5 rounded-xl text-center">
                  <span className="text-[10px] font-mono text-slate-500 block">MEM USAGE</span>
                  <span className="text-sm font-semibold font-mono text-slate-100">{activeNode.metrics.memory}%</span>
                </div>
                <div className="bg-slate-900/80 border border-slate-850 p-2.5 rounded-xl text-center">
                  <span className="text-[10px] font-mono text-slate-500 block">NETWORK</span>
                  <span className="text-xs font-semibold font-mono text-blue-300 truncate block mt-0.5">{activeNode.metrics.network}</span>
                </div>
              </div>

              {/* Code Panel (Terraform file reference) */}
              <div className="space-y-1.5 mt-2">
                <label className="text-[10px] font-mono text-slate-500 uppercase font-bold block">
                  IaC SOURCE CODE BLUEPRINT (TERRAFORM)
                </label>
                <div className="relative rounded-lg overflow-hidden bg-slate-900 border border-slate-800 text-[10px] p-3 font-mono text-slate-300 leading-normal max-h-[170px] overflow-y-auto">
                  <pre className="whitespace-pre-wrap">{activeNode.terraformHcl}</pre>
                </div>
              </div>
            </div>
          </div>

          {/* Infrastructure failover logging telemetry */}
          <div className="bg-[#0e121a]/85 rounded-2xl border border-slate-800 p-4 h-[120px] overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-slate-900 pb-1.5 mb-1.5">
              <span className="text-[10px] font-mono font-bold text-slate-400">AUTOMATED SELF-HEALING INCIDENTS LOG</span>
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-ping"></span>
            </div>
            <div className="flex-1 overflow-y-auto text-[10px] font-mono text-slate-400 space-y-1 pr-1.5">
              {sandboxLogs.slice().reverse().map((log, index) => (
                <div key={index} className="flex gap-2.5 items-start">
                  <span className="text-slate-600 shrink-0">▶</span>
                  <span className={log.includes('CRITICAL') ? 'text-rose-400' : log.includes('PROACTIVE') ? 'text-amber-400 font-semibold' : 'text-slate-300'}>{log}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
