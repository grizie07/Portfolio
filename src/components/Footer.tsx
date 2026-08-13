"use client";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { ArrowUp, Github, Linkedin, Mail, Heart } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-pastel-blue/30 dark:border-slate-800 bg-white dark:bg-dark-bg transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left info */}
        <div>
          <span className="font-sans font-extrabold tracking-tight text-sm text-pastel-ink dark:text-dark-text block">
            BRASEN GRIZELDA A
          </span>
          <span className="text-xs font-mono text-pastel-gray dark:text-dark-muted mt-1 block">
            Software Engineering · AI Systems · Data Analytics Architecture
          </span>
        </div>

        {/* Center Social Links */}
        <div className="flex items-center gap-4">
          <a
            href={PORTFOLIO_DATA.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-pastel-gray dark:text-dark-muted hover:text-pastel-ink dark:hover:text-dark-text transition-colors flex items-center gap-1.5"
          >
            <Github className="w-3.5 h-3.5" />
            GitHub
          </a>
          <a
            href={PORTFOLIO_DATA.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-pastel-gray dark:text-dark-muted hover:text-pastel-ink dark:hover:text-dark-text transition-colors flex items-center gap-1.5"
          >
            <Linkedin className="w-3.5 h-3.5" />
            LinkedIn
          </a>
          <a
            href={`mailto:${PORTFOLIO_DATA.socialLinks.email}`}
            className="text-xs font-mono text-pastel-gray dark:text-dark-muted hover:text-pastel-ink dark:hover:text-dark-text transition-colors flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5" />
            Email
          </a>
        </div>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-pastel-blue-light dark:bg-slate-800 text-pastel-ink dark:text-dark-blue border border-pastel-blue/30 dark:border-slate-700 hover:bg-pastel-yellow transition-all"
        >
          Back to top
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
}
