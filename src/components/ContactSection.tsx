"use client";

import React, { useState } from "react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { Mail, Github, Linkedin, Copy, Check, Send, Sparkles } from "lucide-react";

export function ContactSection() {
  const { socialLinks } = PORTFOLIO_DATA;
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(socialLinks.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", message: "" });
      setFormSubmitted(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 border-t border-pastel-blue/30 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Links & Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-[11px] font-mono font-bold uppercase bg-pastel-blue-light dark:bg-slate-800 text-pastel-ink dark:text-dark-blue border border-pastel-blue/40 dark:border-dark-blue/30 mb-3">
                <Mail className="w-3 h-3" />
                Get In Touch
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-pastel-ink dark:text-dark-text tracking-tight">
                Let&apos;s Build Together
              </h2>
              <p className="text-sm text-pastel-gray dark:text-dark-muted font-sans mt-2 leading-relaxed">
                Open for Software Engineering (SDE), AI/ML Engineer, and Data Analytics positions. Reach out directly via email or social channels.
              </p>
            </div>

            {/* Quick Copy Email Box */}
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-pastel-blue/40 dark:border-slate-800 shadow-card flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono text-pastel-gray dark:text-dark-muted uppercase font-bold block">
                  Primary Email
                </span>
                <span className="text-sm font-mono font-bold text-pastel-ink dark:text-dark-text">
                  {socialLinks.email}
                </span>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2.5 rounded-xl bg-pastel-blue-light dark:bg-slate-800 text-pastel-ink dark:text-dark-blue border border-pastel-blue/30 dark:border-dark-blue/20 hover:bg-pastel-yellow transition-all"
                title="Copy Email Address"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Social Buttons List */}
            <div className="space-y-3">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-pastel-blue/30 dark:border-slate-800 text-xs font-mono text-pastel-ink dark:text-dark-text hover:border-pastel-blue dark:hover:border-dark-blue transition-all"
              >
                <span className="flex items-center gap-2.5 font-bold">
                  <Github className="w-4 h-4 text-pastel-ink dark:text-dark-blue" />
                  GitHub Repository Profile
                </span>
                <span className="text-pastel-gray dark:text-dark-muted">github.com/grizie07 →</span>
              </a>

              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-pastel-blue/30 dark:border-slate-800 text-xs font-mono text-pastel-ink dark:text-dark-text hover:border-pastel-blue dark:hover:border-dark-blue transition-all"
              >
                <span className="flex items-center gap-2.5 font-bold">
                  <Linkedin className="w-4 h-4 text-pastel-ink dark:text-dark-blue" />
                  LinkedIn Professional Network
                </span>
                <span className="text-pastel-gray dark:text-dark-muted">linkedin.com/in/brasen-grizelda →</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-pastel-blue/40 dark:border-slate-800 shadow-card">
            {formSubmitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-pastel-yellow dark:bg-amber-400/20 text-pastel-ink dark:text-amber-200 flex items-center justify-center mx-auto">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-pastel-ink dark:text-dark-text">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs text-pastel-gray dark:text-dark-muted max-w-sm mx-auto font-sans">
                  Thank you for reaching out. I will review your message and respond promptly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-pastel-ink dark:text-dark-text mb-4">
                  Send a Direct Message
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-bold text-pastel-ink dark:text-dark-text mb-1">
                      YOUR NAME
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-pastel-white dark:bg-slate-950 text-xs font-mono border border-pastel-blue/30 dark:border-slate-800 text-pastel-ink dark:text-dark-text focus:outline-none focus:border-pastel-blue dark:focus:border-dark-blue transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold text-pastel-ink dark:text-dark-text mb-1">
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-pastel-white dark:bg-slate-950 text-xs font-mono border border-pastel-blue/30 dark:border-slate-800 text-pastel-ink dark:text-dark-text focus:outline-none focus:border-pastel-blue dark:focus:border-dark-blue transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold text-pastel-ink dark:text-dark-text mb-1">
                    MESSAGE / INQUIRY
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your project, role opportunities, or collaboration..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-pastel-white dark:bg-slate-950 text-xs font-sans border border-pastel-blue/30 dark:border-slate-800 text-pastel-ink dark:text-dark-text focus:outline-none focus:border-pastel-blue dark:focus:border-dark-blue transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl text-xs font-mono font-bold bg-pastel-yellow hover:bg-pastel-yellow-hover text-pastel-ink dark:text-slate-900 shadow-soft hover:shadow-yellow-glow transition-all flex items-center justify-center gap-2 border border-pastel-yellow-hover/50"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send Direct Message
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
