import React from 'react';
import Modal from './Modal';
import { Download, ExternalLink, FileText, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const { personal } = portfolioData;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Official Curriculum Vitae — Shani Chauhan"
    >
      <div className="space-y-6">
        {/* CV Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-bg-primary/80 border border-border">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-accent-cyan/10 text-accent-cyan">
              <FileText size={22} />
            </div>
            <div>
              <h4 className="font-display font-bold text-sm text-text-primary">
                Shani Chauhan — CV / Resume
              </h4>
              <p className="text-xs text-text-muted">
                B.Tech Computer Science & Engineering · Lovely Professional University
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href={personal.resumePdf}
              download="Shani_Chauhan_Resume.pdf"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-cyan to-accent-violet text-white text-xs font-semibold shadow-lg shadow-accent-cyan/25 hover:scale-105 transition-all cursor-pointer"
            >
              <Download size={14} />
              Download PDF
            </a>
            <a
              href={personal.resumePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl glass text-text-secondary hover:text-accent-cyan transition-all cursor-pointer"
              title="Open in new tab"
            >
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        {/* High-Resolution CV Document Image Preview */}
        <div className="rounded-2xl overflow-hidden border-2 border-border/80 shadow-2xl bg-white">
          <img
            src={personal.resumePreview}
            alt="Shani Chauhan CV"
            className="w-full h-auto object-contain"
          />
        </div>

        {/* Quick CV Summary Checklist */}
        <div className="p-4 rounded-xl bg-bg-primary/50 border border-border space-y-2 text-xs">
          <div className="font-mono text-text-muted uppercase tracking-wider text-[11px] mb-2 font-bold">
            Verified CV Content Highlights:
          </div>
          <div className="grid sm:grid-cols-2 gap-2 text-text-secondary">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-accent-emerald shrink-0" />
              <span>B.Tech CSE at Lovely Professional University</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-accent-emerald shrink-0" />
              <span>Bluetooth Controlled Remote Car (ECE279)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-accent-emerald shrink-0" />
              <span>4 Certifications (Infosys & I am NeoColab)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-accent-emerald shrink-0" />
              <span>83.8% Secondary Academic Distinction</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
