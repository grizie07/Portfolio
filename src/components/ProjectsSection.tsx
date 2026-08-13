"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA, Project } from "@/data/portfolioData";
import { CaseStudyModal } from "./CaseStudyModal";
import { Layers, Sparkles, ExternalLink, Github, ArrowRight, Code2, ShieldAlert } from "lucide-react";

export function ProjectsSection() {
  const { projects } = PORTFOLIO_DATA;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>("ALL");

  const filterTabs = [
    { id: "ALL", label: "All Work (7)" },
    { id: "FLAGSHIP", label: "Flagship Systems (3)" },
    { id: "AI", label: "AI & RAG" },
    { id: "FULLSTACK", label: "Full Stack & Real-time" },
    { id: "DATA", label: "ML & Data Analytics" },
  ];

  const filteredProjects = projects.filter((p) => {
    if (filter === "ALL") return true;
    if (filter === "FLAGSHIP") return p.isFlagship;
    if (filter === "AI") return p.category.includes("AI") || p.category.includes("Computer Vision");
    if (filter === "FULLSTACK") return p.category.includes("Full Stack") || p.category.includes("Real-time");
    if (filter === "DATA") return p.category.includes("Data") || p.category.includes("Machine Learning");
    return true;
  });

  const flagshipProjects = filteredProjects.filter((p) => p.isFlagship);
  const additionalProjects = filteredProjects.filter((p) => !p.isFlagship);

  return (
    <section id="work" className="py-16 sm:py-24 border-t border-pastel-blue/30 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-[11px] font-mono font-bold uppercase bg-pastel-blue-light dark:bg-slate-800 text-pastel-ink dark:text-dark-blue border border-pastel-blue/40 dark:border-dark-blue/30 mb-3">
              <Layers className="w-3 h-3" />
              Engineering Portfolio
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-pastel-ink dark:text-dark-text tracking-tight">
              Selected Work
            </h2>
            <p className="text-sm text-pastel-gray dark:text-dark-muted max-w-xl mt-2 font-sans">
              Applications, AI systems, and engineering projects I&apos;ve built across software, artificial intelligence, and data.
            </p>
          </div>

          {/* Filter Categories */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all whitespace-nowrap ${
                  filter === tab.id
                    ? "bg-pastel-yellow text-pastel-ink dark:text-slate-900 shadow-sm border border-pastel-yellow-hover"
                    : "bg-white dark:bg-slate-800 text-pastel-gray dark:text-dark-muted hover:text-pastel-ink dark:hover:text-dark-text border border-pastel-blue/20 dark:border-slate-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 🌟 FLAGSHIP PROJECTS (Largest Visual Weight & System Showcase) */}
        {flagshipProjects.length > 0 && (
          <div className="space-y-8 mb-14">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-pastel-ink dark:text-dark-blue tracking-wider uppercase">
              <Sparkles className="w-4 h-4 text-pastel-yellow dark:text-amber-300 fill-pastel-yellow dark:fill-amber-300" />
              Flagship System Architecture Showcases
            </div>

            <div className="grid grid-cols-1 gap-8">
              {flagshipProjects.map((project) => (
                <div
                  key={project.id}
                  className="group relative rounded-2xl bg-white dark:bg-slate-900/90 border border-pastel-blue/50 dark:border-slate-800 p-6 sm:p-8 shadow-card hover:shadow-soft dark:hover:shadow-soft-dark hover:border-pastel-blue dark:hover:border-dark-blue transition-all duration-300"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                    
                    {/* Main Content Info */}
                    <div className="flex-1 space-y-4">
                      
                      {/* Top Badges */}
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="text-xs font-mono font-bold px-3 py-1 rounded-md bg-pastel-blue-light dark:bg-slate-800 text-pastel-ink dark:text-dark-blue border border-pastel-blue/40 dark:border-dark-blue/30">
                          {project.number} — {project.category}
                        </span>
                        {project.badge && (
                          <span className="text-xs font-mono font-bold px-3 py-1 rounded-md bg-pastel-yellow dark:bg-amber-400/20 text-pastel-ink dark:text-amber-200 border border-pastel-yellow-hover/50">
                            {project.badge}
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-pastel-ink dark:text-dark-text tracking-tight group-hover:text-slate-800 dark:group-hover:text-dark-blue transition-colors">
                        {project.title}
                      </h3>

                      {/* Problem / Description */}
                      <p className="text-sm sm:text-base text-pastel-gray dark:text-dark-muted font-sans leading-relaxed max-w-3xl">
                        {project.shortDescription}
                      </p>

                      {/* Inline Architecture Nodes Flow */}
                      {project.architectureNodes && (
                        <div className="p-3.5 rounded-xl bg-pastel-white dark:bg-slate-950/70 border border-pastel-blue/30 dark:border-slate-800">
                          <span className="text-[10px] font-mono font-bold text-pastel-ink dark:text-dark-blue uppercase tracking-wider block mb-2">
                            SYSTEM DESIGN BOUNDARY:
                          </span>
                          <div className="flex items-center gap-1.5 flex-wrap text-xs font-mono text-pastel-ink dark:text-dark-text">
                            {project.architectureNodes.map((node, i) => (
                              <React.Fragment key={i}>
                                <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-pastel-blue/30 dark:border-slate-800 text-[11px]">
                                  {node}
                                </span>
                                {i < project.architectureNodes!.length - 1 && (
                                  <span className="text-pastel-gray dark:text-dark-muted">→</span>
                                )}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {project.techStack.map((tech, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-md text-xs font-mono bg-pastel-blue-light/60 dark:bg-slate-800 text-pastel-ink dark:text-dark-muted border border-pastel-blue/30 dark:border-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Block */}
                    <div className="flex flex-col sm:flex-row lg:flex-col items-stretch lg:items-end gap-3 shrink-0">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold bg-pastel-yellow hover:bg-pastel-yellow-hover text-pastel-ink dark:text-slate-900 shadow-soft hover:shadow-yellow-glow transition-all duration-200 border border-pastel-yellow-hover/50"
                      >
                        Explore Case Study
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-white dark:bg-slate-800 text-pastel-ink dark:text-dark-text border border-pastel-blue/40 dark:border-slate-700 hover:bg-pastel-blue-light/50 dark:hover:bg-slate-700 transition-all"
                        >
                          <Github className="w-3.5 h-3.5" />
                          GitHub Repo
                        </a>
                      )}
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 🧩 ADDITIONAL WORK (Clean Grid Blocks) */}
        {additionalProjects.length > 0 && (
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-pastel-ink dark:text-dark-blue tracking-wider uppercase mb-6">
              <Code2 className="w-4 h-4 text-pastel-ink dark:text-dark-blue" />
              Additional Software & ML Engineering Work
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {additionalProjects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-xl bg-white dark:bg-slate-900 border border-pastel-blue/30 dark:border-slate-800 p-6 shadow-card hover:border-pastel-blue dark:hover:border-dark-blue transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-pastel-ink dark:text-dark-blue bg-pastel-blue-light dark:bg-slate-800 px-2.5 py-0.5 rounded border border-pastel-blue/30 dark:border-dark-blue/20">
                        {project.number} — {project.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-pastel-ink dark:text-dark-text">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-pastel-gray dark:text-dark-muted font-sans leading-relaxed">
                      {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-pastel-blue-light/40 dark:bg-slate-800/80 text-pastel-gray dark:text-dark-muted border border-pastel-blue/20 dark:border-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-mono font-bold bg-pastel-blue-light dark:bg-slate-800 text-pastel-ink dark:text-dark-text border border-pastel-blue/40 dark:border-slate-700 hover:bg-pastel-yellow transition-all"
                  >
                    View System Case Study
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal render */}
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </section>
  );
}
