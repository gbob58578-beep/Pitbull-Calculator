import React from 'react';
import { PageId } from '../types';
import { Shield, FileText, Lock, Mail, Info, MapPin } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 text-zinc-400 text-xs">
      {/* High-level navigation grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Identity & Purpose */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <span className="w-2.5 h-2.5 bg-white inline-block"></span>
              <span>Pitbull Calculator</span>
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Fast, mobile-first veterinary calculators and evidence-based care guides for owners of Pitbull-type dogs. Dedicated to nutritional precision, orthopedic safety, and breed integrity.
            </p>
            <div className="pt-2 text-[11px] font-mono text-zinc-400">
              Domain: [Pitbull Calculator] · Client-Side Math
            </div>
          </div>

          {/* Col 2: Free Calculators */}
          <div>
            <div className="text-zinc-200 font-semibold text-sm mb-3">
              Veterinary Calculators
            </div>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNav('calorie-and-food')}
                  className="hover:text-white transition-colors text-left"
                >
                  Calorie & Daily Food (RER / MER)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('puppy-weight-estimator')}
                  className="hover:text-white transition-colors text-left"
                >
                  Puppy Weight & Growth Estimator
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('dog-age')}
                  className="hover:text-white transition-colors text-left"
                >
                  Canine Biological Age Calculator
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('pregnancy-due-date')}
                  className="hover:text-white transition-colors text-left"
                >
                  Pregnancy Due Date & Gestation
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-white transition-colors text-left"
                >
                  Breed Disambiguation Matrix
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Trust & Policies */}
          <div>
            <div className="text-zinc-200 font-semibold text-sm mb-3">
              Editorial & Trust
            </div>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-white transition-colors text-left flex items-center gap-1.5"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>About Our Mission</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('editorial-policy')}
                  className="hover:text-white transition-colors text-left flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Editorial Policy & [CHECK] Rules</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('disclaimer')}
                  className="hover:text-white transition-colors text-left flex items-center gap-1.5"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Veterinary Medical Disclaimer</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('privacy-policy')}
                  className="hover:text-white transition-colors text-left flex items-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Privacy Policy (Zero Cookies)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-white transition-colors text-left flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Contact & Peer Review</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('sitemap')}
                  className="hover:text-white transition-colors text-left flex items-center gap-1.5"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>XML Sitemap & Architecture</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Recognized Standards */}
          <div>
            <div className="text-zinc-200 font-semibold text-sm mb-3">
              Referenced Bodies
            </div>
            <p className="text-zinc-400 text-xs mb-3 leading-relaxed">
              Formulas and standard ranges cited from peer-reviewed scientific and kennel authorities:
            </p>
            <div className="flex flex-wrap gap-2 text-[11px] font-mono text-zinc-300">
              <span className="p-1.5 bg-zinc-900 border border-zinc-800 rounded">WSAVA</span>
              <span className="p-1.5 bg-zinc-900 border border-zinc-800 rounded">AAHA</span>
              <span className="p-1.5 bg-zinc-900 border border-zinc-800 rounded">NRC</span>
              <span className="p-1.5 bg-zinc-900 border border-zinc-800 rounded">UKC</span>
              <span className="p-1.5 bg-zinc-900 border border-zinc-800 rounded">AKC</span>
              <span className="p-1.5 bg-zinc-900 border border-zinc-800 rounded">ADBA</span>
              <span className="p-1.5 bg-zinc-900 border border-zinc-800 rounded">KC (UK)</span>
              <span className="p-1.5 bg-zinc-900 border border-zinc-800 rounded">ABKC</span>
            </div>
          </div>
        </div>

        {/* Detailed Medical Disclaimer Banner */}
        <div className="mt-10 pt-6 border-t border-zinc-800 text-zinc-400 text-xs leading-relaxed">
          <p className="mb-2">
            <strong className="text-zinc-300">Veterinary Medical Disclaimer:</strong> The calculations, timelines, feeding guidelines, and educational content provided on Pitbull Calculator are mathematical estimates based on published veterinary veterinary literature (including WSAVA and AAHA guidelines). They are provided for general educational purposes only and do not constitute veterinary medical diagnosis, individualized clinical prescriptions, or formal veterinary care. Individual dog metabolism, body composition, medical history, and climate can alter caloric requirements by 20% or more. Always consult a licensed veterinarian before making significant adjustments to your dog’s diet, weight management plan, or reproductive management.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-4 border-t border-zinc-900 text-[11px] text-zinc-400">
            <div>
              <span>Author Byline: [YOUR NAME AND REAL EXPERIENCE] · Medical Review: Pending Formal Veterinary Review</span>
            </div>
            <div>
              <span>© {new Date().getFullYear()} Pitbull Calculator. All rights reserved. Calculations execute 100% locally in browser.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
