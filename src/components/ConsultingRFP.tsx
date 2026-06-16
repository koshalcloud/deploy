/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Send, Terminal, ShieldCheck, Mail, Database, HelpCircle } from 'lucide-react';

export default function ConsultingRFP() {
  const [currentCloud, setCurrentCloud] = useState<string>('aws');
  const [painPoint, setPainPoint] = useState<string>('cost');
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [rfcReceiptLogs, setRfcReceiptLogs] = useState<string[]>([]);

  const submitRfcConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !fullName) return;

    setLoading(true);
    setRfcReceiptLogs([
      'Initializing secure SMTP tunneling...',
      'Securing payloads via ephemeral AES-256 blocks...',
      'Pinging central on-call cluster nodes: "kaushal-corp-prod-gateway"...'
    ]);

    // Simulate logs stream
    await new Promise(resolve => setTimeout(resolve, 800));
    setRfcReceiptLogs(prev => [...prev, 'Verification matches correct email regex. DNS checked.']);
    
    await new Promise(resolve => setTimeout(resolve, 800));
    setRfcReceiptLogs(prev => [...prev, 'Publishing Kafka payload with topic "CONSULTING-INQUIRY-INBOUND"']);
    
    await new Promise(resolve => setTimeout(resolve, 600));
    setRfcReceiptLogs(prev => [...prev, 'Message queued successfully. SRE notify email dispatched.']);

    setLoading(false);
    setFormSubmitted(true);
  };

  const resetRfcForm = () => {
    setFullName('');
    setEmail('');
    setNotes('');
    setFormSubmitted(false);
  };

  return (
    <div id="contact" className="my-10 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="mx-auto max-w-4xl">
        <div className="text-center mb-10">
          <span className="text-xs font-mono text-indigo-400 font-semibold uppercase tracking-wider bg-indigo-950/80 px-2.5 py-1 rounded-full border border-indigo-900/60">
            Let's Collaborate
          </span>
          <h2 className="text-3xl mt-2 font-bold font-display tracking-tight text-white">
            Standardize Your Multi-Cloud Today
          </h2>
          <p className="text-sm text-slate-400 mt-2 max-w-lg mx-auto">
            Ready to eliminate shadow IT, scale your Kubernetes clusters, or slash your monthly cloud costs? Fill out a custom proposal request below.
          </p>
        </div>

        {formSubmitted ? (
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-8 text-center space-y-5 max-w-xl mx-auto shadow-2xl">
            <div className="inline-flex h-14 w-14 rounded-full bg-emerald-950/90 border border-emerald-800 text-emerald-400 items-center justify-center animate-bounce">
              <ShieldCheck className="h-7 w-7" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-lg font-bold font-display text-white">RFP COMMITTED SECURELY!</h3>
              <p className="text-xs text-slate-400">
                Hi <strong className="text-slate-200">{fullName}</strong>, your cloud blueprint proposal has been submitted directly into Kaushal Karma's processing queue index.
              </p>
            </div>

            {/* Simulated Receipt logs */}
            <div className="bg-slate-900/40 p-4 rounded-lg border border-slate-900/80 text-left font-mono text-[10px] text-slate-400 space-y-1 shadow-inner h-[110px] overflow-y-auto">
              {rfcReceiptLogs.map((log, index) => (
                <div key={index} className="flex gap-2.5">
                  <span className="text-indigo-400 font-bold">▶</span>
                  <span>{log}</span>
                </div>
              ))}
            </div>

            <button
              onClick={resetRfcForm}
              className="px-4 py-2 text-xs font-mono font-bold text-slate-400 hover:text-white border border-slate-800 rounded hover:border-slate-705 transition-all"
            >
              Submit Another Upgrade Request
            </button>
          </div>
        ) : (
          <form onSubmit={submitRfcConfig} className="bg-slate-950/45 border border-slate-800 rounded-xl p-6 space-y-6">
            
            {/* Steps Builder selections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Parameter 1: Current Cloud environment */}
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider block">
                  1. Current Cloud Infrastructure:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'aws', label: 'AWS (EKS)' },
                    { id: 'gcp', label: 'Google Cloud' },
                    { id: 'azure', label: 'Azure Cloud' },
                    { id: 'hybrid', label: 'Hybrid / On-Prem' }
                  ].map((cloud) => (
                    <button
                      type="button"
                      key={cloud.id}
                      onClick={() => setCurrentCloud(cloud.id)}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold text-center border transition-all cursor-pointer ${
                        currentCloud === cloud.id
                          ? 'bg-indigo-950 border-indigo-500 text-indigo-200 font-bold'
                          : 'bg-slate-900 border-slate-850 text-slate-400 hover:text-slate-200 hover:border-slate-800'
                      }`}
                    >
                      {cloud.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Parameter 2: Target bottleneck */}
              <div className="space-y-2">
                <label className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider block">
                  2. Primary Priority Goal:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'cost', label: 'Slash Cloud Billing' },
                    { id: 'k8s', label: 'Set Up Kubernetes' },
                    { id: 'security', label: 'Secure Security Audits' },
                    { id: 'cicd', label: 'Speed Up CI/CD' }
                  ].map((point) => (
                    <button
                      type="button"
                      key={point.id}
                      onClick={() => setPainPoint(point.id)}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold text-center border transition-all cursor-pointer ${
                        painPoint === point.id
                          ? 'bg-indigo-950 border-indigo-500 text-indigo-200 font-bold'
                          : 'bg-slate-900 border-slate-850 text-slate-400 hover:text-slate-200 hover:border-slate-800'
                      }`}
                    >
                      {point.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Core credentials info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-sans font-semibold text-slate-300 block">Full Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="Kaushal's Guest Developer"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2.5 px-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-sans font-semibold text-slate-300 block">Work Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="recruiter@enterprise-cloud.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2.5 px-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
            </div>

            {/* Special architectural demands */}
            <div className="space-y-1.5">
              <label className="text-xs font-sans font-semibold text-slate-300 block">Brief Infrastructure Demands / Environment Context</label>
              <textarea 
                rows={3}
                placeholder="We want to automate deployments from GitHub down into secure VPC configurations..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2.5 px-3.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
              ></textarea>
            </div>

            {/* Submit button Trigger */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg text-xs font-mono font-bold uppercase tracking-wider bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center gap-2 shadow-lg shadow-indigo-950/40 transition-all cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin"></div>
                  DEPLOYING ENCRYPTED REQUEST PACKETS...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  CONFIRM ARCHITECTURE UPGRADE PROPOSAL
                </>
              )}
            </button>

          </form>
        )}
      </div>
    </div>
  );
}
