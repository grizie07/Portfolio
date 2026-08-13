"use client";

import React, { useState, useEffect } from "react";
import { Project } from "@/data/portfolioData";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { X, ExternalLink, Github, Layers, CheckCircle2, Code2, BookOpen, AlertCircle } from "lucide-react";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "features" | "code">("overview");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-pastel-white dark:bg-dark-bg border border-pastel-blue dark:border-dark-blue/30 shadow-2xl overflow-hidden transition-all">
        
        {/* Modal Top Header */}
        <div className="px-6 py-5 bg-white dark:bg-slate-900 border-b border-pastel-blue/30 dark:border-slate-800 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="text-xs font-mono font-bold text-pastel-ink dark:text-dark-blue bg-pastel-blue-light dark:bg-slate-800 px-2.5 py-0.5 rounded border border-pastel-blue/40 dark:border-dark-blue/30">
                {project.category}
              </span>
              {project.badge && (
                <span className="text-xs font-mono font-bold bg-pastel-yellow dark:bg-amber-400/20 text-pastel-ink dark:text-amber-200 px-2.5 py-0.5 rounded border border-pastel-yellow-hover/50">
                  {project.badge}
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-pastel-ink dark:text-dark-text tracking-tight">
              {project.title}
            </h2>
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-pastel-gray hover:text-pastel-ink dark:text-dark-muted dark:hover:text-dark-text hover:bg-pastel-blue-light/50 dark:hover:bg-slate-800 transition-all"
            aria-label="Close Case Study Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection Navigation Bar */}
        <div className="px-6 bg-pastel-white dark:bg-dark-bg border-b border-pastel-blue/20 dark:border-slate-800 flex gap-4 overflow-x-auto">
          {[
            { id: "overview", label: "Overview & Case Study", icon: BookOpen },
            { id: "architecture", label: "System Architecture", icon: Layers },
            { id: "features", label: "Key Features", icon: CheckCircle2 },
            { id: "code", label: "Code & Implementation", icon: Code2 },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 text-xs font-mono font-bold flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                  isActive
                    ? "border-pastel-ink dark:border-dark-blue text-pastel-ink dark:text-dark-text"
                    : "border-transparent text-pastel-gray dark:text-dark-muted hover:text-pastel-ink dark:hover:text-dark-text"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* TAB 1: OVERVIEW & CASE STUDY */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              
              {/* Short Summary Box */}
              <div className="p-4 rounded-xl bg-pastel-yellow-light/50 dark:bg-slate-800/80 border border-pastel-yellow/60 dark:border-amber-400/20 text-pastel-ink dark:text-dark-text text-sm leading-relaxed">
                <span className="font-bold block mb-1 font-mono text-xs text-pastel-ink dark:text-amber-200">
                  SYSTEM SUMMARY
                </span>
                {project.shortDescription}
              </div>

              {/* Visual Workflow string if available */}
              {project.workflowVisual && (
                <div className="p-3.5 rounded-lg bg-pastel-blue-light/60 dark:bg-slate-900 border border-pastel-blue/40 dark:border-slate-800 text-xs font-mono text-pastel-ink dark:text-dark-blue">
                  <span className="font-bold text-pastel-gray dark:text-dark-muted block mb-1">
                    WORKFLOW PIPELINE:
                  </span>
                  {project.workflowVisual}
                </div>
              )}

              {/* Sections Breakdown */}
              <div className="space-y-6">
                {project.sections.map((sec, idx) => (
                  <div key={idx} className="border-b border-pastel-blue/20 dark:border-slate-800 pb-5 last:border-0">
                    <h3 className="text-sm font-bold font-mono text-pastel-ink dark:text-dark-text mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-pastel-yellow dark:bg-amber-300" />
                      {sec.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-pastel-gray dark:text-dark-muted leading-relaxed font-sans">
                      {sec.content}
                    </p>

                    {/* Bullet points if any */}
                    {sec.bullets && (
                      <ul className="mt-3 space-y-1.5 pl-4 list-disc text-xs font-sans text-pastel-gray dark:text-dark-muted">
                        {sec.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}

                    {/* Section Code Snippet if present */}
                    {sec.codeSnippet && (
                      <div className="mt-3 rounded-lg bg-slate-900 text-slate-100 p-3 font-mono text-xs overflow-x-auto border border-slate-700">
                        <div className="text-[10px] text-slate-400 mb-1 border-b border-slate-800 pb-1">
                          {sec.codeSnippet.filename}
                        </div>
                        <pre><code>{sec.codeSnippet.code}</code></pre>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: SYSTEM ARCHITECTURE */}
          {activeTab === "architecture" && (
            <div className="space-y-6">
              <h3 className="text-sm font-bold font-mono text-pastel-ink dark:text-dark-text">
                Architecture Diagram & Nodes
              </h3>

              <ArchitectureDiagram projectId={project.id} />

              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-pastel-blue/30 dark:border-slate-800">
                <h4 className="text-xs font-mono font-bold text-pastel-ink dark:text-dark-text uppercase mb-3">
                  Core Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-lg text-xs font-mono bg-pastel-blue-light dark:bg-slate-800 text-pastel-ink dark:text-dark-blue border border-pastel-blue/30 dark:border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: KEY FEATURES */}
          {activeTab === "features" && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold font-mono text-pastel-ink dark:text-dark-text mb-4">
                Engineered Capabilities & System Features
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {project.keyFeatures.map((feat, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-pastel-blue/30 dark:border-slate-800 flex items-start gap-3 shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-pastel-ink dark:text-dark-blue shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-pastel-ink dark:text-dark-text font-sans leading-relaxed">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: CODE & IMPLEMENTATION */}
          {activeTab === "code" && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold font-mono text-pastel-ink dark:text-dark-text">
                Technical Code Snippet & Implementation Logic
              </h3>

              {project.sections.find((s) => s.codeSnippet) ? (
                project.sections
                  .filter((s) => s.codeSnippet)
                  .map((sec, idx) => (
                    <div key={idx} className="rounded-xl bg-slate-950 p-4 border border-slate-800">
                      <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2 border-b border-slate-800 pb-2">
                        <span className="text-amber-300 font-bold">{sec.codeSnippet!.filename}</span>
                        <span className="uppercase text-[10px]">{sec.codeSnippet!.language}</span>
                      </div>
                      <pre className="text-xs font-mono text-slate-100 overflow-x-auto p-2">
                        <code>{sec.codeSnippet!.code}</code>
                      </pre>
                    </div>
                  ))
              ) : (
                <div className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-pastel-blue/30 dark:border-slate-800 text-center text-xs font-mono text-pastel-gray dark:text-dark-muted">
                  <AlertCircle className="w-5 h-5 mx-auto mb-2 text-pastel-gray dark:text-dark-muted" />
                  Code repository snippet available on GitHub repository link.
                </div>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-4 bg-white dark:bg-slate-900 border-t border-pastel-blue/30 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold bg-pastel-ink dark:bg-dark-blue text-white dark:text-slate-900 hover:opacity-90 transition-all"
              >
                <Github className="w-3.5 h-3.5" />
                View on GitHub
              </a>
            ) : (
              <span className="text-[11px] font-mono text-pastel-gray dark:text-dark-muted border border-dashed border-pastel-gray/40 dark:border-slate-700 px-2.5 py-1 rounded">
                GitHub: Private / [DETAIL TO BE ADDED]
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-mono font-semibold bg-pastel-blue-light dark:bg-slate-800 text-pastel-ink dark:text-dark-text border border-pastel-blue/40 dark:border-slate-700 hover:bg-pastel-blue/30 transition-all"
          >
            Close Case Study
          </button>
        </div>

      </div>
    </div>
  );
}
