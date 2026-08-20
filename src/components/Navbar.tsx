'use client';

import React from 'react';
import { Download, Sparkles, ShieldCheck, Github, ExternalLink, Zap } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#05030c]/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        
        {/* Logo Branding */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#00f0ff] to-[#ff007f] flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.5)]">
            <Download size={18} className="text-black font-black" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-black text-lg text-white tracking-wider font-mono">
                SVK <span className="gradient-text-primary">DOWNLOADER</span>
              </span>
              <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold rounded bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                v2.0 EDGE
              </span>
            </div>
          </div>
        </div>

        {/* Right Status & Links */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>EXTRACTOR ONLINE</span>
          </div>

          <a 
            href="/docs" 
            className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-cyan-400 hover:text-white transition-all flex items-center gap-1 text-xs font-mono font-bold"
            title="Universal Device Compatibility Docs"
          >
            <span>Docs &amp; Guide</span>
          </a>

          <a 
            href="https://github.com/Shouvikdasprojects" 
            target="_blank" 
            rel="noreferrer"
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all flex items-center gap-1.5 text-xs font-mono"
            title="GitHub Repository"
          >
            <Github size={15} />
            <span className="hidden md:inline">GitHub</span>
          </a>

          <a 
            href="https://shouvikdasportfolio.qzz.io" 
            target="_blank" 
            rel="noreferrer"
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 hover:from-primary/30 hover:to-secondary/30 border border-primary/30 text-white text-xs font-mono font-bold transition-all flex items-center gap-1.5 shadow-[0_0_10px_rgba(0,240,255,0.2)]"
          >
            <span>Portfolio</span>
            <ExternalLink size={12} />
          </a>
        </div>

      </div>
    </header>
  );
}
