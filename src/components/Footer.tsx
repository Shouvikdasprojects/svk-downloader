'use client';

import React from 'react';
import { ShieldCheck, Heart, Github, ExternalLink, Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t-2 border-slate-700/80 bg-[#0a0a14] py-12 mt-16 text-center text-xs font-mono text-slate-300">
      <div className="max-w-5xl mx-auto px-4 flex flex-col items-center gap-5">
        
        {/* Legal notice */}
        <div className="p-4 rounded-2xl bg-[#141328] border border-slate-700 max-w-2xl text-xs leading-relaxed text-slate-300 shadow-md">
          <p>
            <strong className="text-white">Disclaimer &amp; Fair Use:</strong> SVK Downloader is intended strictly for personal archiving, educational, and fair-use purposes. Please respect copyright laws and creator intellectual property rights.
          </p>
        </div>

        {/* Branding & Creator Attribution */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-slate-200 font-semibold">
          <span>Engineered by <strong className="text-white font-extrabold">Shouvik Das</strong></span>
          <span>•</span>
          <a
            href="https://shouvikdasportfolio.qzz.io"
            target="_blank"
            rel="noreferrer"
            className="text-[#00f0ff] hover:underline flex items-center gap-1 font-bold"
          >
            3D Portfolio <ExternalLink size={13} />
          </a>
          <span>•</span>
          <a
            href="https://github.com/Shouvikdasprojects"
            target="_blank"
            rel="noreferrer"
            className="text-cyan-300 hover:underline flex items-center gap-1 font-bold"
          >
            GitHub Profile <Github size={13} />
          </a>
        </div>

        <span className="text-xs text-slate-400 font-medium">
          Next.js 16 • React 19 • Cloudflare Workers Edge Ready • Zero-Ad Infrastructure
        </span>

      </div>
    </footer>
  );
}
