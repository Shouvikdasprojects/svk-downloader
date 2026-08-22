'use client';

import React from 'react';
import { Youtube, Instagram, Twitter, Facebook, Globe, Shield, Sparkles, Zap, Film } from 'lucide-react';

const PLATFORMS = [
  {
    name: 'YouTube & Shorts',
    desc: '4K/1080p/720p MP4 Video, 320kbps MP3 Audio & HD Thumbnails',
    icon: <Youtube className="text-red-500" size={26} />,
    gradient: 'from-red-500/15 to-slate-900',
    border: 'border-red-500/40'
  },
  {
    name: 'Instagram Reels',
    desc: 'Original Reels, Carousel Posts, Stories & Background Sounds',
    icon: <Instagram className="text-pink-500" size={26} />,
    gradient: 'from-pink-500/15 to-slate-900',
    border: 'border-pink-500/40'
  },
  {
    name: 'TikTok Clips',
    desc: 'Crisp HD Video without watermark + High-speed audio extraction',
    icon: <Film className="text-cyan-400" size={26} />,
    gradient: 'from-cyan-500/15 to-slate-900',
    border: 'border-cyan-500/40'
  },
  {
    name: 'X / Twitter Videos',
    desc: 'Tweet Video streams, embedded clips and looping GIFs in MP4',
    icon: <Twitter className="text-blue-400" size={26} />,
    gradient: 'from-blue-500/15 to-slate-900',
    border: 'border-blue-500/40'
  },
  {
    name: 'Facebook Watch',
    desc: 'Public Facebook reels, full-length live recordings and clips',
    icon: <Facebook className="text-blue-500" size={26} />,
    gradient: 'from-blue-600/15 to-slate-900',
    border: 'border-blue-600/40'
  },
  {
    name: 'Direct Media & Web',
    desc: 'Direct MP4, WebM, MP3, and CDN media streaming interception',
    icon: <Globe className="text-emerald-400" size={26} />,
    gradient: 'from-emerald-500/15 to-slate-900',
    border: 'border-emerald-500/40'
  }
];

export default function PlatformGrid() {
  return (
    <div className="w-full max-w-5xl mx-auto my-12 text-left">
      <div className="flex flex-col items-center text-center mb-8">
        <span className="text-xs font-mono font-extrabold text-[#00f0ff] uppercase tracking-widest flex items-center gap-1.5">
          <Zap size={14} /> SUPPORTED NETWORK ECOSYSTEM
        </span>
        <h3 className="text-2xl sm:text-4xl font-black text-white mt-1.5">
          Universal Platform <span className="gradient-text-primary">Extraction</span>
        </h3>
        <p className="text-slate-300 text-xs sm:text-sm mt-2 max-w-xl font-medium">
          Extract, parse and stream media files from all major social and video streaming services with 100% native playback.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PLATFORMS.map((p) => (
          <div
            key={p.name}
            className={`p-6 rounded-3xl bg-[#141328] bg-gradient-to-br ${p.gradient} border-2 ${p.border} shadow-xl hover:scale-[1.02] transition-all flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-2xl bg-black/60 border border-slate-700 shadow-md">
                {p.icon}
              </div>
              <span className="text-xs font-mono text-emerald-300 bg-emerald-950/80 px-2.5 py-1 rounded-lg border border-emerald-500/40 font-bold">
                100% Active
              </span>
            </div>

            <div>
              <h4 className="text-lg font-extrabold text-white mb-1.5">{p.name}</h4>
              <p className="text-xs text-slate-300 leading-relaxed font-medium">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
