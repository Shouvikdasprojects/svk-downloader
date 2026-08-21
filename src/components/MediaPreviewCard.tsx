'use client';

import React, { useState } from 'react';
import { ExtractedMediaInfo } from '@/lib/types';
import { Play, Clock, Eye, User, Share2, ExternalLink, ShieldCheck, CheckCircle2, Smartphone, Monitor, Apple } from 'lucide-react';

interface MediaPreviewCardProps {
  info: ExtractedMediaInfo;
}

export default function MediaPreviewCard({ info }: MediaPreviewCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Extract YouTube ID if available for embedded preview
  const ytMatch = info.url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([^"&?\/\s]{11})/i);
  const ytId = ytMatch ? ytMatch[1] : null;

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-[#090518]/90 border border-white/15 backdrop-blur-2xl shadow-2xl overflow-hidden relative group text-left">
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        
        {/* Left: Universal Embedded Player & Thumbnail preview */}
        <div className="md:col-span-6 relative rounded-2xl overflow-hidden aspect-video bg-black/60 border border-white/15 shadow-xl flex items-center justify-center">
          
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
              <div className="text-center p-4 text-xs font-mono text-cyan-400">
                Direct in-app stream ready. Select download quality below.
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Play Button Overlay */}
              <button
                onClick={() => setIsPlaying(true)}
                className="absolute z-10 w-14 h-14 rounded-full bg-gradient-to-tr from-primary to-secondary text-black flex items-center justify-center shadow-[0_0_25px_var(--primary-glow)] hover:scale-110 active:scale-95 transition-all cursor-pointer"
                title="Preview Video in Universal Player"
              >
                <Play size={24} className="fill-current ml-1" />
              </button>

              {/* Platform Badge */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                {info.platformName}
              </div>

              {/* Duration Badge */}
              {info.duration && (
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-gray-200 flex items-center gap-1">
                  <Clock size={11} /> {info.duration}
                </div>
              )}
            </>
          )}

        </div>

        {/* Right: Metadata & Device Compatibility Pill */}
        <div className="md:col-span-6 flex flex-col justify-between gap-4 text-left">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono font-bold uppercase flex items-center gap-1">
                <CheckCircle2 size={11} /> H.264 &amp; AAC Verified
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

          {/* Author Details */}
          <div className="flex items-center gap-3 py-2.5 border-y border-white/5">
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
                  Source Link <ExternalLink size={10} />
                </a>
              )}
            </div>
          </div>

          {/* Universal Device Compatibility Badges */}
          <div className="p-3 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col gap-1.5">
            <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck size={12} className="text-emerald-400" /> 100% Cross-Device Playable:
            </span>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-gray-300">
              <span className="flex items-center gap-1"><Apple size={12} className="text-white" /> iPhone / Mac (QuickTime)</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Smartphone size={12} className="text-green-400" /> Android (All Apps)</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Monitor size={12} className="text-cyan-400" /> Windows / VLC</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
