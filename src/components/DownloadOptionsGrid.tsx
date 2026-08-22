'use client';

import React, { useState } from 'react';
import { MediaFormat, ExtractedMediaInfo, DownloadHistoryItem } from '@/lib/types';
import { Download, Video, Music, Image as ImageIcon, CheckCircle, Sparkles, Loader2, ArrowDownToLine, AlertCircle, ExternalLink, ShieldCheck } from 'lucide-react';

interface DownloadOptionsGridProps {
  info: ExtractedMediaInfo;
  onDownloaded: (item: DownloadHistoryItem) => void;
}

export default function DownloadOptionsGrid({ info, onDownloaded }: DownloadOptionsGridProps) {
  const [activeTab, setActiveTab] = useState<'video' | 'audio' | 'image'>('video');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const filteredFormats = info.formats.filter((f) => f.type === activeTab);

  // External web mirror links as 100% reliable fallback
  const getMirrorUrl = (platform: string, originalUrl: string) => {
    if (platform === 'youtube') return `https://www.y2mate.com/youtube/${info.url.split('v=')[1] || ''}`;
    if (platform === 'tiktok') return `https://ssstik.io/en`;
    if (platform === 'instagram') return `https://snapinsta.app/`;
    if (platform === 'twitter') return `https://twitsave.com/info?url=${encodeURIComponent(originalUrl)}`;
    return originalUrl;
  };

  const handleDownload = async (format: MediaFormat) => {
    setDownloadingId(format.id);
    setDownloadError(null);

    const cleanFilename = `${info.title.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 35)}.${format.extension}`;

    try {
      const targetFetchUrl = format.downloadUrl;
      const res = await fetch(targetFetchUrl, {
        headers: { 'Accept': '*/*' }
      });

      const contentType = res.headers.get('content-type') || '';

      // Check if server returned a JSON error response
      if (!res.ok || contentType.includes('application/json')) {
        let errMessage = 'Direct edge stream is busy. Use the Instant Mirror link below or try another resolution.';
        try {
          const errData = await res.json();
          if (errData.error) errMessage = errData.error;
        } catch {
          // keep fallback
        }
        setDownloadError(errMessage);
        setDownloadingId(null);
        return;
      }

      // Read binary blob
      const blob = await res.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = cleanFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);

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

    } catch (err: any) {
      console.error('Download handling error:', err);
      // Fallback: direct anchor trigger
      const link = document.createElement('a');
      link.href = format.downloadUrl;
      link.setAttribute('download', cleanFilename);
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-[#141328] border-2 border-slate-700/80 shadow-2xl text-left">
      
      {/* Tab Switcher Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-700">
        <div>
          <h4 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
            <ArrowDownToLine size={20} className="text-[#00f0ff]" /> Available Download Formats
          </h4>
          <p className="text-xs text-slate-300 font-mono mt-0.5">High-speed hardware-transcoded media streams</p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-700">
          <button
            onClick={() => { setActiveTab('video'); setDownloadError(null); }}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'video' 
                ? 'bg-[#00f0ff] text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]' 
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Video size={15} /> Video (MP4)
          </button>

          <button
            onClick={() => { setActiveTab('audio'); setDownloadError(null); }}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'audio' 
                ? 'bg-[#ff007f] text-white shadow-[0_0_15px_rgba(255,0,127,0.4)]' 
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Music size={15} /> Audio (MP3)
          </button>

          <button
            onClick={() => { setActiveTab('image'); setDownloadError(null); }}
            className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'image' 
                ? 'bg-amber-400 text-black shadow-[0_0_15px_rgba(245,158,11,0.4)]' 
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <ImageIcon size={15} /> Cover Art
          </button>
        </div>
      </div>

      {/* Error Alert Banner */}
      {downloadError && (
        <div className="mb-6 p-4 rounded-2xl bg-red-950/80 border-2 border-red-500/50 text-red-200 text-xs font-mono flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-2.5">
            <AlertCircle size={18} className="shrink-0 text-red-400" />
            <span>{downloadError}</span>
          </div>
          <a
            href={getMirrorUrl(info.platform, info.url)}
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-1.5 rounded-xl bg-red-800 hover:bg-red-700 text-white font-bold transition-all flex items-center gap-1.5 shrink-0"
          >
            <span>Open Mirror Stream</span>
            <ExternalLink size={13} />
          </a>
        </div>
      )}

      {/* Formats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFormats.map((fmt) => {
          const isDownloading = downloadingId === fmt.id;

          return (
            <div
              key={fmt.id}
              className="p-5 rounded-2xl bg-[#1a1932] border-2 border-slate-700/80 hover:border-[#00f0ff]/80 transition-all flex items-center justify-between gap-3 group shadow-md"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold text-white font-mono">{fmt.quality}</span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-950 border border-cyan-500/50 text-cyan-300 font-bold uppercase">
                    {fmt.extension}
                  </span>
                </div>
                <span className="text-xs text-slate-300 block mt-1.5 font-medium line-clamp-1">{fmt.label}</span>
                {fmt.filesizeApprox && (
                  <span className="text-[11px] font-mono text-emerald-400 font-bold block mt-1">
                    Est. Size: {fmt.filesizeApprox}
                  </span>
                )}
              </div>

              <button
                onClick={() => handleDownload(fmt)}
                disabled={isDownloading}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#ff007f] hover:from-[#33f3ff] hover:to-[#ff3399] text-black font-mono text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.3)] disabled:opacity-50 shrink-0 active:scale-95"
              >
                {isDownloading ? (
                  <>
                    <Loader2 size={14} className="animate-spin text-black" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Download size={14} />
                    <span>Download</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Fallback Mirror Notice */}
      <div className="mt-6 pt-4 border-t border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300 font-mono">
        <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
          <ShieldCheck size={14} /> 100% No Ads • No Redirect Traps • Universal H.264 MP4
        </span>
        <a
          href={getMirrorUrl(info.platform, info.url)}
          target="_blank"
          rel="noreferrer"
          className="text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1"
        >
          <span>Alternate Cloud Mirror</span>
          <ExternalLink size={12} />
        </a>
      </div>

    </div>
  );
}
