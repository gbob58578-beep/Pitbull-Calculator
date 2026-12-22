import React, { useState, useMemo } from 'react';
import { UnitSystem, FaqItem } from '../types';
import { VET_SOURCES } from '../data/breedData';
import { SourcesList } from '../components/SourcesList';
import { AuthorByline } from '../components/AuthorByline';
import { WhenToSeeVet } from '../components/WhenToSeeVet';
import { FaqSection } from '../components/FaqSection';
import {
  Calendar,
  Activity,
  Heart,
  AlertCircle,
  HelpCircle,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Stethoscope
} from 'lucide-react';

interface DogAgePageProps {
  unitSystem: UnitSystem;
  onToggleUnit: (system: UnitSystem) => void;
}

export const DogAgePage: React.FC<DogAgePageProps> = ({
  unitSystem,
  onToggleUnit,
}) => {
  // Inputs
  const [ageYearsInput, setAgeYearsInput] = useState<string>('5');
  const [ageMonthsInput, setAgeMonthsInput] = useState<string>('0');
  const [sizeCategory, setSizeCategory] = useState<'medium_athletic' | 'compact' | 'heavy_large'>(
    'medium_athletic'
  );

  const parsedYears = parseFloat(ageYearsInput);
  const parsedMonths = parseFloat(ageMonthsInput);

  // Validation
  const ageError = useMemo(() => {
    if (isNaN(parsedYears) || parsedYears < 0) return 'Please enter a valid age in years (0 or greater).';
    if (isNaN(parsedMonths) || parsedMonths < 0 || parsedMonths > 11) return 'Months must be between 0 and 11.';
    const totalAge = parsedYears + parsedMonths / 12;
    if (totalAge <= 0) return 'Age must be greater than zero.';
    if (totalAge > 22) return 'Age exceeds verified domestic canine longevity records (maximum 22 years).';
    return null;
  }, [parsedYears, parsedMonths]);

  // Scientific Biological Age Calculation
  // Year 1 ≈ 15 human years
  // Year 2 ≈ +9 human years (Total 24)
  // Subsequent years:
  // - Compact (Staffy): ≈ +4.5 to +5 years / year
  // - Medium Athletic (APBT, AmStaff): ≈ +5.0 years / year
  // - Heavy Large (American Bully XL): ≈ +6.0 years / year (large breeds age faster biologically)
  const calculation = useMemo(() => {
    if (ageError || isNaN(parsedYears) || isNaN(parsedMonths)) return null;

    const totalYears = parsedYears + parsedMonths / 12;

    let subsequentRate = 5.0;
    if (sizeCategory === 'compact') subsequentRate = 4.8;
    if (sizeCategory === 'heavy_large') subsequentRate = 6.0;

    let biologicalHumanAge = 0;

    if (totalYears <= 1.0) {
      // Rapid adolescent curve: 0 to 15
      biologicalHumanAge = totalYears * 15;
    } else if (totalYears <= 2.0) {
      // 15 + fraction towards 24
      biologicalHumanAge = 15 + (totalYears - 1.0) * 9;
    } else {
      // 24 + subsequent years
      biologicalHumanAge = 24 + (totalYears - 2.0) * subsequentRate;
    }

    // Determine Life Stage
    let stageTitle = 'Young Adult';
    let stageDescription = 'Peak physical agility, muscle density, and high metabolic stamina.';
    let seniorCareWarning = false;

    if (totalYears < 1.0) {
      stageTitle = 'Puppy / Adolescent';
      stageDescription = 'Rapid neuro-skeletal development, teething, and growth plate maturation.';
    } else if (totalYears < 4.0) {
      stageTitle = 'Young Adult';
      stageDescription = 'Peak cardiovascular performance, muscular definition, and joint elasticity.';
    } else if (totalYears < 7.5) {
      stageTitle = 'Mature Adult';
      stageDescription = 'Stable adult metabolism. Monitor body condition score (BCS) to prevent weight gain.';
    } else if (totalYears < 10.5) {
      stageTitle = 'Senior';
      stageDescription = 'Gradual slowdown in metabolic rate. Twice-yearly veterinary wellness exams recommended.';
      seniorCareWarning = true;
    } else {
      stageTitle = 'Geriatric';
      stageDescription = 'Advanced senior years. Proactive screening for kidney function, arthritis, and cognitive health.';
      seniorCareWarning = true;
    }

    return {
      humanAge: Math.round(biologicalHumanAge),
      exactHumanAge: biologicalHumanAge.toFixed(1),
      stageTitle,
      stageDescription,
      seniorCareWarning,
      totalYears: totalYears.toFixed(1),
      subsequentRate,
    };
  }, [parsedYears, parsedMonths, sizeCategory, ageError]);

  const faqs: FaqItem[] = [
    {
      question: 'Why is the "1 dog year = 7 human years" rule inaccurate?',
      answer:
        'The "rule of 7" was an arbitrary mathematical simplification created in the mid-20th century by dividing average human life expectancy (approx. 70) by average canine lifespan (approx. 10). Biologically, dogs mature far faster than humans in their first two years—reaching puberty and sexual maturity at 1 year (equivalent to a 15-year-old human), and young adulthood at 2 years (equivalent to 24 human years). Aging then slows to approximately 5 human years per calendar year.'
    },
    {
      question: 'Do larger American Bully varieties age faster than American Pit Bull Terriers?',
      answer:
        'Yes. Large-scale epidemiological studies from veterinary colleges (such as Cornell and UC Davis) consistently demonstrate that heavier dogs age at an accelerated biological rate. An XL American Bully weighing 45–60 kg experiences higher cellular turnover and metabolic stress, transitioning into senior life stages around age 6–7, whereas a lighter 15–22 kg working APBT often remains youthful until age 8–9.'
    },
    {
      question: 'When should a Pitbull-type dog start receiving senior veterinary checkups?',
      answer:
        'The American Animal Hospital Association (AAHA) recommends transitioning to twice-yearly veterinary wellness examinations when a dog reaches senior life stage (approx. 7–8 years old for APBTs and AmStaffs, or age 6 for XL Bullies). Senior visits should include baseline blood chemistry, urinalysis, blood pressure, and arthritis assessment.'
    },
    {
      question: 'What are the most common signs of aging in bull-and-terrier breeds?',
      answer:
        'Common aging indicators include stiffness upon rising after sleep (osteoarthritis), cloudiness in the eyes (benign lenticular sclerosis vs cataracts), graying around the muzzle and eyebrows, hearing loss, and subtle behavioral changes associated with Canine Cognitive Dysfunction Syndrome (CCDS).'
    }
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Page Title & H1 */}
      <section className="pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1 flex items-center gap-1.5">
              <span>Canine Gerontology & Life Stages</span>
              <span>·</span>
              <span>Physiological Aging Matrix</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Pitbull Dog Age Calculator
            </h1>
          </div>
        </div>
      </section>

      {/* CALCULATOR AT TOP: 2-Column Responsive Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Controls (7 cols) */}
        <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <Calendar className="w-5 h-5 text-zinc-200" />
              <span>Step 1: Enter Dog’s Chronological Age</span>
            </h2>
            <span className="text-xs font-mono text-zinc-400">Biological Model</span>
          </div>

          {/* Age Inputs: Years and Months */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="dog-years" className="text-sm font-semibold text-zinc-200 block mb-2">
                Calendar Years
              </label>
              <input
                id="dog-years"
                type="number"
                min="0"
                max="22"
                step="1"
                value={ageYearsInput}
                onChange={(e) => setAgeYearsInput(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3.5 text-lg font-mono text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-400 min-h-[48px]"
                placeholder="e.g. 5"
              />
            </div>

            <div>
              <label htmlFor="dog-months" className="text-sm font-semibold text-zinc-200 block mb-2">
                Additional Months (0–11)
              </label>
              <input
                id="dog-months"
                type="number"
                min="0"
                max="11"
                step="1"
                value={ageMonthsInput}
                onChange={(e) => setAgeMonthsInput(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3.5 text-lg font-mono text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-400 min-h-[48px]"
                placeholder="0"
              />
            </div>
          </div>

          {ageError && (
            <p className="text-xs text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{ageError}</span>
            </p>
          )}

          {/* Breed Build & Frame Category */}
          <div className="pt-2 border-t border-zinc-800">
            <label className="text-sm font-semibold text-zinc-200 block mb-2">
              Breed Build & Body Mass Category
            </label>
            <div className="space-y-2">
              {[
                {
                  id: 'compact',
                  title: 'Staffordshire Bull Terrier (Compact)',
                  desc: '11–17 kg (24–38 lb) · Longest typical lifespan (12–14+ years)',
                  rate: '+4.8 yrs/year',
                },
                {
                  id: 'medium_athletic',
                  title: 'American Pit Bull Terrier / AmStaff (Medium Athletic)',
                  desc: '14–32 kg (30–70 lb) · Standard working bull breed curve (12–14 years)',
                  rate: '+5.0 yrs/year',
                },
                {
                  id: 'heavy_large',
                  title: 'American Bully XL / Heavy Bully (Large Heavy Bone)',
                  desc: '35–65+ kg (80–140+ lb) · Accelerated aging due to high body mass (8–11 years)',
                  rate: '+6.0 yrs/year',
                },
              ].map((item) => {
                const isSelected = sizeCategory === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSizeCategory(item.id as any)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all min-h-[48px] flex items-center justify-between ${
                      isSelected
                        ? 'bg-zinc-950 border-white text-white'
                        : 'bg-zinc-950/60 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-sm flex items-center gap-2">
                        <span>{item.title}</span>
                        <span className="font-mono text-xs text-zinc-400">({item.rate})</span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-0.5">{item.desc}</p>
                    </div>
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ml-3 ${
                        isSelected ? 'border-white bg-white' : 'border-zinc-600'
                      }`}
                    >
                      {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-zinc-950" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Calculated Results (5 cols) */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-20">
          <div className="bg-zinc-900 border-2 border-zinc-700 rounded-2xl p-6 sm:p-7 text-white shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-5">
              <h2 className="text-sm font-mono uppercase tracking-wider text-zinc-400">
                Biological Age Conversion
              </h2>
              <span className="text-xs bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 px-2 py-0.5 rounded font-mono">
                AAHA Curve
              </span>
            </div>

            {ageError || !calculation ? (
              <div className="py-8 text-center text-zinc-400 space-y-2">
                <AlertCircle className="w-8 h-8 text-zinc-600 mx-auto" />
                <p className="text-sm">Please enter a valid age to view biological conversion.</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <span className="text-xs text-zinc-400 block mb-1">
                    Equivalent Human Physiological Age:
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-black font-mono tracking-tight text-white">
                      ≈ {calculation.humanAge}
                    </span>
                    <span className="text-lg font-mono text-zinc-400">Human Years</span>
                  </div>
                  <div className="text-xs text-zinc-400 mt-1 font-mono">
                    Based on {calculation.totalYears} calendar years (Year 1 = 15, Year 2 = +9, Later = +{calculation.subsequentRate})
                  </div>
                </div>

                {/* Life Stage Card */}
                <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-xs pb-2 border-b border-zinc-800">
                    <span className="text-zinc-400">Current Biological Life Stage:</span>
                    <span className="font-bold text-white uppercase tracking-wider text-xs font-mono">
                      {calculation.stageTitle}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {calculation.stageDescription}
                  </p>
                </div>

                {/* Senior Health Advisory */}
                {calculation.seniorCareWarning && (
                  <div className="p-3.5 bg-zinc-950 border border-zinc-800 rounded-xl text-xs space-y-2">
                    <div className="font-bold text-zinc-200 flex items-center gap-1.5">
                      <Stethoscope className="w-4 h-4 text-zinc-400" />
                      <span>Recommended Senior Veterinary Health Checks:</span>
                    </div>
                    <ul className="space-y-1 text-zinc-400 pl-4 list-disc text-[11px]">
                      <li>Twice-yearly physical exams and dental evaluation</li>
                      <li>Complete blood count (CBC) and geriatric serum chemistry panel</li>
                      <li>Routine urinalysis to screen for early chronic kidney disease</li>
                      <li>Mobility assessment for carpal/hip osteoarthritis</li>
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-400">
            <strong className="text-zinc-200 block mb-1">Scientific Context:</strong>
            Chronological age is not identical to biological fitness. Nutrition, lean body condition (BCS 4-5/9), daily exercise, and dental hygiene can extend healthy healthspan by 1.8 years or more.
          </div>
        </div>
      </section>

      {/* FORMULA & WORKED EXAMPLE */}
      <section className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight mb-2">
            The Aging Curve Formula Explained
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            The standard veterinary equation separates canine life into distinct developmental phases rather than applying a linear multiplier:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
          <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
            <span className="text-zinc-400 uppercase tracking-wider block mb-1">First Calendar Year</span>
            <div className="text-lg font-bold text-white">Year 1 ≈ 15 Human Years</div>
            <p className="text-zinc-400 font-sans mt-2">Puppy rapidly reaches sexual maturity and adolescent bone mineralization.</p>
          </div>

          <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
            <span className="text-zinc-400 uppercase tracking-wider block mb-1">Second Calendar Year</span>
            <div className="text-lg font-bold text-white">Year 2 ≈ +9 Human Years</div>
            <p className="text-zinc-400 font-sans mt-2">Dog reaches 24 human years, marking full social maturity and young adulthood.</p>
          </div>

          <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
            <span className="text-zinc-400 uppercase tracking-wider block mb-1">Year 3 and Beyond</span>
            <div className="text-lg font-bold text-white">Each Year ≈ +5 Human Years</div>
            <p className="text-zinc-400 font-sans mt-2">Steady adult cellular turnover (+4.8 for Staffies up to +6.0 for heavy Bullies).</p>
          </div>
        </div>

        {/* Step-by-Step Worked Example */}
        <div className="space-y-3 text-xs sm:text-sm font-mono text-zinc-300">
          <h3 className="text-sm font-bold text-white font-sans">
            Worked Example: 6-Year-Old American Pit Bull Terrier
          </h3>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 1: First Year Maturity</span>
            <span className="font-bold text-white">Year 1 = 15 human years</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 2: Second Year Maturity</span>
            <span className="font-bold text-white">Year 2 = +9 human years (Subtotal: 24)</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 3: Remaining 4 Years (Years 3, 4, 5, 6)</span>
            <span className="font-bold text-white">4 years × 5 human years/year = +20 human years</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 4: Total Biological Equivalent Age</span>
            <span className="font-bold text-emerald-400">24 + 20 = 44 Human Years</span>
          </div>
        </div>
      </section>

      {/* WHEN TO SEE A VET */}
      <WhenToSeeVet
        context="senior dog health and cognitive changes"
        customSymptoms={[
          'Disorientation, pacing aimlessly, or getting stuck behind doors (Canine Cognitive Dysfunction Syndrome / Dog Dementia)',
          'Sudden changes in sleep-wake cycles (pacing and whining at night, deep sleeping all day)',
          'Stiffness upon rising, difficulty jumping into cars, or reluctance to climb stairs (arthritis progression)',
          'New or rapidly enlarging lumps, bumps, or skin nodules (mast cell tumor screening)',
          'Loss of house training or unexplained urinary accidents in a previously trained dog',
          'Cloudy, red, or painful eyes with squinting (glaucoma or uveitis emergency)'
        ]}
      />

      {/* FAQS */}
      <FaqSection faqs={faqs} title="Canine Age & Life Stage Frequently Asked Questions" />

      {/* SOURCES */}
      <SourcesList sources={VET_SOURCES} />

      {/* AUTHOR */}
      <AuthorByline topic="Canine Gerontology & Cellular Senescence" />
    </div>
  );
};
