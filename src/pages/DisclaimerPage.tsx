import React from 'react';
import { PageId } from '../types';
import { ShieldAlert, AlertTriangle, Stethoscope } from 'lucide-react';
import { AuthorByline } from '../components/AuthorByline';

interface DisclaimerPageProps {
  onNavigate: (page: PageId) => void;
}

export const DisclaimerPage: React.FC<DisclaimerPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-10 pb-16 max-w-4xl mx-auto pt-4 text-zinc-300">
      <div className="border-b border-zinc-800 pb-6">
        <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1">
          Legal & Clinical Boundary
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Veterinary Medical Disclaimer
        </h1>
      </div>

      <div className="space-y-6 text-sm leading-relaxed">
        <div className="p-6 bg-amber-950/20 border border-amber-800/40 rounded-xl space-y-2">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-base">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <span>Not a Substitute for Professional Veterinary Medicine</span>
          </div>
          <p className="text-xs text-amber-200/90 leading-relaxed">
            The content, algorithms, nutritional calculators, feeding guides, biological age estimates, and pregnancy timelines on Pitbull Calculator are provided strictly for informational and educational purposes. They do not constitute the practice of veterinary medicine.
          </p>
        </div>

        <div className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-base font-bold text-white tracking-tight">
            1. No Veterinary-Client-Patient Relationship (VCPR)
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Accessing, utilizing, or submitting numbers to Pitbull Calculator does not establish a veterinary-client-patient relationship (VCPR) between you and the authors, owners, or operators of this website. A valid VCPR can only be established through an in-person physical clinical examination conducted by a licensed veterinarian.
          </p>

          <h2 className="text-base font-bold text-white tracking-tight pt-2">
            2. Inherent Limitations of Mathematical Calculations
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed">
            All calculations rely on standard statistical averages (such as Kleiber's Law RER equation: 70 × [BW_kg]^0.75). Individual canine metabolism varies by ±20% or more based on factors including body composition, daily environmental temperature, ambient humidity, thyroid function, genetic heritage, and underlying medical conditions.
          </p>

          <h2 className="text-base font-bold text-white tracking-tight pt-2">
            3. Medical Emergencies
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Never delay, disregard, or avoid seeking qualified veterinary medical advice because of something you have read or calculated on this website. If your dog exhibits signs of acute illness, bloat (GDV), severe trauma, poisoning, whelping dystocia, or sudden lameness, contact an emergency veterinary hospital immediately.
          </p>
        </div>
      </div>

      <AuthorByline topic="Medical Disclaimers & Veterinary Boundaries" />
    </div>
  );
};
