/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Cloud, 
  Terminal, 
  ShieldCheck, 
  ArrowUpRight, 
  Cpu, 
  Activity, 
  Layers, 
  Code,
  FileText,
  User,
  GitPullRequest
} from 'lucide-react';
import DashboardHeader from './components/DashboardHeader';
import PipelineSimulator from './components/PipelineSimulator';
import MultiCloudSandbox from './components/MultiCloudSandbox';
import CostOptimizer from './components/CostOptimizer';
import SkillMatrix from './components/SkillMatrix';
import ConsultingRFP from './components/ConsultingRFP';
import { portfolioProjects } from './data';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0D12] text-slate-100 font-sans grid-glow pb-16 selection:bg-blue-600 selection:text-white">
      {/* Telemetry Top Navigation */}
      <DashboardHeader />

      {/* Hero Container Segment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full w-fit mb-2">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em]">System Architect Available</span>
            </div>

            <h1 className="text-5xl sm:text-7.5xl font-extrabold font-display leading-[1.05] tracking-tighter text-white">
              KAUSHAL <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-450 to-indigo-600">
                KARMA
              </span>
            </h1>

            <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
              Specializing in <span className="text-slate-200">DevOps Orchestration</span> and <span className="text-slate-200">Multi-Cloud Strategy</span>. Building resilient, scalable infrastructures that define modern enterprise standards.
            </p>

            {/* Quick action triggers */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a 
                href="#pipeline" 
                className="px-6 py-3 bg-blue-600 border border-blue-550 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-blue-500 hover:border-blue-400 text-white flex items-center gap-2 shadow-lg shadow-blue-900/30 transition-all font-display duration-350 transform hover:-translate-y-0.5"
              >
                <Terminal className="h-4 w-4 text-blue-200" />
                Trigger Live Pipeline Demo
              </a>

              <a 
                href="#contact" 
                className="px-6 py-3 bg-slate-800 border border-slate-705 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-blue-650 hover:border-blue-500 text-slate-200 hover:text-white transition-all duration-350"
              >
                Connect Infrastructure
              </a>
            </div>

            {/* Quick credentials logos bar */}
            <div className="pt-6 space-y-2.5">
              <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase font-bold block">
                Standardised Tool Suites & Cloud Alliances
              </span>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3.5 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5 bg-slate-900/30 px-2.5 py-1 rounded border border-slate-900">
                  <Cloud className="h-3.5 w-3.5 text-orange-400" /> AWS EKS
                </span>
                <span className="flex items-center gap-1.5 bg-slate-900/30 px-2.5 py-1 rounded border border-slate-900">
                  <Cloud className="h-3.5 w-3.5 text-blue-400" /> Google GKE
                </span>
                <span className="flex items-center gap-1.5 bg-slate-900/30 px-2.5 py-1 rounded border border-slate-900">
                  <Code className="h-3.5 w-3.5 text-indigo-400" /> Terraform IaC
                </span>
                <span className="flex items-center gap-1.5 bg-slate-900/30 px-2.5 py-1 rounded border border-slate-900">
                  <Layers className="h-3.5 w-3.5 text-sky-400" /> Kubernetes
                </span>
                <span className="flex items-center gap-1.5 bg-slate-900/30 px-2.5 py-1 rounded border border-slate-900">
                  <GitPullRequest className="h-3.5 w-3.5 text-emerald-400" /> ArgoCD GitOps
                </span>
              </div>
            </div>
          </div>

          {/* Right Hero Stats Console Block */}
          <div className="lg:col-span-5 relative">
            <div className="absolute w-[400px] h-[400px] bg-blue-650/10 rounded-full blur-[100px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
            
            <div className="bg-[#0E121A]/80 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm relative overflow-hidden shadow-2xl space-y-6">
              
              <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 font-bold flex items-center gap-2">
                <Activity className="h-4 w-4 text-blue-500 animate-pulse" />
                ENGAGEMENT STABILITY INDEX
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {/* Metric 1 */}
                <div className="bg-slate-950/40 border border-slate-850/80 p-4 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 block font-bold">TOTAL PROJECTS RESOLVED</span>
                  <span className="text-3xl font-mono font-bold text-white">180+</span>
                  <span className="text-[10px] text-blue-400 block font-mono">AWS/GCP Subnets Live</span>
                </div>

                {/* Metric 2 */}
                <div className="bg-slate-950/40 border border-slate-850/80 p-4 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 block font-bold">AVG BUILD WORK SPEED</span>
                  <span className="text-3xl font-mono font-bold text-white">4.8 min</span>
                  <span className="text-[10px] text-emerald-405 block font-mono">Pipelined to Clusters</span>
                </div>

                {/* Metric 3 */}
                <div className="bg-slate-950/40 border border-slate-850/80 p-4 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 block font-bold">FAILOVER LATENCY RATE</span>
                  <span className="text-3xl font-mono font-bold text-white">~380ms</span>
                  <span className="text-[10px] text-slate-400 block font-mono">Auto-Steering Active</span>
                </div>

                {/* Metric 4 */}
                <div className="bg-slate-950/40 border border-slate-850/80 p-4 rounded-xl space-y-1">
                  <span className="text-[10px] font-mono text-slate-500 block font-bold">COST REDUCTION experto</span>
                  <span className="text-3xl font-mono font-bold text-emerald-400">45% YoY</span>
                  <span className="text-[10px] text-emerald-500 block font-mono">Pruned Cloud Waste</span>
                </div>
              </div>

              {/* Console logs output preview */}
              <div className="p-3.5 bg-slate-950/90 border border-slate-850/60 rounded-xl space-y-1.5 text-[10px] font-mono text-blue-300 leading-tight">
                <div className="flex justify-between items-center pb-1.5 border-b border-slate-900">
                  <span className="text-blue-400">kaushal-monitoring-daemon</span>
                  <span className="text-slate-500">v3.1.2</span>
                </div>
                <p className="text-emerald-400">● core-[#0A0D12]-peering: ACTIVE</p>
                <p className="text-slate-400">● hashicorp-vault-key-rotator: NOMINAL</p>
                <p className="text-slate-500 text-[9px] truncate">● current-state-digest: SHA256-429a39fbce38f903a985e82f</p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Modules wrapper */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Module 1: CI/CD Pipeline builder */}
        <PipelineSimulator />

        {/* Module 2: Resiliency evaluation sandbox */}
        <MultiCloudSandbox />

        {/* Module 3: Cost estimator tool */}
        <CostOptimizer />

        {/* Module 4: Script specs & Skill matrix */}
        <SkillMatrix />

        {/* Module 5: Real-World Case Studies / Projects */}
        <section id="projects" className="py-6 scroll-mt-20">
          <div className="mb-8">
            <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
              Architectural Engagements
            </span>
            <h2 className="text-3xl mt-4 font-bold font-display tracking-tight text-white flex items-center gap-2">
              <FileText className="h-7 w-7 text-blue-400" />
              DevOps Business Impact Case Studies
            </h2>
            <p className="text-sm text-slate-400 mt-1.5 max-w-xl">
              Hiring managers inspect results. Read Kaushal Karma's practical case studies outlining deep systemic improvements in corporate margins, server stability, and deployment velocity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolioProjects.map((project) => (
              <div 
                key={project.id} 
                className="bg-[#0e121a]/60 border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-600/40 hover:shadow-lg hover:shadow-blue-950/10 transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest block font-bold">
                        {project.clientArea}
                      </span>
                      <h3 className="text-base font-bold font-display text-white group-hover:text-blue-400 transition-colors mt-0.5">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="border-t border-slate-800/40 my-3"></div>

                  {/* Impact highlights bullet list */}
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block font-bold">SYSTEM METRIC IMPACT:</span>
                    <ul className="space-y-1">
                      {project.impactMetrics.map((met, index) => (
                        <li key={index} className="flex gap-1.5 items-start text-xs text-slate-200 font-sans">
                          <span className="text-emerald-400 text-[10px] font-bold mt-0.5">✔</span>
                          <span>{met}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {/* Tech stack Tags row */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.techStack.map((tag, index) => (
                      <span key={index} className="text-[9px] font-mono text-slate-300 bg-slate-950/80 border border-slate-850 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Highlighted Architecture block description */}
                  <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-850/60 text-[10px] font-mono text-blue-300/90 leading-relaxed shadow-inner">
                    <strong className="text-[9px] text-slate-500 uppercase block mb-1 font-bold">Architectural Action Plan:</strong>
                    {project.architectureSummary}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Module 6: Request Consulting proposal form */}
        <ConsultingRFP />

      </main>

      {/* High-contrast beautiful page footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-10 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-500">
        <div className="flex items-center gap-2">
          <Cloud className="h-4 w-4 text-blue-500" />
          <span>Kaushal Karma • Senior Platform Engineer & Multi-Cloud Architect</span>
        </div>

        <div>
          <span>&copy; {new Date().getFullYear()} All Rights Reserved • Configured via GitOps standard</span>
        </div>
      </footer>
    </div>
  );
}
