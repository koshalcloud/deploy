/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { skillsData } from '../data';
import { SkillCategory, SkillDetail } from '../types';
import { ShieldCheck, Layers, Terminal, Server, Cpu, Database, Eye, Check, Copy } from 'lucide-react';

export default function SkillMatrix() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('iac');
  const filteredSkills = skillsData.filter(s => s.category === selectedCategory);
  
  const [selectedSkillId, setSelectedSkillId] = useState<string>(filteredSkills[0]?.id || 'terraform');
  
  // Quick fix: if we switch categories and the selectSkillId doesn't belong to the category, resolve it
  const currentSkill = skillsData.find(s => s.id === selectedSkillId) || filteredSkills[0] || skillsData[0];

  const [copiedStatus, setCopiedStatus] = useState<boolean>(false);

  // Sync selection helper
  const handleCategorySwitch = (cat: SkillCategory) => {
    setSelectedCategory(cat);
    const related = skillsData.filter(s => s.category === cat);
    if (related.length > 0) {
      setSelectedSkillId(related[0].id);
    }
  };

  const copyScriptToClipboard = () => {
    navigator.clipboard.writeText(currentSkill.codeSnippet || '');
    setCopiedStatus(true);
    setTimeout(() => setCopiedStatus(false), 2000);
  };

  return (
    <div id="skills" className="my-10 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
      
      {/* Visual background decorations */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-slate-800">
        <div>
          <span className="text-xs font-mono text-indigo-400 font-semibold uppercase tracking-wider bg-indigo-950/80 px-2.5 py-1 rounded-full border border-indigo-900/60">
            Competency Blueprint
          </span>
          <h2 className="text-2xl mt-1.5 font-bold font-display tracking-tight text-white flex items-center gap-2">
            <Terminal className="h-6 w-6 text-indigo-400" />
            DevOps Specimen & Skill Repository
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Browse through Kaushal's production-grade tech stacks and inspect authentic, fully-documented script blocks.
          </p>
        </div>
      </div>

      {/* Tabs navigation list */}
      <div className="flex flex-wrap items-center gap-2 mb-8 bg-slate-950/60 p-1 rounded-xl border border-slate-800/80">
        <button
          onClick={() => handleCategorySwitch('iac')}
          className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg font-display transition-all ${
            selectedCategory === 'iac'
              ? 'bg-indigo-600 text-white shadow shadow-indigo-900'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Infrastructure as Code
        </button>

        <button
          onClick={() => handleCategorySwitch('containers')}
          className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg font-display transition-all ${
            selectedCategory === 'containers'
              ? 'bg-indigo-600 text-white shadow shadow-indigo-900'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Containers & Orchestrations
        </button>

        <button
          onClick={() => handleCategorySwitch('cicd')}
          className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg font-display transition-all ${
            selectedCategory === 'cicd'
              ? 'bg-indigo-600 text-white shadow shadow-indigo-900'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Continuous Integration
        </button>

        <button
          onClick={() => handleCategorySwitch('cloud')}
          className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg font-display transition-all ${
            selectedCategory === 'cloud'
              ? 'bg-indigo-600 text-white shadow shadow-indigo-900'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Public Cloud Providers
        </button>

        <button
          onClick={() => handleCategorySwitch('monitoring')}
          className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg font-display transition-all ${
            selectedCategory === 'monitoring'
              ? 'bg-indigo-600 text-white shadow shadow-indigo-900'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          SRE Monitoring & Logging
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left column tools list */}
        <div className="lg:col-span-4 space-y-2.5">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase block tracking-wider mb-2">
            AVAILABLE TOOL SPECIMENS
          </span>

          {filteredSkills.map((skill) => (
            <button
              key={skill.id}
              onClick={() => setSelectedSkillId(skill.id)}
              className={`w-full p-4 rounded-xl border text-left transition-all ${
                selectedSkillId === skill.id || currentSkill.id === skill.id
                  ? 'bg-indigo-950/40 border-indigo-500 shadow shadow-indigo-550/20'
                  : 'bg-slate-950/30 border-slate-800/50 hover:border-slate-800 hover:bg-slate-900/30'
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="font-display font-semibold text-sm text-slate-200 block">{skill.name}</span>
                <span className="text-xs font-mono text-indigo-400 font-bold">{skill.proficiency}%</span>
              </div>
              
              {/* Custom micro horizontal bar */}
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div 
                  className="bg-indigo-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${skill.proficiency}%` }}
                ></div>
              </div>
            </button>
          ))}
        </div>

        {/* Right column: code display & statistics panel */}
        <div className="lg:col-span-8 bg-slate-950/80 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
          <div>
            {/* Meta details split */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-900 pb-4 mb-4 gap-2">
              <div>
                <h3 className="text-lg font-bold font-display text-white">{currentSkill.name} Setup</h3>
                <span className="text-xs text-indigo-400 font-mono">
                  SRE Experience: <strong className="text-slate-350">{currentSkill.yearsOfExperience} Years</strong> in Enterprise Scopes
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg font-mono">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                VERIFIED FIT WITH HA PRODUCTION
              </div>
            </div>

            {/* Quick explanation of use-case */}
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/50 p-3 rounded-lg border border-slate-900 mb-5">
              {currentSkill.highlightText}
            </p>

            {/* Code Box container */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase font-bold">
                  {currentSkill.codeSnippetTitle}
                </span>

                <button
                  onClick={copyScriptToClipboard}
                  className="inline-flex items-center gap-1 py-1 px-2.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  {copiedStatus ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy Code
                    </>
                  )}
                </button>
              </div>

              <div className="relative rounded-lg overflow-hidden bg-slate-900 border border-slate-800 p-4 font-mono text-[10.5px] leading-relaxed text-slate-300 max-h-[300px] overflow-y-auto">
                <pre className="whitespace-pre-wrap">{currentSkill.codeSnippet}</pre>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
