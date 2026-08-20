'use client';

import React from 'react';
import { Youtube, Instagram, Twitter, Facebook, Globe, Shield, Sparkles, Zap, Film } from 'lucide-react';

const PLATFORMS = [
  {
    name: 'YouTube & Shorts',
    desc: '4K/1080p/720p MP4 Video, 320kbps MP3 Audio & HD Thumbnails',
    icon: <Youtube className="text-red-500" size={24} />,
    gradient: 'from-red-500/10 to-red-950/20',
    border: 'border-red-500/20'
  },
  {
    name: 'Instagram Reels',
    desc: 'Original Reels, Carousel Posts, Stories & Background Sounds',
    icon: <Instagram className="text-pink-500" size={24} />,
    gradient: 'from-pink-500/10 to-purple-950/20',
    border: 'border-pink-500/20'
  },
  {
    name: 'TikTok Clips',
    desc: 'Crisp HD Video without watermark + High-speed audio extraction',
    icon: <Film className="text-cyan-400" size={24} />,
    gradient: 'from-cyan-500/10 to-blue-950/20',
    border: 'border-cyan-500/20'
  },
  {
    name: 'X / Twitter Videos',
    desc: 'Tweet Video streams, embedded clips and looping GIFs in MP4',
    icon: <Twitter className="text-blue-400" size={24} />,
    gradient: 'from-blue-500/10 to-slate-950/20',
    border: 'border-blue-500/20'
  },
  {
    name: 'Facebook Watch',
    desc: 'Public Facebook reels, full-length live recordings and clips',
    icon: <Facebook className="text-blue-600" size={24} />,
    gradient: 'from-blue-600/10 to-indigo-950/20',
    border: 'border-blue-600/20'
  },
  {
    name: 'Direct Media & Web',
    desc: 'Direct MP4, WebM, MP3, and CDN media streaming interception',
    icon: <Globe className="text-emerald-400" size={24} />,
    gradient: 'from-emerald-500/10 to-emerald-950/20',
    border: 'border-emerald-500/20'
  }
];

export default function PlatformGrid() {
  return (
    <div className="w-full max-w-5xl mx-auto my-12 text-left">
      <div className="flex flex-col items-center text-center mb-8">
        <span className="text-xs font-mono font-bold text-primary uppercase tracking-widest flex items-center gap-1.5">
          <Zap size={13} /> SUPPORTED NETWORK ECOSYSTEM
        </span>
        <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
          Universal Platform <span className="gradient-text-primary">Extraction</span>
        </h3>
        <p className="text-gray-400 text-xs sm:text-sm mt-1 max-w-lg">
          Extract, parse and stream media files from all major social and video streaming services without ads or captchas.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {PLATFORMS.map((p) => (
          <div
            key={p.name}
            className={`p-5 rounded-2xl bg-gradient-to-br ${p.gradient} border ${p.border} backdrop-blur-xl hover:scale-[1.02] transition-all flex flex-col justify-between`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-black/40 border border-white/10">
                {p.icon}
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Supported
              </span>
            </div>

            <div>
              <h4 className="text-base font-bold text-white mb-1">{p.name}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
