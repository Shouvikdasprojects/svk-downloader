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
    <div className="p-6 rounded-3xl bg-[#141328] border-2 border-slate-700/80 shadow-xl text-left">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <History size={18} className="text-[#00f0ff]" />
          <h4 className="text-sm font-extrabold text-white font-mono">Recent Extraction Session</h4>
          <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-bold">
            {history.length}
          </span>
        </div>

        <button
          onClick={onClear}
          className="text-xs font-mono text-slate-400 hover:text-red-400 flex items-center gap-1.5 transition-colors cursor-pointer"
          title="Clear Session History"
        >
          <Trash2 size={13} />
          <span>Clear History</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {history.slice(0, 6).map((item) => (
          <div
            key={item.id}
            onClick={() => onSelect(item.url)}
            className="p-3.5 rounded-2xl bg-[#1c1b36] border border-slate-700 hover:border-[#00f0ff] transition-all flex items-center gap-3 cursor-pointer group shadow-sm"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-12 h-12 rounded-xl object-cover shrink-0 bg-slate-900 border border-slate-700"
            />
            <div className="min-w-0 flex-1">
              <span className="text-xs font-bold text-white block truncate group-hover:text-[#00f0ff] transition-colors">
                {item.title}
              </span>
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 mt-1">
                <span className="text-cyan-300 font-bold">{item.formatSelected}</span>
                <span>{item.downloadDate}</span>
              </div>
            </div>
            <ArrowUpRight size={16} className="text-slate-400 group-hover:text-[#00f0ff] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        ))}
      </div>
    </div>
  );
}
