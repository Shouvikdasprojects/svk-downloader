'use client';

import React from 'react';
import { Download, Sparkles, ShieldCheck, Github, ExternalLink, Zap, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-slate-700/80 bg-[#0d0c1c]/95 backdrop-blur-2xl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between">
        
        {/* Logo Branding */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#00f0ff] to-[#ff007f] flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.5)] group-hover:scale-105 transition-transform">
            <Download size={22} className="text-black font-black" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-xl text-white tracking-wider font-mono">
                SVK <span className="gradient-text-primary">DOWNLOADER</span>
              </span>
              <span className="px-2 py-0.5 text-[10px] font-mono font-black rounded-md bg-cyan-950 border border-cyan-500/60 text-cyan-300">
                v2.0 EDGE
              </span>
            </div>
          </div>
        </Link>

        {/* Right Status & Links */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span>EXTRACTOR ACTIVE</span>
          </div>

          <Link 
            href="/docs" 
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-cyan-300 hover:text-white transition-all flex items-center gap-1.5 text-xs font-mono font-bold shadow-sm"
            title="How-To Guides & Device Playback Documentation"
          >
            <BookOpen size={14} className="text-cyan-400" />
            <span>Docs &amp; Guide</span>
          </Link>

          <a 
            href="https://github.com/Shouvikdasprojects/svk-downloader" 
            target="_blank" 
            rel="noreferrer"
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 hover:text-white transition-all flex items-center gap-1.5 text-xs font-mono font-bold shadow-sm"
            title="GitHub Repository"
          >
            <Github size={16} />
            <span className="hidden md:inline">GitHub</span>
          </a>

          <a 
            href="https://shouvikdasportfolio.qzz.io" 
            target="_blank" 
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-pink-500/20 hover:from-cyan-500/30 hover:to-pink-500/30 border border-cyan-500/40 text-white text-xs font-mono font-extrabold transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,240,255,0.25)]"
          >
            <span>Portfolio</span>
            <ExternalLink size={13} />
          </a>
        </div>

      </div>
    </header>
  );
}
