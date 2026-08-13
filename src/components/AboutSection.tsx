"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { UserCheck, Sparkles, Terminal, Code, Cpu } from "lucide-react";

export function AboutSection() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-16 sm:py-24 border-t border-pastel-blue/30 dark:border-slate-800 bg-pastel-white/50 dark:bg-dark-bg/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column Header */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-[11px] font-mono font-bold uppercase bg-pastel-blue-light dark:bg-slate-800 text-pastel-ink dark:text-dark-blue border border-pastel-blue/40 dark:border-dark-blue/30">
              <UserCheck className="w-3 h-3" />
              Engineering Philosophy
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-pastel-ink dark:text-dark-text tracking-tight">
              {about.title}
            </h2>
            <p className="text-sm font-mono text-pastel-gray dark:text-dark-muted leading-relaxed">
              {about.subtitle}
            </p>

            {/* Notion Style Callout Box */}
            <div className="p-4 rounded-xl bg-pastel-yellow-light/60 dark:bg-slate-800/80 border border-pastel-yellow/60 dark:border-amber-400/20 text-xs font-mono text-pastel-ink dark:text-dark-text space-y-2">
              <div className="flex items-center gap-2 font-bold text-pastel-ink dark:text-amber-200">
                <Sparkles className="w-3.5 h-3.5" />
                CORE POSITIONING
              </div>
              <p className="leading-snug text-pastel-gray dark:text-dark-muted font-sans">
                Final-year B.Tech in AI & Data Analytics. Focused on Software Engineering (SDE), AI/ML System Architectures, and Data Engineering.
              </p>
            </div>
          </div>

          {/* Right Column Editorial Prose */}
          <div className="lg:col-span-7 space-y-6 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-pastel-blue/30 dark:border-slate-800 shadow-card">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-sm sm:text-base text-pastel-ink/90 dark:text-dark-muted font-sans leading-relaxed border-l-2 border-pastel-blue/40 dark:border-slate-700 pl-4"
              >
                {p}
              </p>
            ))}

            {/* Quick Principles */}
            <div className="pt-4 border-t border-pastel-blue/20 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { title: "Clean Contracts", desc: "Strict API schemas & data validation" },
                { title: "System First", desc: "Architecture diagrams before code" },
                { title: "Calm Execution", desc: "Minimal fluff, maximum reliability" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-pastel-white dark:bg-slate-950 border border-pastel-blue/20 dark:border-slate-800"
                >
                  <span className="block text-xs font-bold font-mono text-pastel-ink dark:text-dark-text">
                    {item.title}
                  </span>
                  <span className="block text-[11px] text-pastel-gray dark:text-dark-muted mt-0.5">
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
