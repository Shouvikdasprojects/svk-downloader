'use client';

import React from 'react';
import { DownloadHistoryItem } from '@/lib/types';
import { History, Trash2, ArrowUpRight, ExternalLink } from 'lucide-react';

interface DownloadHistoryProps {
  history: DownloadHistoryItem[];
  onClear: () => void;
  onSelect: (url: string) => void;
}

export default function DownloadHistory({ history, onClear, onSelect }: DownloadHistoryProps) {
  if (!history || history.length === 0) return null;

  return (
    <div className="p-6 rounded-3xl bg-[#090518]/70 border border-white/10 backdrop-blur-xl shadow-xl text-left">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
        <div className="flex items-center gap-2">
          <History size={16} className="text-primary" />
          <h4 className="text-sm font-bold text-white font-mono">Recent Extraction Session</h4>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 text-gray-400">
            {history.length}
          </span>
        </div>

        <button
          onClick={onClear}
          className="text-xs font-mono text-gray-500 hover:text-red-400 flex items-center gap-1 transition-colors cursor-pointer"
          title="Clear Session History"
        >
          <Trash2 size={12} />
          <span>Clear</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {history.slice(0, 6).map((item) => (
          <div
            key={item.id}
            onClick={() => onSelect(item.url)}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-primary/40 transition-all flex items-center gap-3 cursor-pointer group"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-12 h-12 rounded-lg object-cover shrink-0 bg-slate-900 border border-white/10"
            />
            <div className="min-w-0 flex-1">
              <span className="text-xs font-bold text-white block truncate group-hover:text-primary transition-colors">
                {item.title}
              </span>
              <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 mt-1">
                <span className="text-cyan-400">{item.formatSelected}</span>
                <span>{item.downloadDate}</span>
              </div>
            </div>
            <ArrowUpRight size={14} className="text-gray-500 group-hover:text-primary shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        ))}
      </div>
    </div>
  );
}
