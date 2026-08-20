'use client';

import React, { useState } from 'react';
import { MediaFormat, ExtractedMediaInfo, DownloadHistoryItem } from '@/lib/types';
import { Download, Video, Music, Image as ImageIcon, CheckCircle, Sparkles, Loader2, ArrowDownToLine } from 'lucide-react';

interface DownloadOptionsGridProps {
  info: ExtractedMediaInfo;
  onDownloaded: (item: DownloadHistoryItem) => void;
}

export default function DownloadOptionsGrid({ info, onDownloaded }: DownloadOptionsGridProps) {
  const [activeTab, setActiveTab] = useState<'video' | 'audio' | 'image'>('video');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const filteredFormats = info.formats.filter((f) => f.type === activeTab);

  const handleDownload = (format: MediaFormat) => {
    setDownloadingId(format.id);

    // Save to history item
    const historyItem: DownloadHistoryItem = {
      id: `${Date.now()}_${format.id}`,
      url: info.url,
      title: info.title,
      thumbnail: info.thumbnail,
      platform: info.platform,
      formatSelected: `${format.quality} (${format.extension.toUpperCase()})`,
      downloadDate: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    onDownloaded(historyItem);

    // Trigger browser download via anchor
    const link = document.createElement('a');
    link.href = format.downloadUrl;
    link.setAttribute('download', `${info.title.slice(0, 30)}.${format.extension}`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      setDownloadingId(null);
    }, 2000);
  };

  return (
    <div className="p-6 rounded-3xl bg-[#090518]/90 border border-white/15 backdrop-blur-2xl shadow-2xl text-left">
      
      {/* Tab Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div>
          <h4 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <ArrowDownToLine size={18} className="text-primary" /> Select Download Quality &amp; Format
          </h4>
          <p className="text-xs text-gray-400 font-mono mt-0.5">High-speed hardware-transcoded streams</p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/5 border border-white/10">
          <button
            onClick={() => setActiveTab('video')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'video' 
                ? 'bg-primary text-black shadow-[0_0_12px_var(--primary-glow)]' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Video size={13} /> Video (MP4)
          </button>

          <button
            onClick={() => setActiveTab('audio')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'audio' 
                ? 'bg-secondary text-white shadow-[0_0_12px_var(--secondary-glow)]' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Music size={13} /> Audio (MP3)
          </button>

          <button
            onClick={() => setActiveTab('image')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'image' 
                ? 'bg-cyan-400 text-black shadow-[0_0_12px_rgba(0,240,255,0.4)]' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <ImageIcon size={13} /> Cover (HD)
          </button>
        </div>
      </div>

      {/* Formats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filteredFormats.map((fmt) => {
          const isDownloading = downloadingId === fmt.id;

          return (
            <div
              key={fmt.id}
              className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-primary/50 transition-all flex items-center justify-between gap-3 group"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white font-mono">{fmt.quality}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-cyan-300 font-bold uppercase">
                    {fmt.extension}
                  </span>
                </div>
                <span className="text-xs text-gray-400 block mt-1 line-clamp-1">{fmt.label}</span>
                {fmt.filesizeApprox && (
                  <span className="text-[10px] font-mono text-emerald-400 block mt-0.5">
                    Est. Size: {fmt.filesizeApprox}
                  </span>
                )}
              </div>

              <button
                onClick={() => handleDownload(fmt)}
                disabled={isDownloading}
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-black text-white font-mono text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer group-hover:shadow-[0_0_15px_var(--primary-glow)] disabled:opacity-50 shrink-0"
              >
                {isDownloading ? (
                  <>
                    <Loader2 size={13} className="animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Download size={13} />
                    <span>Download</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
}
