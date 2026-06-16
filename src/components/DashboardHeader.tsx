/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Cloud, Radio, Cpu, Network, Clock, ShieldCheck, Database } from 'lucide-react';

export default function DashboardHeader() {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [latency, setLatency] = useState<number>(34);
  const [clusterHealth, setClusterHealth] = useState<'nominal' | 'optimizing'>('nominal');

  useEffect(() => {
    // Live Clock Update
    const updateTime = () => {
      const now = new Date();
      // Format to ISO with slight timezone indicator or UTC for DevOps vibe
      setCurrentTime(now.getUTCFullYear() + '-' + 
                     String(now.getUTCMonth() + 1).padStart(2, '0') + '-' + 
                     String(now.getUTCDate()).padStart(2, '0') + ' ' + 
                     String(now.getUTCHours()).padStart(2, '0') + ':' + 
                     String(now.getUTCMinutes()).padStart(2, '0') + ':' + 
                     String(now.getUTCSeconds()).padStart(2, '0') + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Simulate active network jitter
    const latencyInterval = setInterval(() => {
      setLatency(prev => {
        const jitter = Math.floor(Math.random() * 9) - 4;
        const next = prev + jitter;
        return next < 15 ? 15 : next > 60 ? 40 : next;
      });
    }, 3000);
    return () => clearInterval(latencyInterval);
  }, []);

  return (
    <header className="border-b border-slate-800/55 bg-[#0A0D12]/90 backdrop-blur-md sticky top-0 z-40">
      {/* Top micro status bar */}
      <div className="bg-[#0e121a]/85 border-b border-slate-900/60 px-4 py-1.5 text-xs text-slate-400 font-mono hidden sm:flex justify-between items-center z-50">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            PROD BACKBONE: ONLINE
          </span>
          <span className="text-slate-600">|</span>
          <span className="flex items-center gap-1">
            <Network className="h-3 w-3 text-blue-400" />
            ANYCAST GATEWAY: <strong className="text-slate-300">glb-prod-edge.kaushal.cloud</strong>
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3 w-3 text-emerald-400" />
            SYSTEM TIME: <span className="text-slate-200">{currentTime}</span>
          </span>
          <span className="bg-[#161b24] px-2 py-0.5 rounded border border-slate-800 text-blue-400 text-[10px]">
            LATENCY: {latency}ms
          </span>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-tr from-blue-600 via-indigo-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-900/40">
              <Cloud className="h-5.5 w-5.5 text-white animate-pulse" />
            </div>
            <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 border-2 border-[#0A0D12]"></div>
          </div>
          <div>
            <h1 className="text-lg font-bold font-display tracking-tight text-white flex items-center gap-1.5">
              Kaushal Karma
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 bg-blue-950/80 text-blue-300 rounded border border-blue-800/80">
                L8-ARCHITECT
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-mono">Principal DevOps & Lead Multi-Cloud Specialist</p>
          </div>
        </div>

        {/* Navigation Quick Anchors */}
        <nav className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest font-mono font-medium">
          <a href="#pipeline" className="text-slate-400 hover:text-white hover:underline decoration-blue-500 underline-offset-4 transition-colors">
            CI/CD Pipeline
          </a>
          <a href="#failover" className="text-slate-400 hover:text-white hover:underline decoration-blue-500 underline-offset-4 transition-colors">
            Architecture Sandbox
          </a>
          <a href="#cost" className="text-slate-400 hover:text-white hover:underline decoration-blue-500 underline-offset-4 transition-colors">
            Cost Optimizer
          </a>
          <a href="#skills" className="text-slate-400 hover:text-white hover:underline decoration-blue-500 underline-offset-4 transition-colors">
            Skill Matrix
          </a>
          <a href="#projects" className="text-slate-400 hover:text-white hover:underline decoration-blue-500 underline-offset-4 transition-colors">
            Case Studies
          </a>
        </nav>

        {/* Dynamic call to action */}
        <div>
          <a 
            href="#contact" 
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-full bg-slate-900/80 border border-slate-705 text-slate-100 hover:bg-blue-600 hover:border-blue-500 font-display transition-all duration-300 transform hover:-translate-y-0.5 shadow-md shadow-blue-950/20"
          >
            <Radio className="h-4 w-4 animate-ping text-blue-400" />
            Free Cloud Audit
          </a>
        </div>
      </div>
    </header>
  );
}
