"use client";

import React, { useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Sun, Moon, Github, Linkedin, Mail, FileText, Menu, X } from "lucide-react";

interface HeaderProps {
  onOpenResume: () => void;
}

export function Header({ onOpenResume }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#hero" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-pastel-white/85 dark:bg-dark-bg/85 border-b border-pastel-blue/30 dark:border-dark-blue/20 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand & Status Pill */}
        <div className="flex items-center gap-3">
          <a
            href="#hero"
            className="font-sans font-extrabold tracking-tight text-base sm:text-lg text-pastel-ink dark:text-dark-text hover:text-pastel-gray transition-colors"
          >
            BRASEN GRIZELDA A
          </a>
          <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-pastel-blue-light/80 dark:bg-slate-800 text-pastel-ink dark:text-dark-blue border border-pastel-blue/40 dark:border-dark-blue/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            SDE / AI Engineer
          </span>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-mono font-medium text-pastel-gray dark:text-dark-muted hover:text-pastel-ink dark:hover:text-dark-text transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions & Social Links */}
        <div className="flex items-center gap-3">
          
          {/* Social Icons */}
          <div className="hidden sm:flex items-center gap-2 border-r border-pastel-blue/30 dark:border-slate-700 pr-3">
            <a
              href={PORTFOLIO_DATA.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-md text-pastel-gray dark:text-dark-muted hover:text-pastel-ink dark:hover:text-dark-text hover:bg-pastel-blue-light/50 dark:hover:bg-slate-800 transition-all"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-md text-pastel-gray dark:text-dark-muted hover:text-pastel-ink dark:hover:text-dark-text hover:bg-pastel-blue-light/50 dark:hover:bg-slate-800 transition-all"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.socialLinks.email}`}
              className="p-1.5 rounded-md text-pastel-gray dark:text-dark-muted hover:text-pastel-ink dark:hover:text-dark-text hover:bg-pastel-blue-light/50 dark:hover:bg-slate-800 transition-all"
              title="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Theme Switcher Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-pastel-blue-light/60 dark:bg-slate-800 text-pastel-ink dark:text-dark-blue border border-pastel-blue/40 dark:border-dark-blue/30 hover:scale-105 active:scale-95 transition-all shadow-sm"
            aria-label="Toggle Light and Dark Mode"
            title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
          >
            {theme === "light" ? (
              <Moon className="w-4 h-4 text-slate-700" />
            ) : (
              <Sun className="w-4 h-4 text-amber-300" />
            )}
          </button>

          {/* Primary CTA: Resume */}
          <button
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold bg-pastel-yellow hover:bg-pastel-yellow-hover text-pastel-ink dark:text-slate-900 shadow-soft hover:shadow-yellow-glow active:scale-95 transition-all border border-pastel-yellow-hover/40"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-pastel-ink dark:text-dark-text hover:bg-pastel-blue-light/50 dark:hover:bg-slate-800"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-6 bg-pastel-white/95 dark:bg-dark-bg/95 border-b border-pastel-blue/30 dark:border-slate-800 shadow-lg">
          <nav className="flex flex-col gap-3 py-2">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-mono font-medium text-pastel-ink dark:text-dark-text hover:text-pastel-gray py-1 border-b border-pastel-blue/20 dark:border-slate-800"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="mt-2 w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-mono font-bold bg-pastel-yellow text-pastel-ink"
            >
              <FileText className="w-4 h-4" />
              View Resume
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
