/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PiggyBank, ShieldCheck, Cpu, Database, RefreshCw, Layers, ArrowRight } from 'lucide-react';

export default function CostOptimizer() {
  const [nodes, setNodes] = useState<number>(12);
  const [cpu, setCpu] = useState<number>(4); // cores per node
  const [ram, setRam] = useState<number>(16); // GB per node
  const [storage, setStorage] = useState<number>(8); // TB
  const [multiRegion, setMultiRegion] = useState<boolean>(true);

  // States for live computed values
  const [awsCost, setAwsCost] = useState<number>(0);
  const [gcpCost, setGcpCost] = useState<number>(0);
  const [azureCost, setAzureCost] = useState<number>(0);
  const [kaushalCost, setKaushalCost] = useState<number>(0);
  const [totalSavings, setTotalSavings] = useState<number>(0);

  useEffect(() => {
    // Base unit costing values (simulated but proportional to current cloud pricing averages)
    const baseCpuRate = 22.4; // $ per core/month
    const baseRamRate = 3.60; // $ per GB/month
    const baseDiskRate = 84.0; // $ per TB/month

    // Base clusters calculation
    let monthlyBaseInfrResources = (nodes * cpu * baseCpuRate) + (nodes * ram * baseRamRate) + (storage * baseDiskRate);
    
    // AWS typical overheads & support taxes
    let AWSBase = monthlyBaseInfrResources * 1.14; 
    // GCP slightly cheaper basic GKE
    let GCPBase = monthlyBaseInfrResources * 1.05;
    // Azure Enterprise standard base
    let AzureBase = monthlyBaseInfrResources * 1.10;

    if (multiRegion) {
      AWSBase *= 1.85; // Multi-AZ replication multipliers
      GCPBase *= 1.70; // Better global interconnect limits
      AzureBase *= 1.80;
    }

    // Kaushal's customized optimization savings algorithms:
    // 1. Spot instance scheduling for non-production environments (saves 70% of 40% dev workloads)
    // 2. Intelligent down-scaling alerts during idle offset hours
    // 3. Autopilot resource clamp limits
    let OptimizedKaushal = monthlyBaseInfrResources * 0.52; // Massive 48% clean reduction
    if (multiRegion) {
      OptimizedKaushal = (monthlyBaseInfrResources * 1.15); // Multi-region optimized setups
    }

    setAwsCost(Math.round(AWSBase));
    setGcpCost(Math.round(GCPBase));
    setAzureCost(Math.round(AzureBase));
    setKaushalCost(Math.round(OptimizedKaushal));

    // Savings relative to the highest generic cloud pricing (AWS usually)
    const highestGeneric = Math.max(AWSBase, GCPBase, AzureBase);
    setTotalSavings(Math.round(highestGeneric - OptimizedKaushal));

  }, [nodes, cpu, ram, storage, multiRegion]);

  return (
    <div id="cost" className="my-10 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-to-tr from-indigo-505/5 to-transparent rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col xl:flex-row gap-8 items-stretch">
        
        {/* Left Side: Input Controls */}
        <div className="xl:w-7/12 space-y-6">
          <div>
            <span className="text-xs font-mono text-indigo-400 font-semibold uppercase tracking-wider bg-indigo-950/80 px-2.5 py-1 rounded-full border border-indigo-900/60">
              Compute Planning & FinOps
            </span>
            <h2 className="text-2xl mt-1.5 font-bold font-display tracking-tight text-white flex items-center gap-2">
              <PiggyBank className="h-6 w-6 text-emerald-400" />
              Interactive Multi-Cloud Cost Optimizer
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Adjust your desired computing layout. See what a standard enterprise deployment would cost vs Kaushal's automated spot-instance cluster scheduler templates.
            </p>
          </div>

          <div className="bg-slate-950/40 border border-slate-800/60 p-5 rounded-xl space-y-5">
            {/* Slider 1: Nodes */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400 font-bold uppercase tracking-wide flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-indigo-400" />
                  KUBERNETES NODES:
                </span>
                <span className="text-indigo-400 font-bold text-sm bg-indigo-950/60 border border-indigo-900 px-2 py-0.5 rounded">
                  {nodes} Nodes
                </span>
              </div>
              <input 
                type="range" 
                min="3" 
                max="100" 
                value={nodes} 
                onChange={(e) => setNodes(Number(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer" 
              />
            </div>

            {/* Grid for CPU and RAM specification */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* CPU Cores */}
              <div className="p-3 bg-slate-950/60 border border-slate-900 rounded-lg space-y-2.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-500 font-bold flex items-center gap-1">
                    <Cpu className="h-3.5 w-3.5 text-slate-500" /> CPU CORES / NODE:
                  </span>
                  <span className="text-slate-200 font-mono font-bold">{cpu} vCPUs</span>
                </div>
                <div className="flex gap-1.5">
                  {[2, 4, 8, 16, 32].map((v) => (
                    <button
                      key={v}
                      onClick={() => setCpu(v)}
                      className={`flex-1 py-1.5 text-xs font-mono font-bold rounded ${
                        cpu === v 
                          ? 'bg-indigo-600 text-white shadow-md' 
                          : 'bg-slate-900 text-slate-400 hover:bg-slate-850 hover:text-slate-200'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              {/* Memory size */}
              <div className="p-3 bg-slate-950/60 border border-slate-900 rounded-lg space-y-2.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-500 font-bold flex items-center gap-1">
                    <Database className="h-3.5 w-3.5 text-slate-500" /> RAM / NODE:
                  </span>
                  <span className="text-slate-200 font-mono font-bold">{ram} GB</span>
                </div>
                <div className="flex gap-1.5">
                  {[4, 8, 16, 32, 64].map((v) => (
                    <button
                      key={v}
                      onClick={() => setRam(v)}
                      className={`flex-1 py-1.5 text-xs font-mono font-bold rounded ${
                        ram === v 
                          ? 'bg-indigo-600 text-white shadow-md' 
                          : 'bg-slate-900 text-slate-400 hover:bg-slate-855 hover:text-slate-200'
                      }`}
                    >
                      {v}G
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Slider 2: DB Storage Volume */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-400 font-bold uppercase tracking-wide flex items-center gap-1">
                  SHARED STORAGE CAPACITY:
                </span>
                <span className="text-indigo-400 font-bold">
                  {storage} Terabytes (SSD nvme)
                </span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="50" 
                value={storage} 
                onChange={(e) => setStorage(Number(e.target.value))}
                className="w-full accent-indigo-500 bg-slate-800 h-2 rounded-lg cursor-pointer" 
              />
            </div>

            {/* Replication Checkbox toggle */}
            <div className="flex items-center justify-between p-3 bg-slate-900/45 rounded-lg border border-slate-800">
              <div className="flex items-start gap-2.5">
                <input 
                  type="checkbox" 
                  id="multiRegionCheck"
                  checked={multiRegion}
                  onChange={(e) => setMultiRegion(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-indigo-600 rounded bg-slate-950 cursor-pointer"
                />
                <label htmlFor="multiRegionCheck" className="text-xs cursor-pointer select-none">
                  <span className="font-semibold text-slate-200 block">Cross-Cloud Multi-Region Sync Enable + VPC Peer Tunneling</span>
                  <span className="text-slate-400 block text-[11px] mt-0.5">Establishes continuous state databases replication across continental clusters. Blocks regional DNS failures completely.</span>
                </label>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Comparative Output Panel */}
        <div className="xl:w-5/12 flex flex-col justify-between bg-slate-950/80 border border-slate-800 rounded-xl p-5 relative overflow-hidden">
          
          <div className="space-y-5">
            <h3 className="text-xs font-mono text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1.5">
              <span>MONTHLY ESTIMATION MATRIX</span>
              <span className="flex-1 border-t border-slate-900"></span>
            </h3>

            {/* Standard Cloud Providers list comparison */}
            <div className="space-y-2.5">
              <div className="flex justify-between items-center text-xs p-2.5 bg-slate-900/50 rounded-lg">
                <span className="text-slate-400 font-mono font-medium flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-amber-500"></span>
                  Amazon Web Services (EKS HA)
                </span>
                <span className="font-mono font-semibold text-slate-100">${awsCost.toLocaleString()} / mo</span>
              </div>

              <div className="flex justify-between items-center text-xs p-2.5 bg-slate-900/50 rounded-lg">
                <span className="text-slate-400 font-mono font-medium flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                  Google Cloud Platform (GKE Global)
                </span>
                <span className="font-mono font-semibold text-slate-100">${gcpCost.toLocaleString()} / mo</span>
              </div>

              <div className="flex justify-between items-center text-xs p-2.5 bg-slate-900/50 rounded-lg">
                <span className="text-slate-400 font-mono font-medium flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-sky-500"></span>
                  Microsoft Azure (AKS Standard)
                </span>
                <span className="font-mono font-semibold text-slate-100">${azureCost.toLocaleString()} / mo</span>
              </div>
            </div>

            {/* Optimized results banner split */}
            <div className="border-t border-dashed border-slate-800 my-4 text-center"></div>

            {/* Kaushal's exclusive price tier card */}
            <div className="bg-indigo-950/35 border-2 border-indigo-500/30 rounded-xl p-4 relative shadow-lg shadow-indigo-950/50">
              <div className="absolute top-2.5 right-2.5 bg-emerald-950/80 text-emerald-400 text-[9px] font-mono border border-emerald-800 font-bold px-2 py-0.5 rounded uppercase tracking-wider animate-pulse">
                FinOps Active Optimizers
              </div>
              
              <span className="text-indigo-300 text-[10px] uppercase font-mono font-bold tracking-widest block">
                KAUSHAL'S SPOT-STEERED ARCHITECTURE
              </span>
              
              <div className="flex items-baseline gap-2 mt-1.5">
                <span className="text-3xl font-extrabold font-display text-white tracking-tight">
                  ${kaushalCost.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400 font-mono">/ Month average</span>
              </div>

              <p className="text-[11px] text-indigo-200 mt-2 leading-relaxed">
                Achieved by installing <strong>scheduled horizontal pod downscaling scripts</strong>, utilizing node spot-markets, and purging detached block resources dynamically.
              </p>
            </div>
          </div>

          {/* Savings calculation footer output */}
          <div className="mt-6 pt-5 border-t border-slate-800/80 flex items-center justify-between bg-emerald-950/5 p-4 rounded-lg border border-emerald-900/20">
            <div>
              <span className="text-[10px] text-emerald-500 uppercase tracking-widest font-mono block">YOUR SYSTEM SAVINGS ENGINE</span>
              <span className="text-xl font-bold font-display text-white mt-0.5 block">
                Save up to ${totalSavings.toLocaleString()} / mo
              </span>
            </div>
            <div className="h-10 w-10 rounded-full bg-emerald-950/80 border border-emerald-800 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="h-5 w-5 animate-pulse" />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
