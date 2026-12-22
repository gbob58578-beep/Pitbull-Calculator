import React from 'react';
import { ExternalLink, BookOpen, CheckCircle2 } from 'lucide-react';
import { CitationSource } from '../types';

interface SourcesListProps {
  sources: CitationSource[];
}

export const SourcesList: React.FC<SourcesListProps> = ({ sources }) => {
  return (
    <section className="my-8 p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-zinc-300" />
          <h2 className="text-base font-bold text-white tracking-tight">
            Scientific Sources & Breed Standards
          </h2>
        </div>
        <span className="text-xs font-mono text-zinc-400">
          {sources.length} Primary Citations
        </span>
      </div>

      <div className="space-y-3">
        {sources.map((src, index) => (
          <div
            key={index}
            className="p-3 bg-zinc-950/70 border border-zinc-800/80 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-zinc-200 text-sm">{src.title}</span>
                {src.isPeerReviewed && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/50 px-1.5 py-0.5 rounded">
                    <CheckCircle2 className="w-3 h-3" />
                    Peer-Reviewed Standard
                  </span>
                )}
              </div>
              <p className="text-zinc-400">{src.organization} · {src.description}</p>
            </div>

            <a
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-zinc-300 hover:text-white font-medium hover:underline shrink-0 pt-1 sm:pt-0"
            >
              <span>Visit Primary Source</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};
