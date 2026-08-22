'use client';

import React, { useState } from 'react';
import { ExtractedMediaInfo } from '@/lib/types';
import { Play, Clock, Eye, User, Share2, ExternalLink, ShieldCheck, CheckCircle2, Smartphone, Monitor, Apple, Sparkles } from 'lucide-react';

interface MediaPreviewCardProps {
  info: ExtractedMediaInfo;
}

export default function MediaPreviewCard({ info }: MediaPreviewCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Extract YouTube ID if available for embedded preview
  const ytMatch = info.url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([^"&?\/\s]{11})/i);
  const ytId = ytMatch ? ytMatch[1] : null;

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-[#141328] border-2 border-slate-700/80 shadow-2xl overflow-hidden relative group text-left">
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        
        {/* Left: Universal Embedded Player & Thumbnail preview */}
        <div className="md:col-span-6 relative rounded-2xl overflow-hidden aspect-video bg-black/80 border border-slate-600 shadow-xl flex items-center justify-center">
          
          {isPlaying && (
            ytId ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1`}
                title={info.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : info.previewUrl ? (
              <video
                src={info.previewUrl}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain bg-black"
              />
            ) : (
              <div className="text-center p-4 text-xs font-mono text-cyan-300">
                Direct stream ready. Select download quality below.
              </div>
            )
          )}

          {!isPlaying && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={info.thumbnail}
                alt={info.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Play Button Overlay */}
              <button
                onClick={() => setIsPlaying(true)}
                className="absolute z-10 w-16 h-16 rounded-full bg-gradient-to-tr from-[#00f0ff] to-[#ff007f] text-black flex items-center justify-center shadow-[0_0_30px_rgba(0,240,255,0.6)] hover:scale-110 active:scale-95 transition-all cursor-pointer"
                title="Preview Video in Universal Player"
              >
                <Play size={28} className="fill-current ml-1" />
              </button>

              {/* Platform Badge */}
              <div className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-black/90 backdrop-blur-md border border-slate-600 text-xs font-mono font-bold text-white uppercase tracking-wider shadow-lg">
                {info.platformName}
              </div>

              {/* Duration Badge */}
              {info.duration && (
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-black/90 text-xs font-mono text-slate-100 flex items-center gap-1.5 border border-slate-700">
                  <Clock size={13} className="text-cyan-400" /> {info.duration}
                </div>
              )}
            </>
          )}

        </div>

        {/* Right: Metadata & Device Compatibility Pill */}
        <div className="md:col-span-6 flex flex-col justify-between gap-4 text-left">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-mono font-bold uppercase flex items-center gap-1.5 shadow-sm">
                <CheckCircle2 size={13} className="text-emerald-400" /> H.264 &amp; AAC Verified
              </span>
              {info.views && (
                <span className="text-slate-300 text-xs font-mono flex items-center gap-1">
                  <Eye size={13} className="text-cyan-400" /> {info.views}
                </span>
              )}
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-white leading-snug line-clamp-2">
              {info.title}
            </h3>
          </div>

          {/* Author Details */}
          <div className="flex items-center gap-3 py-3 border-y border-slate-700/80">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#00f0ff] to-[#ff007f] flex items-center justify-center text-black font-black text-sm shadow-md">
              <User size={18} />
            </div>
            <div>
              <span className="text-sm font-bold text-white block">{info.author}</span>
              {info.authorUrl && (
                <a 
                  href={info.authorUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-xs font-mono text-cyan-300 hover:text-cyan-200 hover:underline flex items-center gap-1 mt-0.5"
                >
                  Source Link <ExternalLink size={11} />
                </a>
              )}
            </div>
          </div>

          {/* Universal Device Compatibility Badges */}
          <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-700 flex flex-col gap-2">
            <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-emerald-400" /> 100% Cross-Device Playable:
            </span>
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-slate-200">
              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 border border-slate-700"><Apple size={13} className="text-white" /> iPhone / Mac</span>
              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 border border-slate-700"><Smartphone size={13} className="text-green-400" /> Android</span>
              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-slate-800 border border-slate-700"><Monitor size={13} className="text-cyan-400" /> Windows / VLC</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
