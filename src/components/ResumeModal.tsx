"use client";

import React, { useEffect } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { X, Download, FileText, CheckCircle2, Award, Briefcase, GraduationCap } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const handlePrintDownload = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-pastel-white dark:bg-dark-bg border border-pastel-blue dark:border-dark-blue/30 shadow-2xl overflow-hidden">
        
        {/* Modal Top Header */}
        <div className="px-6 py-4 bg-white dark:bg-slate-900 border-b border-pastel-blue/30 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-pastel-ink dark:text-dark-blue" />
            <h2 className="text-base font-bold font-mono text-pastel-ink dark:text-dark-text">
              Curriculum Vitae — Brasen Grizelda A
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintDownload}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-pastel-yellow hover:bg-pastel-yellow-hover text-pastel-ink dark:text-slate-900 transition-all border border-pastel-yellow-hover/50"
            >
              <Download className="w-3.5 h-3.5" />
              Download / Print PDF
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-pastel-gray dark:text-dark-muted hover:bg-pastel-blue-light/50 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 font-sans bg-white dark:bg-slate-950 text-pastel-ink dark:text-dark-text">
          
          {/* Resume Header */}
          <div className="border-b border-pastel-blue/30 dark:border-slate-800 pb-5">
            <h1 className="text-2xl font-extrabold tracking-tight">BRASEN GRIZELDA A</h1>
            <p className="text-xs font-mono text-pastel-ink dark:text-dark-blue font-bold mt-1">
              Final-year B.Tech Student in Artificial Intelligence & Data Analytics
            </p>
            <p className="text-xs text-pastel-gray dark:text-dark-muted mt-1">
              Software Engineering (SDE) · AI / ML Engineering · Data Engineering
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono text-pastel-gray dark:text-dark-muted mt-2">
              <span>Email: brasen.grizelda@gmail.com</span>
              <span>GitHub: github.com/grizie07</span>
              <span>LinkedIn: linkedin.com/in/brasen-grizelda</span>
            </div>
          </div>

          {/* Core Summary */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-pastel-ink dark:text-dark-blue mb-2 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              Executive Summary
            </h2>
            <p className="text-xs text-pastel-gray dark:text-dark-muted leading-relaxed">
              Final-year B.Tech engineering student specializing in Artificial Intelligence & Data Analytics. Proven track record architecting full-stack systems (ROVER, RAD-PAL-QOL clinical data system), RAG document search engines (Elora-AI), and data analytics pipelines. Focused on clean code, software architecture patterns, and domain-driven system design.
            </p>
          </div>

          {/* Projects Highlight */}
          <div>
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-pastel-ink dark:text-dark-blue mb-3 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" />
              Flagship Engineering Projects
            </h2>
            
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-pastel-white dark:bg-slate-900 border border-pastel-blue/20 dark:border-slate-800">
                <div className="flex justify-between text-xs font-bold font-mono">
                  <span>01. ROVER — P2P Bike Relocation Platform</span>
                  <span className="text-pastel-gray dark:text-dark-muted">Full Stack / Real-time</span>
                </div>
                <p className="text-[11px] text-pastel-gray dark:text-dark-muted mt-1">
                  Built real-time vehicle relocation system featuring 10s Socket.IO GPS telemetry, Razorpay escrow webhook pipeline, KYC verification, and AI rider matching algorithms. (GitHub: github.com/grizie07/Rover)
                </p>
              </div>

              <div className="p-3 rounded-lg bg-pastel-white dark:bg-slate-900 border border-pastel-blue/20 dark:border-slate-800">
                <div className="flex justify-between text-xs font-bold font-mono">
                  <span>02. RAD-PAL-QOL Study Data System</span>
                  <span className="text-pastel-gray dark:text-dark-muted">Freelance Clinical Data System</span>
                </div>
                <p className="text-[11px] text-pastel-gray dark:text-dark-muted mt-1">
                  Engineered clinical palliative research platform digitizing QLQ-C30 & ESAS scoring workflows, body map tracking, multilingual UI, and ExcelJS multi-tab dataset export engine for SPSS statistical research.
                </p>
              </div>

              <div className="p-3 rounded-lg bg-pastel-white dark:bg-slate-900 border border-pastel-blue/20 dark:border-slate-800">
                <div className="flex justify-between text-xs font-bold font-mono">
                  <span>03. AI Study Assistant (Elora-AI)</span>
                  <span className="text-pastel-gray dark:text-dark-muted">AI Engineering / RAG</span>
                </div>
                <p className="text-[11px] text-pastel-gray dark:text-dark-muted mt-1">
                  Architected RAG Q&A service with Python FastAPI, vector embeddings spatial index, PDF chunking, and automated flashcard summary generation. (GitHub: github.com/grizie07/Elora-AI)
                </p>
              </div>
            </div>
          </div>

          {/* Education & Technical Competencies */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-pastel-ink dark:text-dark-blue mb-2 flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5" />
                Education
              </h2>
              <div className="text-xs">
                <span className="font-bold block">B.Tech — Artificial Intelligence & Data Analytics</span>
                <span className="text-pastel-gray dark:text-dark-muted block">Final Year Undergraduate Student</span>
                <span className="text-pastel-gray dark:text-dark-muted text-[11px] block mt-0.5">Focus: Software Systems, Machine Learning, Data Analytics, DBMS</span>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-pastel-ink dark:text-dark-blue mb-2">
                Technical Stack Summary
              </h2>
              <div className="text-xs text-pastel-gray dark:text-dark-muted space-y-1 font-mono">
                <div><strong className="text-pastel-ink dark:text-dark-text">Frontend/Backend:</strong> React, Next.js, Node.js, Express, TypeScript</div>
                <div><strong className="text-pastel-ink dark:text-dark-text">AI & ML:</strong> RAG, Python, FastAPI, Embeddings, OpenCV, MediaPipe</div>
                <div><strong className="text-pastel-ink dark:text-dark-text">Databases & Tools:</strong> MongoDB, PostgreSQL, Git, Docker, Socket.IO</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
