/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type SkillCategory = 'iac' | 'containers' | 'cicd' | 'cloud' | 'monitoring';

export interface SkillDetail {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: number; // 0 to 100
  yearsOfExperience: number;
  highlightText: string;
  codeSnippetTitle: string;
  codeSnippetLanguage: string;
  codeSnippet: string;
}

export type CloudPlatform = 'aws' | 'gcp' | 'azure' | 'hybrid';

export interface ArchitectureNode {
  id: string;
  name: string;
  type: 'dns' | 'ingress' | 'compute' | 'database' | 'caching' | 'storage';
  platform: CloudPlatform;
  health: 'healthy' | 'degraded' | 'critical';
  metrics: {
    cpu: number;
    memory: number;
    network: string;
  };
  details: string;
  terraformHcl: string;
}

export interface PipelineStage {
  id: string;
  label: string;
  description: string;
  status: 'idle' | 'running' | 'success' | 'failed';
  durationMs: number;
  logs: string[];
}

export interface ProjectShowcase {
  id: string;
  title: string;
  role: string;
  clientArea: string;
  description: string;
  impactMetrics: string[];
  techStack: string[];
  architectureSummary: string;
}
