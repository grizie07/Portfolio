"use client";

import React from "react";
import { ArrowRight, Server, Database, Smartphone, ShieldCheck, Cpu, FileSpreadsheet, Layers, Sparkles } from "lucide-react";

interface ArchitectureDiagramProps {
  projectId: string;
}

export function ArchitectureDiagram({ projectId }: ArchitectureDiagramProps) {
  if (projectId === "rover") {
    return (
      <div className="my-6 p-6 rounded-xl bg-pastel-blue-light/40 dark:bg-slate-800/60 border border-pastel-blue/40 dark:border-dark-blue/20 transition-all">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-pastel-ink dark:text-dark-blue" />
            <span className="text-xs font-mono uppercase tracking-wider font-semibold text-pastel-ink dark:text-dark-text">
              System Architecture Flow
            </span>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-pastel-yellow dark:bg-amber-400/20 text-pastel-ink dark:text-amber-200 border border-pastel-yellow-hover/30">
            Real-time Telemetry & Escrow Pipeline
          </span>
        </div>

        {/* Nodes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { title: "Mobile App", sub: "React Native Client", icon: Smartphone, bg: "bg-white dark:bg-slate-900" },
            { title: "API Gateway", sub: "Express REST / JWT", icon: Server, bg: "bg-white dark:bg-slate-900" },
            { title: "MongoDB", sub: "User & Trip Store", icon: Database, bg: "bg-white dark:bg-slate-900" },
            { title: "Socket.IO", sub: "10s GPS Telemetry", icon: Cpu, bg: "bg-pastel-yellow/30 dark:bg-amber-500/10 border-amber-300/50" },
            { title: "Services", sub: "Razorpay Escrow + AI", icon: ShieldCheck, bg: "bg-white dark:bg-slate-900" },
            { title: "Admin Portal", sub: "KYC Review Suite", icon: Layers, bg: "bg-white dark:bg-slate-900" },
          ].map((node, i) => {
            const Icon = node.icon;
            return (
              <div
                key={i}
                className={`relative flex flex-col items-center justify-center p-3 rounded-lg border border-pastel-blue/30 dark:border-slate-700 ${node.bg} shadow-sm text-center transition-all hover:border-pastel-blue dark:hover:border-dark-blue`}
              >
                <Icon className="w-5 h-5 text-pastel-ink dark:text-dark-blue mb-1.5" />
                <span className="text-xs font-bold text-pastel-ink dark:text-dark-text leading-tight">
                  {node.title}
                </span>
                <span className="text-[10px] text-pastel-gray dark:text-dark-muted font-mono mt-0.5">
                  {node.sub}
                </span>
              </div>
            );
          })}
        </div>

        {/* Flow Description Line */}
        <div className="mt-4 pt-3 border-t border-pastel-blue/20 dark:border-slate-700/60 flex items-center justify-between text-[11px] font-mono text-pastel-gray dark:text-dark-muted">
          <span>Mobile App ↓ API Gateway ↓ MongoDB ↓ Socket.IO ↓ Payments ↓ Admin Dashboard</span>
          <span className="hidden sm:inline-block text-pastel-ink dark:text-dark-blue font-semibold">
            Status: Production Architecture
          </span>
        </div>
      </div>
    );
  }

  if (projectId === "rad-pal-qol") {
    return (
      <div className="my-6 p-6 rounded-xl bg-pastel-yellow-light/40 dark:bg-slate-800/60 border border-pastel-yellow/50 dark:border-amber-400/20 transition-all">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-pastel-ink dark:text-amber-300" />
            <span className="text-xs font-mono uppercase tracking-wider font-semibold text-pastel-ink dark:text-dark-text">
              Clinical Workflow Pipeline
            </span>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-pastel-blue/30 dark:bg-blue-900/40 text-pastel-ink dark:text-blue-200 border border-pastel-blue/40">
            Research Dataset Generator
          </span>
        </div>

        {/* Linear Step Flow */}
        <div className="grid grid-cols-1 md:grid-cols-7 gap-2 items-center">
          {[
            { step: "01", name: "Intake Wizard", icon: "Patient" },
            { step: "02", name: "Clinical Forms", icon: "Assessment" },
            { step: "03", name: "QLQ-C30 + ESAS", icon: "Scale Engine" },
            { step: "04", name: "Radiology", icon: "Input Data" },
            { step: "05", name: "MongoDB", icon: "Schema Store" },
            { step: "06", name: "ExcelJS", icon: "Export Engine" },
            { step: "07", name: "SPSS / R Data", icon: "Dataset" },
          ].map((item, idx) => (
            <React.Fragment key={idx}>
              <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-pastel-yellow/40 dark:border-slate-700 text-center shadow-sm">
                <span className="block text-[10px] font-mono text-pastel-gray dark:text-dark-muted">
                  {item.step}
                </span>
                <span className="block text-xs font-bold text-pastel-ink dark:text-dark-text">
                  {item.name}
                </span>
              </div>
              {idx < 6 && (
                <div className="hidden md:flex justify-center text-pastel-gray dark:text-dark-muted">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === "elora-ai") {
    return (
      <div className="my-6 p-6 rounded-xl bg-pastel-blue-light/40 dark:bg-slate-800/60 border border-pastel-blue/40 dark:border-dark-blue/20 transition-all">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pastel-ink dark:text-dark-blue" />
            <span className="text-xs font-mono uppercase tracking-wider font-semibold text-pastel-ink dark:text-dark-text">
              RAG Vector Pipeline Architecture
            </span>
          </div>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-pastel-yellow dark:bg-amber-400/20 text-pastel-ink dark:text-amber-200">
            Vector Cosine Search + LLM Grounding
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { stage: "Ingestion", title: "PDF / DOCX Chunking", desc: "500-token chunks w/ 50-token overlap" },
            { stage: "Vectorization", title: "Embedding Store", desc: "Cosine similarity spatial indexing" },
            { stage: "Retrieval", title: "Context Matching", desc: "Top-k nearest neighbor document lookup" },
            { stage: "Generation", title: "Grounded LLM Response", desc: "Strict context prompt w/ flashcard output" },
          ].map((card, i) => (
            <div
              key={i}
              className="p-3.5 rounded-lg bg-white dark:bg-slate-900 border border-pastel-blue/30 dark:border-slate-700 shadow-sm"
            >
              <span className="text-[10px] font-mono font-bold text-pastel-ink dark:text-dark-blue uppercase">
                {card.stage}
              </span>
              <h4 className="text-xs font-bold text-pastel-ink dark:text-dark-text mt-1">
                {card.title}
              </h4>
              <p className="text-[11px] text-pastel-gray dark:text-dark-muted mt-1 leading-snug">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
