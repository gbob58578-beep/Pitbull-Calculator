import React from 'react';
import { UserCheck, ShieldAlert, Calendar } from 'lucide-react';

interface AuthorBylineProps {
  lastUpdated?: string;
  topic?: string;
}

export const AuthorByline: React.FC<AuthorBylineProps> = ({
  lastUpdated = 'December 2026',
  topic = 'Canine Health & Nutrition',
}) => {
  return (
    <aside aria-label="Editorial authorship and medical review" className="my-8 p-5 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-white shrink-0">
            <UserCheck className="w-5 h-5 text-zinc-300" />
          </div>
          <div>
            <div className="text-sm font-bold text-white flex items-center gap-2">
              <span>Author: [YOUR NAME AND REAL EXPERIENCE]</span>
            </div>
            <p className="text-xs text-zinc-400">
              Canine Health & Data Research Contributor · Research focus: {topic}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 shrink-0">
          <Calendar className="w-3.5 h-3.5" />
          <span>Last Updated: {lastUpdated}</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-zinc-400">
        <div>
          <strong className="text-zinc-200 block mb-1">Editorial & Verification Standard</strong>
          <p>
            This article and calculator are cross-referenced directly against primary guidelines published by the
            World Small Animal Veterinary Association (WSAVA), the American Animal Hospital Association (AAHA),
            and recognized kennel clubs (UKC, AKC, ADBA). Unverified population assumptions are flagged with{' '}
            <span className="font-mono text-amber-300 font-bold bg-amber-950/40 px-1 py-0.5 rounded border border-amber-800/60">
              [CHECK]
            </span>{' '}
            for complete transparency.
          </p>
        </div>

        <div>
          <strong className="text-zinc-200 block mb-1 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-zinc-400" />
            <span>Veterinary Medical Review Status</span>
          </strong>
          <p>
            <span className="font-semibold text-zinc-300">Status: Pending Formal Veterinary Board Review.</span>{' '}
            In accordance with our strict E-E-A-T policy, we never fabricate veterinarian endorsements, credentials, or reviews.
            This tool provides mathematical and educational estimates and does not replace a clinical consultation.
          </p>
        </div>
      </div>
    </aside>
  );
};
