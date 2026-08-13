"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { ArrowDown, FileText, Code, Cpu, Database, Sparkles } from "lucide-react";

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { hero } = PORTFOLIO_DATA;

  return (
    <section id="hero" className="relative pt-12 sm:pt-20 pb-16 sm:pb-24 overflow-hidden">
      
      {/* Background Subtle Grid Texture */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Pill Chip */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider bg-pastel-blue-light dark:bg-slate-800/90 text-pastel-ink dark:text-dark-blue border border-pastel-blue/40 dark:border-dark-blue/30 mb-6 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-pastel-yellow dark:bg-amber-300 inline-block" />
          {hero.chip}
        </div>

        {/* Name Header */}
        <h2 className="text-xs font-mono tracking-widest text-pastel-gray dark:text-dark-muted font-bold uppercase mb-2">
          {hero.name}
        </h2>

        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-pastel-ink dark:text-dark-text max-w-4xl leading-[1.15] mb-6">
          I build <span className="bg-pastel-yellow/60 dark:bg-amber-400/20 px-2 py-0.5 rounded-lg border-b-2 border-pastel-yellow-hover dark:border-amber-300">software</span>,{" "}
          <span className="bg-pastel-blue-light dark:bg-blue-900/40 px-2 py-0.5 rounded-lg border-b-2 border-pastel-blue dark:border-dark-blue">AI systems</span>, and data-driven products.
        </h1>

        {/* Supporting Text */}
        <p className="text-base sm:text-lg text-pastel-gray dark:text-dark-muted max-w-2xl font-sans leading-relaxed mb-8">
          {hero.subtext}
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center gap-4 mb-14">
          <a
            href="#work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-mono font-bold bg-pastel-yellow hover:bg-pastel-yellow-hover text-pastel-ink dark:text-slate-900 shadow-soft hover:shadow-yellow-glow transition-all duration-200 transform hover:-translate-y-0.5 border border-pastel-yellow-hover/50"
          >
            {hero.ctaPrimary}
            <ArrowDown className="w-4 h-4" />
          </a>

          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-mono font-semibold bg-white dark:bg-slate-800 text-pastel-ink dark:text-dark-text border border-pastel-blue dark:border-dark-blue/40 hover:bg-pastel-blue-light/50 dark:hover:bg-slate-700 transition-all duration-200 shadow-sm"
          >
            <FileText className="w-4 h-4 text-pastel-ink dark:text-dark-blue" />
            {hero.ctaSecondary}
          </button>
        </div>

        {/* Quick Engineering Stat Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl">
          {hero.quickStats.map((stat, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-white dark:bg-slate-900/80 border border-pastel-blue/30 dark:border-slate-800 shadow-card hover:border-pastel-blue dark:hover:border-dark-blue transition-all"
            >
              <div className="text-[11px] font-mono text-pastel-gray dark:text-dark-muted uppercase tracking-wider mb-1">
                {stat.label}
              </div>
              <div className="text-sm font-bold text-pastel-ink dark:text-dark-text font-mono">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
