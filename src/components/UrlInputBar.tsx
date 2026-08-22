'use client';

import React, { useState, useEffect } from 'react';
import { Search, Clipboard, X, Loader2, Link2, Sparkles, Check } from 'lucide-react';
import { detectPlatform } from '@/lib/detector';

interface UrlInputBarProps {
  onExtract: (url: string) => void;
  loading: boolean;
}

export default function UrlInputBar({ onExtract, loading }: UrlInputBarProps) {
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const detected = detectPlatform(url);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim() || loading) return;
    onExtract(url.trim());
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text.trim());
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }
    } catch (err) {
      console.warn('Clipboard paste error:', err);
    }
  };

  const handleClear = () => {
    setUrl('');
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        
        {/* Outer Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#00f0ff] via-[#7000ff] to-[#ff007f] rounded-3xl blur-md opacity-40 group-hover:opacity-75 transition-opacity duration-500" />

        {/* Input Box Container */}
        <div className="relative flex flex-col sm:flex-row items-center gap-2.5 p-2 sm:p-3 rounded-2xl sm:rounded-3xl bg-[#141328] border-2 border-slate-700/80 shadow-2xl">
          
          {/* Left Icon & Text Input */}
          <div className="flex items-center gap-3 w-full px-3 py-2 sm:py-1">
            <Link2 className="text-[#00f0ff] shrink-0" size={24} />
            
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste YouTube, TikTok, Instagram, Twitter/X, or Facebook link..."
              className="w-full bg-transparent text-white placeholder:text-slate-400 font-medium text-sm sm:text-base focus:outline-none"
              required
            />

            {/* Clear button if URL typed */}
            {url && (
              <button
                type="button"
                onClick={handleClear}
                className="p-1.5 rounded-full hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                title="Clear input"
              >
                <X size={18} />
              </button>
            )}

            {/* Paste Button */}
            <button
              type="button"
              onClick={handlePaste}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 hover:text-white font-mono text-xs font-bold transition-all shrink-0 cursor-pointer"
              title="Paste from clipboard"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-400" />
                  <span className="text-emerald-400">Pasted!</span>
                </>
              ) : (
                <>
                  <Clipboard size={14} className="text-cyan-400" />
                  <span>Paste</span>
                </>
              )}
            </button>
          </div>

          {/* Submit Action Button */}
          <button
            type="submit"
            disabled={loading || !url.trim()}
            className="w-full sm:w-auto px-7 py-3.5 sm:py-3.5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-[#00f0ff] to-[#ff007f] hover:from-[#38f8ff] hover:to-[#ff3399] text-black font-extrabold text-sm sm:text-base tracking-wide flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.4)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-all active:scale-95 shrink-0"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin text-black" />
                <span>Extracting...</span>
              </>
            ) : (
              <>
                <Sparkles size={18} className="text-black" />
                <span>Extract Media</span>
              </>
            )}
          </button>

        </div>

      </form>

      {/* Detected Platform Tag */}
      {url.trim() && (
        <div className="flex items-center justify-between px-3 mt-3 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="text-slate-400">Detected Platform:</span>
            <span className="px-2.5 py-1 rounded-lg bg-cyan-950/80 border border-cyan-500/50 text-cyan-300 font-bold uppercase tracking-wider">
              {detected.name}
            </span>
          </div>
          <span className="text-emerald-400 font-semibold flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Ready to Extract
          </span>
        </div>
      )}
    </div>
  );
}
