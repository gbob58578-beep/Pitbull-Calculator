import React, { useState } from 'react';
import { PageId, UnitSystem } from '../types';
import { Menu, X, Scale } from 'lucide-react';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  unitSystem: UnitSystem;
  onToggleUnit: (system: UnitSystem) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  unitSystem,
  onToggleUnit,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800 text-zinc-100">
      {/* 3-Zone Top Bar Contract */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (Single text element) */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-lg sm:text-xl font-bold tracking-tight text-white hover:text-zinc-300 transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
        >
          <span className="w-2.5 h-2.5 bg-white rounded-none inline-block"></span>
          <span>Pitbull Calculator</span>
        </button>

        {/* Zone 2: 4-5 Clean Single-Line Text Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
          <button
            onClick={() => handleNavClick('home')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              currentPage === 'home'
                ? 'text-white border-white'
                : 'border-transparent hover:text-zinc-200'
            }`}
          >
            All Tools
          </button>
          <button
            onClick={() => handleNavClick('calorie-and-food')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              currentPage === 'calorie-and-food'
                ? 'text-white border-white'
                : 'border-transparent hover:text-zinc-200'
            }`}
          >
            Calorie & Food
          </button>
          <button
            onClick={() => handleNavClick('puppy-weight-estimator')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              currentPage === 'puppy-weight-estimator'
                ? 'text-white border-white'
                : 'border-transparent hover:text-zinc-200'
            }`}
          >
            Puppy Weight
          </button>
          <button
            onClick={() => handleNavClick('dog-age')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              currentPage === 'dog-age'
                ? 'text-white border-white'
                : 'border-transparent hover:text-zinc-200'
            }`}
          >
            Dog Age
          </button>
          <button
            onClick={() => handleNavClick('pregnancy-due-date')}
            className={`transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
              currentPage === 'pregnancy-due-date'
                ? 'text-white border-white'
                : 'border-transparent hover:text-zinc-200'
            }`}
          >
            Pregnancy
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action / Segmented Unit Switcher */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center bg-zinc-900 border border-zinc-700 rounded-lg p-0.5">
            <button
              onClick={() => onToggleUnit('metric')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap min-h-[32px] flex items-center gap-1 ${
                unitSystem === 'metric'
                  ? 'bg-zinc-100 text-zinc-950 shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
              title="Switch to Metric (kg, g)"
            >
              <Scale className="w-3 h-3 inline-block" />
              <span>Metric (kg)</span>
            </button>
            <button
              onClick={() => onToggleUnit('imperial')}
              className={`px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap min-h-[32px] flex items-center gap-1 ${
                unitSystem === 'imperial'
                  ? 'bg-zinc-100 text-zinc-950 shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
              title="Switch to Imperial (lb, oz)"
            >
              <span>Imperial (lb)</span>
            </button>
          </div>

          {/* Mobile Menu Trigger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-white min-h-[44px] min-w-[44px] flex items-center justify-center border border-zinc-800 rounded-lg bg-zinc-900"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-zinc-800 bg-zinc-950 px-4 py-4 space-y-2">
          <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider px-3 py-1">
            Calculators
          </div>
          <button
            onClick={() => handleNavClick('home')}
            className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium min-h-[48px] flex items-center justify-between ${
              currentPage === 'home'
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-300 hover:bg-zinc-900'
            }`}
          >
            <span>All Calculators & Breed Guide</span>
          </button>
          <button
            onClick={() => handleNavClick('calorie-and-food')}
            className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium min-h-[48px] flex items-center justify-between ${
              currentPage === 'calorie-and-food'
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-300 hover:bg-zinc-900'
            }`}
          >
            <span>1. Calorie & Food Calculator</span>
            <span className="text-xs font-mono text-zinc-400">RER / MER</span>
          </button>
          <button
            onClick={() => handleNavClick('puppy-weight-estimator')}
            className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium min-h-[48px] flex items-center justify-between ${
              currentPage === 'puppy-weight-estimator'
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-300 hover:bg-zinc-900'
            }`}
          >
            <span>2. Puppy Weight Estimator</span>
            <span className="text-xs font-mono text-zinc-400">Growth Range</span>
          </button>
          <button
            onClick={() => handleNavClick('dog-age')}
            className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium min-h-[48px] flex items-center justify-between ${
              currentPage === 'dog-age'
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-300 hover:bg-zinc-900'
            }`}
          >
            <span>3. Dog Age Calculator</span>
            <span className="text-xs font-mono text-zinc-400">Biological Age</span>
          </button>
          <button
            onClick={() => handleNavClick('pregnancy-due-date')}
            className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium min-h-[48px] flex items-center justify-between ${
              currentPage === 'pregnancy-due-date'
                ? 'bg-zinc-800 text-white'
                : 'text-zinc-300 hover:bg-zinc-900'
            }`}
          >
            <span>4. Pregnancy Due Date</span>
            <span className="text-xs font-mono text-zinc-400">63 Days</span>
          </button>

          <div className="pt-2 border-t border-zinc-800 text-xs font-mono text-zinc-500 uppercase tracking-wider px-3 py-1">
            Trust & Transparency
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              onClick={() => handleNavClick('about')}
              className="text-left px-3 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-900 min-h-[40px] flex items-center"
            >
              About Project
            </button>
            <button
              onClick={() => handleNavClick('editorial-policy')}
              className="text-left px-3 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-900 min-h-[40px] flex items-center"
            >
              Editorial Policy
            </button>
            <button
              onClick={() => handleNavClick('disclaimer')}
              className="text-left px-3 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-900 min-h-[40px] flex items-center"
            >
              Medical Disclaimer
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="text-left px-3 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:bg-zinc-900 min-h-[40px] flex items-center"
            >
              Contact & Peer Review
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
