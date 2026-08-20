'use client';

import React from 'react';
import { ShieldCheck, Heart, Github, ExternalLink, Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#05030c] py-10 mt-16 text-center text-xs font-mono text-gray-500">
      <div className="max-w-5xl mx-auto px-4 flex flex-col items-center gap-4">
        
        {/* Legal notice */}
        <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/5 max-w-2xl text-[11px] leading-relaxed text-gray-400">
          <p>
            <strong className="text-gray-300">Disclaimer &amp; Fair Use:</strong> SVK Downloader is intended strictly for personal archiving, educational, and fair-use purposes. Please respect copyright laws and creator intellectual property rights.
          </p>
        </div>

        {/* Branding & Creator Attribution */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-gray-400">
          <span>Engineered by <strong className="text-white">Shouvik Das</strong></span>
          <span>•</span>
          <a
            href="https://shouvikdasportfolio.qzz.io"
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline flex items-center gap-1"
          >
            3D Portfolio <ExternalLink size={11} />
          </a>
          <span>•</span>
          <a
            href="https://github.com/Shouvikdasprojects"
            target="_blank"
            rel="noreferrer"
            className="text-cyan-400 hover:underline flex items-center gap-1"
          >
            GitHub Profile <Github size={11} />
          </a>
        </div>

        <span className="text-[10px] text-gray-600">
          Next.js 16 • React 19 • Cloudflare Workers Edge Ready • Turbopack
        </span>

      </div>
    </footer>
  );
}
