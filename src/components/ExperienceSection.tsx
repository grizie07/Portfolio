"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Briefcase, Calendar, MapPin, CheckCircle } from "lucide-react";

export function ExperienceSection() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-16 sm:py-24 border-t border-pastel-blue/30 dark:border-slate-800 bg-pastel-white/50 dark:bg-dark-bg/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-[11px] font-mono font-bold uppercase bg-pastel-blue-light dark:bg-slate-800 text-pastel-ink dark:text-dark-blue border border-pastel-blue/40 dark:border-dark-blue/30 mb-3">
            <Briefcase className="w-3 h-3" />
            Engineering Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-pastel-ink dark:text-dark-text tracking-tight">
            Experience & Engineering History
          </h2>
          <p className="text-sm text-pastel-gray dark:text-dark-muted max-w-xl mt-2 font-sans">
            Structured roles, freelance software contracts, and academic engineering research.
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative border-l-2 border-pastel-blue/40 dark:border-slate-800 ml-4 sm:ml-6 space-y-10">
          {experience.map((exp, idx) => (
            <div key={idx} className="relative pl-6 sm:pl-8 group">
              
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-pastel-yellow border-2 border-white dark:border-dark-bg shadow-sm group-hover:scale-125 transition-transform" />

              {/* Card Container */}
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-pastel-blue/30 dark:border-slate-800 shadow-card hover:border-pastel-blue dark:hover:border-dark-blue transition-all">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-pastel-blue-light dark:bg-slate-800 text-pastel-ink dark:text-dark-blue border border-pastel-blue/30 dark:border-dark-blue/20">
                      {exp.type}
                    </span>
                    <h3 className="text-xl font-bold text-pastel-ink dark:text-dark-text mt-1.5">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-pastel-gray dark:text-dark-muted">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="text-xs font-mono font-semibold text-pastel-ink dark:text-dark-blue mb-3">
                  {exp.company}
                </div>

                <p className="text-xs sm:text-sm text-pastel-gray dark:text-dark-muted font-sans leading-relaxed mb-4">
                  {exp.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-pastel-blue-light/50 dark:bg-slate-800 text-pastel-ink dark:text-dark-muted border border-pastel-blue/30 dark:border-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
