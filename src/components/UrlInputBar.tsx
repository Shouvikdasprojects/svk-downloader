'use client';

import React, { useState } from 'react';
import { Clipboard, ArrowRight, X, Sparkles, AlertCircle, Loader2 } from 'lucide-react';
import { detectPlatform } from '@/lib/detector';

interface UrlInputBarProps {
  onExtract: (url: string) => void;
  loading: boolean;
}

export default function UrlInputBar({ onExtract, loading }: UrlInputBarProps) {
  const [inputUrl, setInputUrl] = useState('');
  const [error, setError] = useState('');

  const detected = detectPlatform(inputUrl);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInputUrl(text);
        setError('');
      }
    } catch (err) {
      console.warn('Clipboard read failed:', err);
    }
  };

  const handleClear = () => {
    setInputUrl('');
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) {
      setError('Please paste a valid media URL from YouTube, Instagram, TikTok, etc.');
      return;
    }
    setError('');
    onExtract(inputUrl.trim());
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        
        {/* Glowing cyber aura behind input */}
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary via-secondary to-primary opacity-30 group-hover:opacity-60 blur-xl transition-all duration-500 pointer-events-none" />

        <div className="relative flex flex-col sm:flex-row items-center gap-2 p-2 rounded-2xl bg-[#090518]/90 border border-white/15 backdrop-blur-2xl shadow-2xl">
          
          {/* Main Input Field */}
          <div className="relative flex-1 w-full flex items-center">
            <input
              type="text"
              value={inputUrl}
              onChange={(e) => {
                setInputUrl(e.target.value);
                if (error) setError('');
              }}
              placeholder="Paste YouTube, Instagram Reel, TikTok, Twitter/X or Web URL here..."
              className="w-full px-4 py-3.5 bg-transparent text-white placeholder-gray-500 text-sm sm:text-base font-mono focus:outline-none"
              disabled={loading}
            />

            {/* Clear Button */}
            {inputUrl && (
              <button
                type="button"
                onClick={handleClear}
                className="p-1.5 mr-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
                title="Clear input"
              >
                <X size={16} />
              </button>
            )}

            {/* Paste Button */}
            <button
              type="button"
              onClick={handlePaste}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 mr-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-cyan-400 hover:text-white transition-all cursor-pointer shrink-0"
              title="Paste from clipboard"
            >
              <Clipboard size={13} />
              <span>Paste</span>
            </button>
          </div>

          {/* Action Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary hover:brightness-110 active:scale-95 text-black font-black text-sm tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_var(--primary-glow)] disabled:opacity-50 cursor-pointer shrink-0"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Extracting...</span>
              </>
            ) : (
              <>
                <span>Extract Media</span>
                <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Auto-detected Provider Pill */}
      {inputUrl && (
        <div className="flex items-center justify-between mt-3 px-3">
          <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: detected.iconColor }} />
            <span>Detected: <strong className="text-white">{detected.name}</strong></span>
          </div>
          <span className="text-[11px] font-mono text-emerald-400">⚡ Hardware Accelerated Edge Stream</span>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-2 mt-3 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
          <AlertCircle size={14} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
