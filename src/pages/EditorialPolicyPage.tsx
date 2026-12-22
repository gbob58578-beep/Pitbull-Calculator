import React from 'react';
import { PageId } from '../types';
import { FileText, CheckCircle, AlertTriangle, Link2, RotateCcw } from 'lucide-react';
import { AuthorByline } from '../components/AuthorByline';

interface EditorialPolicyPageProps {
  onNavigate: (page: PageId) => void;
}

export const EditorialPolicyPage: React.FC<EditorialPolicyPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-10 pb-16 max-w-4xl mx-auto pt-4 text-zinc-300">
      <div className="border-b border-zinc-800 pb-6">
        <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1">
          Transparency & Verification Framework
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Editorial Policy & Fact-Checking Standard
        </h1>
      </div>

      <div className="space-y-6 text-sm leading-relaxed">
        <p className="text-base text-zinc-200">
          At Pitbull Calculator, we operate under a rigorous standard of pet-health editorial discipline. Canine owners rely on our calculators to make nutritional and developmental decisions; therefore, accuracy is a health priority.
        </p>

        {/* The 4 Editorial Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-white font-bold">
              <span className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center font-mono text-xs">1</span>
              <span>Primary Veterinary Literature Only</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              We do not cite blogs, commercial marketing websites, or sponsored forum posts. All formulas originate directly from primary academic publications: WSAVA Global Nutrition Guidelines, AAHA Canine Life Stage Guidelines, and National Research Council (NRC) nutrient monographs.
            </p>
          </div>

          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-white font-bold">
              <span className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center font-mono text-xs">2</span>
              <span>The [CHECK] Marker Rule</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Whenever a data point, breeder heuristic, or breed standard is unstandardized, under active debate, or based on preliminary survey data (such as American Bully XL growth percentiles), we explicitly tag it with <span className="font-mono text-amber-300 font-bold bg-amber-950 px-1 py-0.5 rounded border border-amber-800/60">[CHECK]</span>.
            </p>
          </div>

          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-white font-bold">
              <span className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center font-mono text-xs">3</span>
              <span>Breed Registry Independence</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              We clearly distinguish between distinct registries. When quoting standards, we provide direct outbound links to the official UKC, AKC, ADBA, ABKC, and The Kennel Club standards.
            </p>
          </div>

          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-white font-bold">
              <span className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center font-mono text-xs">4</span>
              <span>Honest Medical Review Protocol</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              We never fabricate veterinary review credentials or display deceptive "Doctor Approved" seals. Pages are authored by data analysts and explicitly marked with formal veterinary board review statuses.
            </p>
          </div>
        </div>

        {/* Correction Policy */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2 text-white font-bold text-base">
            <RotateCcw className="w-5 h-5 text-zinc-300" />
            <span>Public Correction Policy</span>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            If you identify a mathematical discrepancy, an outdated breed standard link, or an error in our veterinary citations, please contact us immediately through our{' '}
            <button
              onClick={() => onNavigate('contact')}
              className="text-white underline hover:text-zinc-300 font-medium"
            >
              Contact & Peer Review Page
            </button>
            . Verified corrections are audited against primary sources and published within 48 hours with an updated timestamp.
          </p>
        </div>
      </div>

      <AuthorByline topic="Fact-Checking Standards & Primary Citation Audits" />
    </div>
  );
};
