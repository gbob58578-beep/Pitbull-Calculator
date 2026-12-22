import React, { useState } from 'react';
import { PageId, UnitSystem, BreedTypeId } from '../types';
import { BREEDS, VET_SOURCES } from '../data/breedData';
import { SourcesList } from '../components/SourcesList';
import { AuthorByline } from '../components/AuthorByline';
import {
  Flame,
  Scale,
  Calendar,
  Heart,
  ArrowRight,
  BookOpen,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Check
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  unitSystem: UnitSystem;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, unitSystem }) => {
  const [selectedBreedId, setSelectedBreedId] = useState<BreedTypeId>('apbt');
  const selectedBreed = BREEDS.find((b) => b.id === selectedBreedId) || BREEDS[0];

  return (
    <div className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="pt-6 sm:pt-10">
        <div className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-10 text-left">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 mb-4 bg-zinc-950 px-3 py-1.5 rounded-md border border-zinc-800">
            <span>Free Clinical Canine Tools</span>
            <span>·</span>
            <span>Evidence-Based Math</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-3xl mb-4">
            Veterinary Calculators for Pitbull-Type Dogs
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl mb-8">
            Accurate daily calories (RER/MER), realistic puppy growth ranges, life-stage biological age, and pregnancy due dates. Designed specifically for muscular, high-metabolism bull-and-terrier breeds.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 border-t border-zinc-800 pt-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-400 rounded-full inline-block"></span>
              <span className="text-zinc-200 font-medium">WSAVA & AAHA Formula Compliant</span>
            </div>
            <span className="hidden sm:inline">·</span>
            <div className="flex items-center gap-2">
              <span className="text-zinc-200 font-medium">No Login or App Download Needed</span>
            </div>
            <span className="hidden sm:inline">·</span>
            <div className="flex items-center gap-2">
              <span className="text-zinc-200 font-medium">100% Client-Side Private Math</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Primary Calculator Cards Grid */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Explore the Calculators
            </h2>
            <p className="text-sm text-zinc-400">
              Select a specialized tool calibrated for Pitbull-type dogs
            </p>
          </div>
          <div className="text-xs font-mono text-zinc-400">
            Displaying in {unitSystem === 'metric' ? 'Metric (kg, g)' : 'Imperial (lb, oz)'}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Calorie and Food Calculator */}
          <div className="group border border-zinc-800 bg-zinc-900/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-zinc-600 transition-all">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-white">
                  <Flame className="w-6 h-6 text-zinc-200" />
                </div>
                <span className="text-xs font-mono text-zinc-400 bg-zinc-950 px-2.5 py-1 rounded border border-zinc-800">
                  RER = 70 × (kg)^0.75
                </span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-zinc-200 transition-colors mb-2">
                Calorie & Daily Food Calculator
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                Calculate Resting Energy Requirement (RER) and Maintenance Energy Requirement (MER) using exact veterinary equations. Converts daily calories directly into grams or cups using your specific kibble or wet food label.
              </p>

              <div className="space-y-1.5 text-xs text-zinc-300 font-mono mb-6 bg-zinc-950 p-3 rounded-lg border border-zinc-800/80">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Neutered Adult:</span>
                  <span>1.6 × RER</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Intact Adult:</span>
                  <span>1.8 × RER</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Puppies (&lt;4 mo):</span>
                  <span>3.0 × RER</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('calorie-and-food')}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Calculate Daily Calories & Food</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Puppy Weight Estimator */}
          <div className="group border border-zinc-800 bg-zinc-900/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-zinc-600 transition-all">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-white">
                  <Scale className="w-6 h-6 text-zinc-200" />
                </div>
                <span className="text-xs font-mono text-zinc-400 bg-zinc-950 px-2.5 py-1 rounded border border-zinc-800">
                  Range Output Only
                </span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-zinc-200 transition-colors mb-2">
                Puppy Weight & Growth Estimator
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                Estimate adult weight ranges based on age, current weight, sex, and breed type. Strict emphasis on realistic range variance (±10% to ±15%) and the orthopedic risks of accelerated growth plate closure.
              </p>

              <div className="space-y-1.5 text-xs text-zinc-300 font-mono mb-6 bg-zinc-950 p-3 rounded-lg border border-zinc-800/80">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Staffordshire Bull Terrier:</span>
                  <span>11–17 kg (24–38 lb)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">American Pit Bull Terrier:</span>
                  <span>14–27 kg (30–60 lb)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">American Bully (Standard):</span>
                  <span>27–45 kg (60–100 lb)</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('puppy-weight-estimator')}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Estimate Puppy Adult Range</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 3: Dog Age Calculator */}
          <div className="group border border-zinc-800 bg-zinc-900/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-zinc-600 transition-all">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-white">
                  <Calendar className="w-6 h-6 text-zinc-200" />
                </div>
                <span className="text-xs font-mono text-zinc-400 bg-zinc-950 px-2.5 py-1 rounded border border-zinc-800">
                  Year 1 ≈ 15 · Year 2 ≈ +9
                </span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-zinc-200 transition-colors mb-2">
                Canine Biological Age Calculator
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                Replaces the flawed "multiply by 7" myth with modern physiological aging curves: 15 years for year 1, +9 for year 2, and +5 each subsequent year, with size adjustments for bull breeds.
              </p>

              <div className="space-y-1.5 text-xs text-zinc-300 font-mono mb-6 bg-zinc-950 p-3 rounded-lg border border-zinc-800/80">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Age 1 Calendar Year:</span>
                  <span>≈ 15 Human Years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Age 2 Calendar Years:</span>
                  <span>≈ 24 Human Years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Senior Benchmark (Bull Breeds):</span>
                  <span>Age 7–8+ Calendar Years</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('dog-age')}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Calculate Biological Dog Age</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 4: Pregnancy Due Date Calculator */}
          <div className="group border border-zinc-800 bg-zinc-900/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-zinc-600 transition-all">
            <div>
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-white">
                  <Heart className="w-6 h-6 text-zinc-200" />
                </div>
                <span className="text-xs font-mono text-zinc-400 bg-zinc-950 px-2.5 py-1 rounded border border-zinc-800">
                  ≈ 63 Days Gestation
                </span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-zinc-200 transition-colors mb-2">
                Pregnancy Due Date & Gestation
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                Calculate expected whelping dates based on either ovulation or mating dates. Clear explanation of why mating dates have a 58–68 day variance due to canine sperm longevity.
              </p>

              <div className="space-y-1.5 text-xs text-zinc-300 font-mono mb-6 bg-zinc-950 p-3 rounded-lg border border-zinc-800/80">
                <div className="flex justify-between">
                  <span className="text-zinc-400">From Ovulation Date:</span>
                  <span>63 days (Clinical accuracy ±1 day)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">From Mating Date:</span>
                  <span>58–68 days (Sperm survives 5–7 days)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Ultrasound Window:</span>
                  <span>Day 25–30 post-ovulation</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('pregnancy-due-date')}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <span>Calculate Due Date & Milestones</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Deep Breed Disambiguation Section */}
      <section className="pt-6">
        <div className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-10">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300 bg-amber-950/40 border border-amber-800/60 px-3 py-1 rounded-md mb-3">
              <span>Essential Breed Science</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
              "Pitbull" Is Not One Breed: Understanding the Differences
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              In everyday speech, the term "Pitbull" is casually applied to multiple distinct purebreds and designer dogs with broad heads and short coats. However, biologically and in official kennel registries, these breeds differ significantly in target adult weight, bone density, metabolic rate, and working history.
            </p>
          </div>

          {/* Interactive Breed Selector Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-thin">
            {BREEDS.map((breed) => (
              <button
                key={breed.id}
                onClick={() => setSelectedBreedId(breed.id)}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors min-h-[44px] flex items-center gap-2 ${
                  selectedBreedId === breed.id
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'bg-zinc-950 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                <span>{breed.commonName}</span>
                {selectedBreedId === breed.id && <Check className="w-3.5 h-3.5 text-zinc-950" />}
              </button>
            ))}
          </div>

          {/* Selected Breed Detail Card */}
          <div className="border border-zinc-800 bg-zinc-950 p-6 sm:p-8 rounded-xl text-zinc-300 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
              <div>
                <h3 className="text-xl font-bold text-white">{selectedBreed.formalName}</h3>
                <div className="text-xs text-zinc-400 mt-1">
                  Recognized by: {selectedBreed.recognizedBy.join(', ')} · Established: {selectedBreed.recognizedYear}
                </div>
              </div>
              <a
                href={selectedBreed.officialStandardsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-300 hover:text-white border border-zinc-800 bg-zinc-900 px-3 py-2 rounded-lg hover:bg-zinc-800 transition-colors shrink-0"
              >
                <span>Official Registry Standard</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-sm leading-relaxed text-zinc-300">
              {selectedBreed.buildSummary}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg">
                <span className="text-xs text-zinc-400 block mb-1">Male Weight Standard</span>
                <span className="text-base font-bold text-white font-mono">
                  {unitSystem === 'metric'
                    ? `${selectedBreed.maleWeightRangeKg[0]}–${selectedBreed.maleWeightRangeKg[1]} kg`
                    : `${selectedBreed.maleWeightRangeLb[0]}–${selectedBreed.maleWeightRangeLb[1]} lb`}
                </span>
              </div>
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg">
                <span className="text-xs text-zinc-400 block mb-1">Female Weight Standard</span>
                <span className="text-base font-bold text-white font-mono">
                  {unitSystem === 'metric'
                    ? `${selectedBreed.femaleWeightRangeKg[0]}–${selectedBreed.femaleWeightRangeKg[1]} kg`
                    : `${selectedBreed.femaleWeightRangeLb[0]}–${selectedBreed.femaleWeightRangeLb[1]} lb`}
                </span>
              </div>
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg">
                <span className="text-xs text-zinc-400 block mb-1">Withers Height</span>
                <span className="text-base font-bold text-white font-mono">
                  {unitSystem === 'metric'
                    ? `${selectedBreed.heightRangeCm[0]}–${selectedBreed.heightRangeCm[1]} cm`
                    : `${selectedBreed.heightRangeInches[0]}–${selectedBreed.heightRangeInches[1]} in`}
                </span>
              </div>
              <div className="p-3 bg-zinc-900 border border-zinc-800 rounded-lg">
                <span className="text-xs text-zinc-400 block mb-1">Typical Lifespan</span>
                <span className="text-base font-bold text-white font-mono">
                  {selectedBreed.typicalLifespanYears[0]}–{selectedBreed.typicalLifespanYears[1]} Years
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                Key Anatomical & Conformation Benchmarks:
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                {selectedBreed.distinguishingFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-zinc-300">
                    <span className="text-zinc-500 font-mono">―</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Comparison Table */}
          <div className="mt-8 overflow-x-auto">
            <h4 className="text-sm font-bold text-white mb-3">
              Full Side-by-Side Registry Comparison Table
            </h4>
            <table className="w-full text-xs text-left text-zinc-300 border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-950 text-zinc-400 font-mono">
                  <th className="p-3">Breed Classification</th>
                  <th className="p-3">Primary Kennel Clubs</th>
                  <th className="p-3">Adult Weight Range</th>
                  <th className="p-3">Frame & Bone Structure</th>
                  <th className="p-3">Lifespan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {BREEDS.map((b) => (
                  <tr key={b.id} className="hover:bg-zinc-950/50">
                    <td className="p-3 font-semibold text-white">{b.commonName}</td>
                    <td className="p-3 text-zinc-400">{b.recognizedBy[0]}</td>
                    <td className="p-3 font-mono">
                      {unitSystem === 'metric'
                        ? `${b.femaleWeightRangeKg[0]}–${b.maleWeightRangeKg[1]} kg`
                        : `${b.femaleWeightRangeLb[0]}–${b.maleWeightRangeLb[1]} lb`}
                    </td>
                    <td className="p-3 text-zinc-400">{b.buildSummary.slice(0, 70)}...</td>
                    <td className="p-3 font-mono">{b.typicalLifespanYears[0]}–{b.typicalLifespanYears[1]} yrs</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Scientific Standards & Verification Notice */}
      <section>
        <div className="border border-zinc-800 bg-zinc-900 rounded-xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <ShieldCheck className="w-6 h-6 text-zinc-200" />
            <h2 className="text-xl font-bold text-white tracking-tight">
              Our Commitment to Scientific Rigor & Honest E-E-A-T
            </h2>
          </div>
          <div className="space-y-4 text-sm text-zinc-300 leading-relaxed">
            <p>
              Many commercial dog websites publish arbitrary charts, invented statistics, or sponsored feeding guides designed to sell high-carbohydrate kibble. Pitbull Calculator operates on strict clinical and educational principles:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-lg">
                <div className="font-bold text-white mb-1">1. Peer-Reviewed Veterinary Math</div>
                <p className="text-xs text-zinc-400">
                  Every calorie equation is calculated directly using the WSAVA / NRC metabolic body mass scaling exponent: RER = 70 × (kg)^0.75.
                </p>
              </div>
              <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-lg">
                <div className="font-bold text-white mb-1">2. No Fabricated Credentials</div>
                <p className="text-xs text-zinc-400">
                  We never claim false veterinarian author profiles or fake user reviews. Content is marked transparently with pending veterinary board review notices.
                </p>
              </div>
              <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-lg">
                <div className="font-bold text-white mb-1">3. [CHECK] Marker Accountability</div>
                <p className="text-xs text-zinc-400">
                  Any population averages or breeder guidelines lacking official kennel standard verification are prominently labeled with [CHECK].
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sources Component */}
      <SourcesList sources={VET_SOURCES} />

      {/* Transparent Author Byline */}
      <AuthorByline topic="Canine Genetics, Metabolic Rates & Registry Standards" />
    </div>
  );
};
