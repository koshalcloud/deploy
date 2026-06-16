/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Play, RotateCcw, AlertTriangle, CheckCircle2, XCircle, Terminal, HelpCircle, Server, Info } from 'lucide-react';

interface Stage {
  id: string;
  label: string;
  subText: string;
  durationMs: number;
  logs: string[];
}

const pipelineStages: Stage[] = [
  {
    id: 'checkout',
    label: 'Code Ingestion',
    subText: 'Fetch branch main from GitHub Secure SSH',
    durationMs: 1400,
    logs: [
      'Initialize Git workflow environment...',
      'Setting SSH keys config from HashiCorp Vault secrets...',
      'git clone git@github.com:kaushal-karma-cloud/core-microservices.git --depth=1 .',
      'Cloning into \'.\'...',
      'Checking out secure branch refs/heads/main ...',
      'Git HEAD is currently at afde458 [Feat: Multi-region DB replication synced]',
      'git status: Clean workspace directories. Ready for static analysis.',
      'CODE INGESTION: SUCCESSFUL.'
    ]
  },
  {
    id: 'security',
    label: 'DevSecOps Auditing',
    subText: 'Trivy FS security scanners & SonarQube verification',
    durationMs: 2400,
    logs: [
      'Executing static analysis toolchain scanners...',
      'Scanning local directories for embedded platform credentials...',
      'Trufflehog Analyzer: Zero plaintext API tokens or AWS credentials revealed. ✔',
      'Instantiating container security audit utilizing Aquasecurity Trivy...',
      'Trivy engine database updated (last update 1 hours ago)',
      'Scanning local file structures...',
      'Results: 0 Critical, 0 High, 3 Low vulnerabilities found (Safe baseline).',
      'SonarQube code coverage computed: 94.2% (Gateway threshold: >85.0%).',
      'DYNAMIC ANALYSIS: SUCCESSFUL.'
    ]
  },
  {
    id: 'docker',
    label: 'Container Compiling',
    subText: 'Multi-stage Docker build to Distroless image',
    durationMs: 2600,
    logs: [
      'Authenticating via client token to Google Artifact Registry...',
      'Preparing multi-stage container configuration builder context...',
      'Step 1/12 : FROM golang:1.22-alpine AS builder ... FETCHED',
      'Step 2/12 : WORKDIR /src ... SUCCESS',
      'Step 6/12 : RUN go build -ldflags="-w -s" -o /app/core-gateway ... SUCCESS',
      'Step 8/12 : FROM gcr.io/distroless/static-debian12 ... FETCHED',
      'Step 11/12 : USER 65534:65534 ... SUCCESS',
      'Step 12/12 : ENTRYPOINT ["/app/core-gateway"] ... SUCCESS',
      'Successfully compiled image gcr.io/kaushal-cloud/core-gateway:v2.4.9',
      'Image scan score: A+ (Stateless base. Shells disabled)',
      'Uploading layers back to secure remote registry repository...',
      'LAYER SUCCESS: registry.gcr.io uploaded (44.8 MB).'
    ]
  },
  {
    id: 'terraform',
    label: 'IaC Infrastructure Apply',
    subText: 'Validate and roll out nested Terraform resources',
    durationMs: 2800,
    logs: [
      'Configuring client environment auth for AWS & GCP providers...',
      'terraform init -backend-config="bucket=kaushal-tf-backends-prod"',
      'Backend successfully locked via DynamoDB semaphore (ID: 41802).',
      'terraform validate ... OK',
      'terraform plan -out=prod.tfplan',
      '  + google_container_node_pool.gke_spot_pool_v2 (Created)',
      '  + aws_db_instance.primary_rds_instance (Modified - Multi-AZ active)',
      '  ~ cloudflare_record.multi_cloud_gateway (IP points updated)',
      'Plan: 2 to add, 1 to change, 0 to destroy.',
      'terraform apply -auto-approve "prod.tfplan"',
      'Applying provider state modifications...',
      'Outputs: gke_cluster_endpoint = "https://34.120.91.44"',
      'INFRASTRUCTURE COMMITTED: SUCCESSFUL.'
    ]
  },
  {
    id: 'rollout',
    label: 'Kubernetes Rollout',
    subText: 'GitOps standard rolling update on active GKE & EKS',
    durationMs: 3200,
    logs: [
      'Retrieving client context credentials map for gke_production_west_europe...',
      'kubectl config use-context gke-production-west-europe',
      'Executing secure rollout update in core workspace namespace...',
      'kubectl set image deployment/lead-microservice-web gateway-engine=gcr.io/kaushal-cloud/core-gateway:v2.4.9 -n prod-core',
      'deployment.apps/lead-microservice-web image updated',
      'kubectl rollout status deployment/lead-microservice-web -n prod-core',
      'Waiting for replica status updates: 1 out of 5 pods active...',
      'Waiting for replica status updates: 3 out of 5 pods active...',
      'Self-healing liveness probes verified node IP matches correct ports.',
      'Rolling transition successful. Healthy endpoints updated: 5/5 pods synced.',
      'Active-active cross router cluster DNS pings successfully verified.'
    ]
  }
];

// Custom failure logs for security audit mode
const securityFailLogs = [
  'Executing static analysis toolchain scanners...',
  'Scanning local directories for embedded platform credentials...',
  '⚠️ CRITICAL SECURITY BLOCK ALERT:',
  '======================================================',
  'FATAL ERROR: plaintext token found in file config/secrets.json',
  '  - Identifier matches AWS Cloud Services Secret Key regex.',
  '  - Found key value: AKIAIOSFODNN7EXAMPLEEXAMPLE',
  '  - Violated Security Policy: [SEC-POL-019-NO-HARDCODED-SECRETS]',
  '======================================================',
  '🔥 SONARQUBE SECURITY GATE STATUS: FAILED',
  'Aborting CI/CD pipeline immediately to protect active production boundaries!',
  'Triggering Slack Alert Webhook to On-Call SRE ... COMPLETED.',
  'Terminating execution flow.'
];

export default function PipelineSimulator() {
  const [pipelineMode, setPipelineMode] = useState<'success' | 'vuln'>('success');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(-1);
  const [stepStatuses, setStepStatuses] = useState<Record<string, 'idle' | 'running' | 'success' | 'failed'>>({
    checkout: 'idle',
    security: 'idle',
    docker: 'idle',
    terraform: 'idle',
    rollout: 'idle'
  });
  const [running, setRunning] = useState<boolean>(false);
  const [terminalOutput, setTerminalOutput] = useState<string[]>(['$ Ready to start system pipeline. Click "Trigger Pipeline" above.']);
  const terminalBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (terminalBottomRef.current) {
      terminalBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalOutput]);

  const resetPipeline = () => {
    setActiveStepIndex(-1);
    setStepStatuses({
      checkout: 'idle',
      security: 'idle',
      docker: 'idle',
      terraform: 'idle',
      rollout: 'idle'
    });
    setTerminalOutput(['$ Environment re-initialized. Ready to execute dynamic trigger.']);
    setRunning(false);
  };

  const startPipeline = async () => {
    if (running) return;
    setRunning(true);
    setTerminalOutput(['$ Initializing pipeline daemon...', '$ Establishing environment context...']);

    // Loop through each stage
    for (let i = 0; i < pipelineStages.length; i++) {
      const stage = pipelineStages[i];
      setActiveStepIndex(i);
      
      // Update state to running
      setStepStatuses(prev => ({ ...prev, [stage.id]: 'running' }));
      setTerminalOutput(prev => [...prev, `\n[ACTION TRIGGERED] Running Stage: ${stage.label.toUpperCase()}...`]);

      // Stream logs slowly
      const logsToStream = (pipelineMode === 'vuln' && stage.id === 'security') 
        ? securityFailLogs 
        : stage.logs;

      for (let logIndex = 0; logIndex < logsToStream.length; logIndex++) {
        await new Promise(resolve => setTimeout(resolve, Math.max(120, stage.durationMs / logsToStream.length)));
        setTerminalOutput(prev => [...prev, ` > ${logsToStream[logIndex]}`]);
      }

      // If we are in SecOps Failure mode and reached the security stage, crash!
      if (pipelineMode === 'vuln' && stage.id === 'security') {
        setStepStatuses(prev => ({ 
          ...prev, 
          security: 'failed',
          docker: 'idle',
          terraform: 'idle',
          rollout: 'idle'
        }));
        setTerminalOutput(prev => [
          ...prev, 
          `\n❌ PIPELINE ABORTED: ${stage.label} detected safety violations. Terminated safely.`
        ]);
        setActiveStepIndex(i);
        setRunning(false);
        return;
      }

      // Update state to success
      setStepStatuses(prev => ({ ...prev, [stage.id]: 'success' }));
    }

    setTerminalOutput(prev => [...prev, '\n🌟 PIPELINE FULLY COMPLETED SUCCESSFULLY. Deployment live at cl-production.kaushal.cloud!']);
    setRunning(false);
  };

  return (
    <div id="pipeline" className="my-10 bg-[#0e121a]/60 border border-slate-800/80 rounded-2xl p-6 relative overflow-hidden backdrop-blur-sm">
      {/* Decorative light reflection */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      {/* Ribbon Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-slate-800/60">
        <div>
          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em] bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
            Developer Experience Demonstration
          </span>
          <h2 className="text-2xl mt-4 font-bold font-display tracking-tight text-white flex items-center gap-2">
            <Terminal className="h-6 w-6 text-blue-500" />
            Interactive GitOps DevSecOps Pipeline
          </h2>
          <p className="text-sm text-slate-400 mt-1.5 max-w-xl">
            Kaushal builds zero-trust deployment engines. Trigger a live build scenario or test his security blocking mechanisms.
          </p>
        </div>

        {/* Action controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Toggle scenarios */}
          <div className="bg-slate-950/80 p-0.5 rounded-lg border border-slate-850 flex items-center">
            <button 
              onClick={() => { if (!running) setPipelineMode('success'); }}
              disabled={running}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                pipelineMode === 'success' 
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-900/40' 
                  : 'text-slate-400 hover:text-slate-200'
              } ${running ? 'cursor-not-allowed opacity-50' : ''}`}
            >
              Standard Deploy
            </button>
            <button 
              onClick={() => { if (!running) setPipelineMode('vuln'); }}
              disabled={running}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all flex items-center gap-1 ${
                pipelineMode === 'vuln' 
                  ? 'bg-rose-950/80 text-rose-200 border border-rose-800/80' 
                  : 'text-slate-400 hover:text-rose-400'
              } ${running ? 'cursor-not-allowed opacity-50' : ''}`}
            >
              <AlertTriangle className="h-3 w-3" />
              Test Vulnerability Block
            </button>
          </div>

          <button
            onClick={startPipeline}
            disabled={running}
            className={`px-4 py-2 font-display text-sm font-semibold rounded-lg text-white flex items-center gap-2 shadow-lg transition-all ${
              running 
                ? 'bg-blue-800/40 text-slate-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-500 shadow-blue-950/40 transform hover:-translate-y-0.5 cursor-pointer'
            }`}
          >
            <Play className={`h-4 w-4 ${running ? 'animate-spin' : ''}`} />
            Trigger Pipeline
          </button>

          <button
            onClick={resetPipeline}
            disabled={running}
            className="p-2 border border-slate-800 rounded-lg hover:border-slate-700 bg-slate-950/20 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            title="Reset simulation parameters"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Visual Pipeline Board */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            <h3 className="text-xs uppercase tracking-widest text-slate-400 font-mono font-bold flex items-center gap-1.5">
              <span>PIPELINE ORCHESTRATION</span>
              <span className="flex-1 border-t border-slate-800/50"></span>
            </h3>
            
            {pipelineStages.map((stage, idx) => {
              const status = stepStatuses[stage.id];
              const isActive = activeStepIndex === idx;

              return (
                <div 
                  key={stage.id} 
                  className={`p-3.5 rounded-xl border transition-all duration-300 relative ${
                    isActive 
                      ? 'bg-blue-950/30 border-blue-500/80 shadow-md ring-1 ring-blue-500/20' 
                      : status === 'success'
                        ? 'bg-slate-950/15 border-slate-800/70 opacity-90'
                        : status === 'failed'
                          ? 'bg-rose-950/20 border-rose-800/60 shadow-lg'
                          : 'bg-slate-950/40 border-slate-800/40 opacity-70'
                  }`}
                >
                  {/* Status Indicator */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-display font-medium text-sm text-slate-200 flex items-center gap-2">
                        {stage.label}
                        {status === 'success' && (
                          <span className="text-[10px] font-mono font-normal uppercase bg-emerald-950/80 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-800/60">
                            PASSED
                          </span>
                        )}
                        {status === 'failed' && (
                          <span className="text-[10px] font-mono font-normal uppercase bg-rose-950/80 text-rose-400 px-1.5 py-0.5 rounded border border-rose-800/60 animate-bounce">
                            FAILED
                          </span>
                        )}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1">{stage.subText}</p>
                    </div>

                    <div>
                      {status === 'idle' && (
                        <div className="h-5 w-5 rounded-full border border-slate-700 bg-slate-950/80 flex items-center justify-center">
                          <span className="h-1.5 w-1.5 rounded-full bg-slate-600"></span>
                        </div>
                      )}
                      {status === 'running' && (
                        <div className="h-5 w-5 rounded-full border border-blue-500 border-t-transparent animate-spin"></div>
                      )}
                      {status === 'success' && (
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                      )}
                      {status === 'failed' && (
                        <XCircle className="h-5 w-5 text-rose-400 animate-pulse" />
                      )}
                    </div>
                  </div>

                  {/* Connecting Line */}
                  {idx < pipelineStages.length - 1 && (
                    <div className="absolute left-[22px] -bottom-[16px] w-0.5 h-4 bg-slate-800 pointer-events-none">
                      {status === 'success' && (
                        <div className="w-full h-full bg-blue-550 animate-pulse"></div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Quick Informational Tip Card */}
          <div className="bg-slate-950/30 p-3.5 rounded-xl border border-slate-800/80 flex gap-3 text-xs text-slate-400 font-sans mt-2">
            <Info className="h-5 w-5 text-blue-550 shrink-0 mt-0.5" />
            <div>
              <strong className="text-slate-300 block mb-0.5">Kaushal's Architectural Strategy:</strong>
              This pipeline leverages ephemeral environments. If standard stages detect high-cvs code faults, they block binary compilers before cloud resources ever receive modified deployments, saving hundreds block-hours of manual restoration.
            </div>
          </div>
        </div>

        {/* Real-time streaming log terminal */}
        <div className="lg:col-span-7 flex flex-col h-[400px] lg:h-auto min-h-[350px]">
          <h3 className="text-xs uppercase tracking-widest text-slate-400 font-mono font-bold mb-3.5 flex items-center gap-1.5">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
              CONSOLE TELEMETRY STDOUT
            </span>
            <span className="flex-1 border-t border-slate-800/80"></span>
          </h3>

          <div className="flex-1 rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-[11px] leading-relaxed text-slate-300 flex flex-col overflow-hidden shadow-2xl terminal-scanlines">
            {/* Window control dot buttons */}
            <div className="flex justify-between items-center pb-2 border-b border-slate-900 mb-2">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70"></span>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70"></span>
              </div>
              <span className="text-[9px] text-slate-500 tracking-wider">KAUSHAL@STACK-DAEMON:~</span>
            </div>

            {/* Scrolling logs container */}
            <div className="flex-grow overflow-y-auto pr-2 space-y-1">
              {terminalOutput.map((log, index) => {
                let colorClass = 'text-slate-400';
                if (log.startsWith('\n[ACTION')) colorClass = 'text-blue-400 font-semibold';
                else if (log.includes('SUCCESSFUL') || log.includes('PASSED') || log.includes('✔') || log.includes('SUCCESS')) colorClass = 'text-emerald-400 font-medium';
                else if (log.includes('CRITICAL') || log.includes('FATAL') || log.includes('FAILED') || log.includes('❌')) colorClass = 'text-rose-400 font-semibold';
                else if (log.includes('⚠️') || log.includes('Plan:')) colorClass = 'text-amber-400';
                else if (log.startsWith('$')) colorClass = 'text-slate-500';

                return (
                  <div key={index} className={`${colorClass} whitespace-pre-wrap`}>
                    {log}
                  </div>
                );
              })}
              <div ref={terminalBottomRef} />
            </div>

            {/* Terminal prompt footer */}
            <div className="pt-2 mt-2 border-t border-slate-900 flex items-center text-slate-500 text-[10px]">
              <span className="mr-1 text-emerald-500">kaushal-karma@multi-cloud:~$</span>
              <span className="w-1.5 h-3.5 bg-emerald-400 animate-pulse ml-0.5"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
