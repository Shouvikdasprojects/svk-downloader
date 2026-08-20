'use client';

import React from 'react';
import { ExtractedMediaInfo } from '@/lib/types';
import { Play, Clock, Eye, User, Share2, ExternalLink, ShieldCheck } from 'lucide-react';

interface MediaPreviewCardProps {
  info: ExtractedMediaInfo;
}

export default function MediaPreviewCard({ info }: MediaPreviewCardProps) {
  return (
    <div className="p-6 rounded-3xl bg-[#090518]/90 border border-white/15 backdrop-blur-2xl shadow-2xl overflow-hidden relative group">
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        
        {/* Left Thumbnail & Player preview */}
        <div className="md:col-span-5 relative rounded-2xl overflow-hidden aspect-video bg-black/40 border border-white/10 shadow-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={info.thumbnail}
            alt={info.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          
          {/* Platform Badge */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono font-bold text-white uppercase">
            {info.platformName}
          </div>

          {/* Duration Badge */}
          {info.duration && (
            <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-gray-200 flex items-center gap-1">
              <Clock size={11} /> {info.duration}
            </div>
          )}
        </div>

        {/* Right Metadata Details */}
        <div className="md:col-span-7 flex flex-col justify-between gap-3 text-left">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold uppercase">
                Ready for Extraction
              </span>
              {info.views && (
                <span className="text-gray-400 text-xs font-mono flex items-center gap-1">
                  <Eye size={12} className="text-cyan-400" /> {info.views}
                </span>
              )}
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white leading-snug line-clamp-2">
              {info.title}
            </h3>
          </div>

          {/* Author info */}
          <div className="flex items-center gap-3 py-2 border-y border-white/5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-black font-black text-xs">
              <User size={14} />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">{info.author}</span>
              {info.authorUrl && (
                <a 
                  href={info.authorUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-[10px] font-mono text-cyan-400 hover:underline flex items-center gap-1"
                >
                  View Source Page <ExternalLink size={10} />
                </a>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono text-gray-400">
            <ShieldCheck size={13} className="text-emerald-400" />
            <span>Encrypted Stream • Verified Safe &amp; Clean Format</span>
          </div>

        </div>

      </div>
    </div>
  );
}
