import React from 'react';
import { PageId } from '../types';
import { ShieldCheck, BookOpen, Heart, CheckCircle2, ArrowRight } from 'lucide-react';
import { AuthorByline } from '../components/AuthorByline';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-10 pb-16 max-w-4xl mx-auto pt-4 text-zinc-300">
      <div className="border-b border-zinc-800 pb-6">
        <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1">
          Mission & Editorial Integrity
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          About Pitbull Calculator
        </h1>
      </div>

      <div className="space-y-6 text-sm leading-relaxed">
        <p className="text-base text-zinc-200">
          <strong>Pitbull Calculator</strong> is an independent, non-commercial pet health publication and scientific utility created to bring mathematical precision and biological transparency to owners of Pitbull-type dogs.
        </p>

        <div className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-bold text-white tracking-tight">
            Why Pitbull Calculator Exists
          </h2>
          <p>
            The internet is flooded with generic canine advice that ignores the anatomical and genetic realities of bull-and-terrier breeds. Furthermore, unscrupulous commercial breeders often push dangerous myths—such as feeding extreme high-calorie diets to create 100-pound puppies, which causes irreversible crippling growth plate damage.
          </p>
          <p>
            Pitbull Calculator was founded to counter misinformation with peer-reviewed veterinary formulas (WSAVA, AAHA, NRC) and clear breed standard disambiguation. We distinguish:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs font-mono text-zinc-200">
            <li>American Pit Bull Terrier (APBT) — UKC / ADBA recognized</li>
            <li>American Staffordshire Terrier (AmStaff) — AKC recognized</li>
            <li>Staffordshire Bull Terrier (Staffy) — AKC / KC recognized</li>
            <li>American Bully (Pocket, Standard, Classic, XL) — UKC / ABKC recognized</li>
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
            <h3 className="font-bold text-white text-base">Zero Commercial Sponsorships</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              We do not accept payments from pet food manufacturers or promote affiliate kibble links. Every calculation runs on pure mathematical formulas.
            </p>
          </div>
          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
            <h3 className="font-bold text-white text-base">Complete Privacy</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              We collect zero cookies, do not require user accounts, and execute all calculations locally in your web browser.
            </p>
          </div>
        </div>

        <div className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-bold text-white tracking-tight">
            Our E-E-A-T Guarantee
          </h2>
          <ul className="space-y-3 text-xs">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span><strong>No Invented Credentials:</strong> We never fabricate fake veterinarian reviews, fake user testimonials, or artificial authority badges.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span><strong>Primary Sourcing:</strong> All equations cite academic papers, veterinary bodies, or published kennel standards with direct working links.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span><strong>Accountability with [CHECK]:</strong> Any unverified data, popular folk heuristics, or breed averages without formal kennel club recognition are explicitly marked with [CHECK].</span>
            </li>
          </ul>
        </div>
      </div>

      <AuthorByline topic="Editorial Standards, Mission & Verification" />
    </div>
  );
};
