"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Code2, BrainCircuit, Database, Wrench, Check } from "lucide-react";

export function SkillsSection() {
  const { skills } = PORTFOLIO_DATA;

  const iconMap: Record<string, any> = {
    Code2,
    BrainCircuit,
    Database,
    Wrench,
  };

  return (
    <section id="skills" className="py-16 sm:py-24 border-t border-pastel-blue/30 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-[11px] font-mono font-bold uppercase bg-pastel-blue-light dark:bg-slate-800 text-pastel-ink dark:text-dark-blue border border-pastel-blue/40 dark:border-dark-blue/30 mb-3">
            <BrainCircuit className="w-3 h-3" />
            Technical Taxonomy
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-pastel-ink dark:text-dark-text tracking-tight">
            Engineering Competencies
          </h2>
          <p className="text-sm text-pastel-gray dark:text-dark-muted max-w-xl mt-2 font-sans">
            Structured skill stack organized by system layers and domain specializations.
          </p>
        </div>

        {/* 4 Notion-Style Categorized Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((group, idx) => {
            const Icon = iconMap[group.icon] || Code2;
            return (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-pastel-blue/40 dark:border-slate-800 shadow-card hover:border-pastel-blue dark:hover:border-dark-blue transition-all"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-pastel-blue-light dark:bg-slate-800 text-pastel-ink dark:text-dark-blue border border-pastel-blue/30 dark:border-dark-blue/20">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-pastel-ink dark:text-dark-text">
                      {group.category}
                    </h3>
                    <p className="text-xs font-mono text-pastel-gray dark:text-dark-muted">
                      {group.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-pastel-blue/20 dark:border-slate-800">
                  {group.items.map((item, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-medium bg-pastel-white dark:bg-slate-800 text-pastel-ink dark:text-dark-text border border-pastel-blue/30 dark:border-slate-700 hover:bg-pastel-yellow dark:hover:bg-amber-400/20 hover:border-pastel-yellow-hover transition-colors"
                    >
                      <Check className="w-3 h-3 text-pastel-ink dark:text-dark-blue" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
