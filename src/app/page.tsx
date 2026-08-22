'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import UrlInputBar from '@/components/UrlInputBar';
import MediaPreviewCard from '@/components/MediaPreviewCard';
import DownloadOptionsGrid from '@/components/DownloadOptionsGrid';
import DownloadHistory from '@/components/DownloadHistory';
import PlatformGrid from '@/components/PlatformGrid';
import Footer from '@/components/Footer';
import { ExtractedMediaInfo, DownloadHistoryItem } from '@/lib/types';
import { Sparkles, Download, Zap, ShieldCheck, RefreshCw, Layers } from 'lucide-react';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [mediaInfo, setMediaInfo] = useState<ExtractedMediaInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<DownloadHistoryItem[]>([]);

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('svk_download_history');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('History load error:', e);
    }
  }, []);

  const saveHistoryItem = (item: DownloadHistoryItem) => {
    setHistory((prev) => {
      const updated = [item, ...prev.filter((h) => h.id !== item.id)].slice(0, 15);
      try {
        localStorage.setItem('svk_download_history', JSON.stringify(updated));
      } catch (e) {
        console.warn('History save error:', e);
      }
      return updated;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem('svk_download_history');
    } catch (e) {
      console.warn('History clear error:', e);
    }
  };

  const handleExtract = async (url: string) => {
    setLoading(true);
    setError(null);
    setMediaInfo(null);

    try {
      const res = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Extraction failed. Please try again.');
      }

      setMediaInfo(data.data);
    } catch (err: any) {
      setError(err?.message || 'Failed to extract media. Please check the URL.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-16 relative">
        
        {/* Ambient neon backdrop glows */}
        <div className="ambient-glow -top-32 -left-32 bg-cyan-500/15 pointer-events-none" />
        <div className="ambient-glow top-1/3 -right-32 bg-pink-500/15 pointer-events-none" />

        {/* HERO INTRO */}
        <div className="flex flex-col items-center text-center mb-10 gap-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-xs font-mono font-bold tracking-wider uppercase mb-2">
            <Zap size={14} className="text-yellow-400" />
            <span>UNIVERSAL MULTI-PLATFORM MEDIA PARSER</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white leading-tight tracking-tight">
            Download Any Video in <br />
            <span className="gradient-text-primary">Crisp HD MP4 &amp; 320k MP3</span>
          </h1>

          <p className="text-gray-400 text-sm sm:text-base max-w-2xl leading-relaxed mt-2">
            Fast, zero-ad media extraction engine for YouTube, Instagram Reels, TikTok, Twitter/X, Facebook, and direct streams with serverless edge acceleration.
          </p>
        </div>

        {/* URL INPUT BAR */}
        <div className="mb-10 relative z-10">
          <UrlInputBar onExtract={handleExtract} loading={loading} />
        </div>

        {/* ERROR STATE */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-mono text-center">
            {error}
          </div>
        )}

        {/* EXTRACTED RESULT SECTION */}
        {mediaInfo && (
          <div className="flex flex-col gap-6 mb-16 relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <MediaPreviewCard info={mediaInfo} />
            <DownloadOptionsGrid info={mediaInfo} onDownloaded={saveHistoryItem} />
          </div>
        )}

        {/* DOWNLOAD HISTORY WIDGET */}
        <div className="mb-12 relative z-10">
          <DownloadHistory 
            history={history} 
            onClear={clearHistory} 
            onSelect={(url) => handleExtract(url)} 
          />
        </div>

        {/* PLATFORM SHOWCASE GRID */}
        <div className="mb-14 relative z-10">
          <PlatformGrid />
        </div>

        {/* SEO RICH CONTENT & FEATURES SECTION */}
        <section className="mt-16 p-6 sm:p-10 rounded-3xl bg-[#090518]/90 border border-white/15 backdrop-blur-2xl shadow-2xl relative z-10 text-left">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
              The Ultimate Free Online Video &amp; MP3 Downloader
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
              SVK Downloader is engineered for fast, clean, and ad-free media extraction. Whether you need to save a viral <strong>YouTube Short</strong>, download an <strong>Instagram Reel</strong> with clear audio, rip a <strong>TikTok video without watermark</strong>, or archive a <strong>Twitter/X video</strong> in 1080p HD, SVK Downloader delivers high-speed hardware-transcoded files straight to your device.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-white/10">
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="font-bold text-white text-sm mb-1 text-cyan-400">100% Ad-Free &amp; Safe</h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  No popup spam, no dangerous redirect traps, and no malware. Pure direct stream extraction.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="font-bold text-white text-sm mb-1 text-pink-400">Universal H.264 &amp; AAC</h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Guaranteed playable on Apple iPhone (Camera Roll), Android Gallery, Mac QuickTime, and Windows Media Player.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                <h3 className="font-bold text-white text-sm mb-1 text-emerald-400">Edge-Accelerated Speed</h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Hosted on Cloudflare Edge global pipelines with sub-50 millisecond response times.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
