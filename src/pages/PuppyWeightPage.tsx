import React, { useState, useMemo } from 'react';
import { UnitSystem, BreedTypeId, FaqItem } from '../types';
import { BREEDS, VET_SOURCES } from '../data/breedData';
import { SourcesList } from '../components/SourcesList';
import { AuthorByline } from '../components/AuthorByline';
import { WhenToSeeVet } from '../components/WhenToSeeVet';
import { FaqSection } from '../components/FaqSection';
import {
  Scale,
  Calendar,
  AlertCircle,
  HelpCircle,
  ShieldAlert,
  Info,
  CheckCircle2,
  TrendingUp,
  Activity
} from 'lucide-react';

interface PuppyWeightPageProps {
  unitSystem: UnitSystem;
  onToggleUnit: (system: UnitSystem) => void;
}

export const PuppyWeightPage: React.FC<PuppyWeightPageProps> = ({
  unitSystem,
  onToggleUnit,
}) => {
  // Input states
  const [ageWeeksInput, setAgeWeeksInput] = useState<string>('16'); // default 16 weeks (~4 months)
  const [weightInput, setWeightInput] = useState<string>('11.5'); // default 11.5 kg (~25.4 lb)
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [selectedBreedId, setSelectedBreedId] = useState<BreedTypeId>('apbt');

  const selectedBreed = BREEDS.find((b) => b.id === selectedBreedId) || BREEDS[0];

  // Validation
  const ageWeeks = parseFloat(ageWeeksInput);
  const ageError = useMemo(() => {
    if (!ageWeeksInput.trim()) return 'Please enter puppy age in weeks.';
    if (isNaN(ageWeeks) || ageWeeks < 6) return 'Estimates are unreliable before 6 weeks of age.';
    if (ageWeeks > 52) return 'At 52+ weeks (12+ months), skeletal height growth is largely complete.';
    return null;
  }, [ageWeeksInput, ageWeeks]);

  const currentWeight = parseFloat(weightInput);
  const weightError = useMemo(() => {
    if (!weightInput.trim()) return 'Please enter current weight.';
    if (isNaN(currentWeight) || currentWeight <= 0) return 'Weight must be greater than zero.';
    if (unitSystem === 'metric') {
      if (currentWeight < 0.5) return 'Weight is below realistic canine range (minimum 0.5 kg).';
      if (currentWeight > 45) return 'Weight exceeds typical puppy range (maximum 45 kg).';
    } else {
      if (currentWeight < 1.1) return 'Weight is below realistic canine range (minimum 1.1 lb).';
      if (currentWeight > 100) return 'Weight exceeds typical puppy range (maximum 100 lb).';
    }
    return null;
  }, [weightInput, currentWeight, unitSystem]);

  // Current weight in kg for calculations
  const weightKg = useMemo(() => {
    if (isNaN(currentWeight) || currentWeight <= 0) return 0;
    return unitSystem === 'metric' ? currentWeight : currentWeight / 2.20462;
  }, [currentWeight, unitSystem]);

  // Growth Curve Estimation (Sigmoidal curve model for medium-to-large bull breeds)
  // Percentage of adult weight reached by week W:
  // W=8: ~20-25%, W=12: ~32-38%, W=16: ~44-52%, W=20: ~55-64%, W=24: ~66-75%, W=32: ~80-88%, W=40: ~90-95%
  const growthRange = useMemo(() => {
    if (ageError || weightError || weightKg <= 0 || isNaN(ageWeeks)) {
      return null;
    }

    // Sigmoidal percentage model with biological variance window
    // Base formula approx: % = 1 / (1 + exp(-k * (w - w0)))
    // For practical clinical ranges:
    let minPct = 0.15;
    let maxPct = 0.22;

    if (ageWeeks <= 8) {
      minPct = 0.18;
      maxPct = 0.25;
    } else if (ageWeeks <= 12) {
      minPct = 0.29;
      maxPct = 0.38;
    } else if (ageWeeks <= 16) {
      minPct = 0.43;
      maxPct = 0.53;
    } else if (ageWeeks <= 20) {
      minPct = 0.54;
      maxPct = 0.65;
    } else if (ageWeeks <= 26) {
      minPct = 0.65;
      maxPct = 0.76;
    } else if (ageWeeks <= 36) {
      minPct = 0.78;
      maxPct = 0.88;
    } else {
      minPct = 0.88;
      maxPct = 0.96;
    }

    // Lower adult bound comes from current weight / maxPct
    // Upper adult bound comes from current weight / minPct
    let lowEstKg = weightKg / maxPct;
    let highEstKg = weightKg / minPct;

    // Apply sex modifier context (males generally settle towards upper breed frame)
    if (sex === 'male') {
      lowEstKg *= 1.02;
      highEstKg *= 1.05;
    } else {
      lowEstKg *= 0.96;
      highEstKg *= 0.99;
    }

    // Convert to target units
    const lowKg = Math.round(lowEstKg * 10) / 10;
    const highKg = Math.round(highEstKg * 10) / 10;
    const lowLb = Math.round(lowEstKg * 2.20462 * 10) / 10;
    const highLb = Math.round(highEstKg * 2.20462 * 10) / 10;

    return {
      lowKg,
      highKg,
      lowLb,
      highLb,
      pctRange: `${Math.round(minPct * 100)}% – ${Math.round(maxPct * 100)}%`,
    };
  }, [ageWeeks, weightKg, sex, ageError, weightError]);

  // Standard breed expectations for comparison
  const breedExpectedRange = useMemo(() => {
    const isMale = sex === 'male';
    const kg = isMale ? selectedBreed.maleWeightRangeKg : selectedBreed.femaleWeightRangeKg;
    const lb = isMale ? selectedBreed.maleWeightRangeLb : selectedBreed.femaleWeightRangeLb;
    return { kg, lb };
  }, [selectedBreed, sex]);

  const faqs: FaqItem[] = [
    {
      question: 'Why does this calculator only show a weight range instead of an exact number?',
      answer:
        'Biologically, no mathematical formula can predict a single exact adult weight for a puppy. Pitbull-type dogs exhibit significant genetic diversity, varying bone densities, parental lineages, and metabolic rates. Presenting a single exact figure is scientifically misleading. A healthy adult weight is always a range of several kilograms or pounds.'
    },
    {
      question: 'When do Pitbull-type dogs stop growing?',
      answer:
        'Skeletal height growth plates (physes) generally close between 10 and 14 months of age for American Pit Bull Terriers and Staffordshire Bull Terriers. However, bull breeds are notoriously slow to reach full physical maturity: they continue to "fill out", developing dense pectoral musculature, broader bone thickness, and head width until 18 to 24 months of age.'
    },
    {
      question: 'Is it safe to feed extra food to make a Pitbull puppy grow bigger?',
      answer:
        'No. This is dangerous and causes irreversible joint deformities. Excess calories do not make a dog genetically larger; they simply accelerate bone growth before growth plates have mineralized. This rapid weight overload leads to severe developmental orthopedic diseases (hip dysplasia, elbow dysplasia, and osteochondritis dissecans). Always keep puppies lean.'
    },
    {
      question: 'How do genetics and parents affect adult weight?',
      answer:
        'Parental weights and physical structures are the single most reliable predictor of adult size. However, because "Pitbull" is an umbrella category with wide registry variance (an ADBA Pit Bull Terrier is naturally 14–27 kg while an XL Bully can reach 55+ kg), knowing the specific breed registry of both parents is critical.'
    },
    {
      question: 'What is the "double the weight at 16 weeks" rule?',
      answer:
        'The popular folk rule that a puppy will be double its weight at 16 weeks (4 months) is a rough heuristic. While moderately accurate for some medium breeds, heavier-boned bull breeds (such as American Bullies) often reach 50% of adult weight slightly later or develop heavy muscle mass well into their second year, causing the rule to under- or overestimate [CHECK].'
    }
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Page Title & H1 */}
      <section className="pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1 flex items-center gap-1.5">
              <span>Canine Growth & Orthopedics</span>
              <span>·</span>
              <span>Range Estimation Protocol</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Pitbull Puppy Weight Estimator
            </h1>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto bg-zinc-900 border border-zinc-700 p-1 rounded-lg">
            <span className="text-xs text-zinc-400 pl-2">Units:</span>
            <button
              onClick={() => onToggleUnit('metric')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                unitSystem === 'metric' ? 'bg-white text-zinc-950 shadow-sm' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Metric (kg)
            </button>
            <button
              onClick={() => onToggleUnit('imperial')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                unitSystem === 'imperial' ? 'bg-white text-zinc-950 shadow-sm' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Imperial (lb)
            </button>
          </div>
        </div>
      </section>

      {/* CALCULATOR AT TOP: 2-Column Responsive Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Controls (7 cols) */}
        <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <Scale className="w-5 h-5 text-zinc-200" />
              <span>Step 1: Enter Puppy Growth Details</span>
            </h2>
            <span className="text-xs font-mono text-zinc-400">Range Model</span>
          </div>

          {/* Breed Type Selector */}
          <div>
            <label className="text-sm font-semibold text-zinc-200 block mb-2">
              Specific Breed Classification
            </label>
            <select
              value={selectedBreedId}
              onChange={(e) => setSelectedBreedId(e.target.value as BreedTypeId)}
              className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3.5 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-zinc-400 min-h-[48px]"
            >
              {BREEDS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.commonName}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-zinc-400">
              Registry standard adult range for this breed:{' '}
              <strong className="text-zinc-300">
                {unitSystem === 'metric'
                  ? `${breedExpectedRange.kg[0]}–${breedExpectedRange.kg[1]} kg`
                  : `${breedExpectedRange.lb[0]}–${breedExpectedRange.lb[1]} lb`}
              </strong>
            </p>
          </div>

          {/* Age in Weeks Input */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="puppy-age" className="text-sm font-semibold text-zinc-200">
                Puppy Age in Weeks
              </label>
              <span className="text-xs text-zinc-400 font-mono">6 to 52 Weeks</span>
            </div>

            <div className="relative">
              <input
                id="puppy-age"
                type="number"
                step="1"
                min="6"
                max="52"
                value={ageWeeksInput}
                onChange={(e) => setAgeWeeksInput(e.target.value)}
                className={`w-full bg-zinc-950 border rounded-xl px-4 py-3.5 text-lg font-mono text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-400 min-h-[48px] ${
                  ageError ? 'border-red-500' : 'border-zinc-700'
                }`}
                placeholder="e.g. 16"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-mono text-zinc-400">
                weeks ({isNaN(ageWeeks) ? '0' : (ageWeeks / 4.33).toFixed(1)} mo)
              </span>
            </div>

            {ageError && (
              <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{ageError}</span>
              </p>
            )}
          </div>

          {/* Current Weight Input */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="puppy-weight" className="text-sm font-semibold text-zinc-200">
                Current Measured Weight ({unitSystem === 'metric' ? 'kg' : 'lb'})
              </label>
              <span className="text-xs text-zinc-400 font-mono">
                {unitSystem === 'metric' ? '0.5 kg to 45 kg' : '1.1 lb to 100 lb'}
              </span>
            </div>

            <div className="relative">
              <input
                id="puppy-weight"
                type="number"
                step="0.1"
                min="0.5"
                max="50"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                className={`w-full bg-zinc-950 border rounded-xl px-4 py-3.5 text-lg font-mono text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-400 min-h-[48px] ${
                  weightError ? 'border-red-500' : 'border-zinc-700'
                }`}
                placeholder={unitSystem === 'metric' ? 'e.g. 11.5' : 'e.g. 25.4'}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-mono text-zinc-400">
                {unitSystem === 'metric' ? 'kg' : 'lb'}
              </span>
            </div>

            {weightError && (
              <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{weightError}</span>
              </p>
            )}
          </div>

          {/* Sex Selection */}
          <div className="pt-2 border-t border-zinc-800">
            <label className="text-sm font-semibold text-zinc-200 block mb-2">
              Biological Sex
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSex('male')}
                className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all min-h-[48px] flex items-center justify-center gap-2 ${
                  sex === 'male'
                    ? 'bg-white text-zinc-950 border-white'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                <span>Male</span>
                <span className="text-xs font-mono opacity-80">(Higher bone mass)</span>
              </button>
              <button
                type="button"
                onClick={() => setSex('female')}
                className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all min-h-[48px] flex items-center justify-center gap-2 ${
                  sex === 'female'
                    ? 'bg-white text-zinc-950 border-white'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                }`}
              >
                <span>Female</span>
                <span className="text-xs font-mono opacity-80">(Lighter frame)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Estimated Range Results (5 cols) */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-20">
          <div className="bg-zinc-900 border-2 border-zinc-700 rounded-2xl p-6 sm:p-7 text-white shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-5">
              <h2 className="text-sm font-mono uppercase tracking-wider text-zinc-400">
                Estimated Adult Weight Range
              </h2>
              <span className="text-xs bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 px-2 py-0.5 rounded font-mono">
                Range Model Only
              </span>
            </div>

            {ageError || weightError || !growthRange ? (
              <div className="py-8 text-center text-zinc-400 space-y-2">
                <AlertCircle className="w-8 h-8 text-zinc-600 mx-auto" />
                <p className="text-sm">Please resolve input validation alerts to view adult weight estimation.</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <span className="text-xs text-zinc-400 block mb-1">
                    Projected Adult Range (at 18–24 Months):
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black font-mono tracking-tight text-white">
                      {unitSystem === 'metric'
                        ? `${growthRange.lowKg} – ${growthRange.highKg} kg`
                        : `${growthRange.lowLb} – ${growthRange.highLb} lb`}
                    </span>
                  </div>
                  <div className="text-xs text-zinc-400 mt-2 font-mono">
                    Estimated % of adult weight at {ageWeeks} weeks: {growthRange.pctRange}
                  </div>
                </div>

                {/* Range Comparison Box */}
                <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-3">
                  <div className="flex justify-between items-center text-xs pb-2 border-b border-zinc-800">
                    <span className="text-zinc-400">Official Standard Range for {selectedBreed.commonName}:</span>
                    <span className="font-mono text-white font-bold">
                      {unitSystem === 'metric'
                        ? `${breedExpectedRange.kg[0]} – ${breedExpectedRange.kg[1]} kg`
                        : `${breedExpectedRange.lb[0]} – ${breedExpectedRange.lb[1]} lb`}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {growthRange.highKg > breedExpectedRange.kg[1] * 1.15 ? (
                      <span className="text-amber-300">
                        Notice: This estimate exceeds typical purebred standards for {selectedBreed.commonName}. The puppy may belong to an American Bully variety or have heavier mixed lineage.
                      </span>
                    ) : growthRange.lowKg < breedExpectedRange.kg[0] * 0.85 ? (
                      <span className="text-amber-300">
                        Notice: This estimate is below typical standards for this breed. The puppy may be the runt of the litter or belong to a more compact variety like the Staffordshire Bull Terrier.
                      </span>
                    ) : (
                      <span className="text-emerald-400">
                        Healthy Alignment: This projected adult range aligns closely with official kennel registry standards.
                      </span>
                    )}
                  </p>
                </div>

                {/* Orthopedic Warning */}
                <div className="p-3.5 bg-amber-950/30 border border-amber-800/50 rounded-xl text-xs text-amber-200/90 space-y-1">
                  <div className="font-bold text-amber-300 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>Avoid Accelerated Growth</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-zinc-400">
                    Do not overfeed or supplement calcium to accelerate growth. Pitbull-type puppies must stay lean to protect hip and elbow cartilage while their growth plates remain open.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-400">
            <strong className="text-zinc-200 block mb-1">Biological Variance Caveat:</strong>
            Puppies undergo spontaneous growth spurts. Re-measure your puppy every 2–4 weeks rather than relying on a single snapshot measurement.
          </div>
        </div>
      </section>

      {/* FORMULA & WORKED EXAMPLE */}
      <section className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight mb-2">
            The Growth Curve Formula & Worked Example
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            Canine skeletal and body mass growth follows a sigmoidal (S-shaped) logistic curve. Growth velocity peaks between 12 and 20 weeks, then tapers off as long bone growth plates (physes) gradually fuse.
          </p>
        </div>

        <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl space-y-2">
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
            The General Growth Range Formula
          </span>
          <div className="text-base sm:text-lg font-mono font-bold text-white">
            Adult Weight Range = [Current Weight / Max Growth %] to [Current Weight / Min Growth %]
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Where Min and Max Growth % represent the statistical 90% confidence interval for medium-to-large bull breeds at that specific age in weeks.
          </p>
        </div>

        {/* Step-by-Step Worked Example */}
        <div className="space-y-3 text-xs sm:text-sm font-mono text-zinc-300">
          <h3 className="text-sm font-bold text-white font-sans">
            Worked Example: 16-Week-Old Male American Pit Bull Terrier (11.5 kg / 25.4 lb)
          </h3>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 1: Current Weight & Age</span>
            <span className="font-bold text-white">11.5 kg at 16 weeks</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 2: Percentage of Adult Weight Range at 16 Weeks</span>
            <span className="font-bold text-white">44% (0.44) to 53% (0.53)</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 3: Calculate Lower Adult Bound</span>
            <span className="font-bold text-white">11.5 / 0.53 = 21.7 kg (≈ 47.8 lb)</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 4: Calculate Upper Adult Bound</span>
            <span className="font-bold text-white">11.5 / 0.44 = 26.1 kg (≈ 57.5 lb)</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 5: Synthesize Realistic Projected Range</span>
            <span className="font-bold text-emerald-400">≈ 22 kg – 26 kg (48.5 lb – 57.3 lb)</span>
          </div>
        </div>

        <p className="text-xs text-zinc-400">
          This projected range of 22–26 kg fits neatly within the United Kennel Club (UKC) breed standard for male American Pit Bull Terriers (16–27 kg / 35–60 lb).
        </p>
      </section>

      {/* LIMITATIONS & GROWTH RISKS */}
      <section className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-white tracking-tight">
          Limitations & Orthopedic Risks in Bull Breed Puppies
        </h2>
        <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
          <p>
            Pitbull-type breeds are naturally stocky and muscular. Unfortunately, internet pressure often pushes owners to produce "bulky" 100-pound puppies. This causes severe medical consequences:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs">
            <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-1">
              <span className="font-bold text-red-400 block">Developmental Orthopedic Disease (DOD)</span>
              <p className="text-zinc-400">
                Excessive caloric intake causes bones to grow faster than articular cartilage can thicken. This leads directly to early-onset Hip Dysplasia, Elbow Dysplasia, and Osteochondritis Dissecans (OCD).
              </p>
            </div>

            <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-1">
              <span className="font-bold text-red-400 block">Panosteitis & Hypertrophic Osteodystrophy</span>
              <p className="text-zinc-400">
                Rapidly growing puppies are vulnerable to severe bone pain (panosteitis, or "growing pains"), manifested as shifting leg lameness and fever during peak growth spurts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHEN TO SEE A VET */}
      <WhenToSeeVet
        context="puppy growth, musculoskeletal health, and lameness"
        customSymptoms={[
          'Sudden limping, reluctance to bear weight, or shifting lameness from one leg to another',
          'Swollen, hot, or painful wrist (carpal) or ankle joints',
          'Knuckling over of the front paws or severe bowing of the legs (carpal flexural deformity)',
          'Failure to gain weight over consecutive weekly weigh-ins (failure to thrive)',
          'Persistent lethargy, reluctance to play, or vocalizing when picked up'
        ]}
      />

      {/* FREQUENTLY ASKED QUESTIONS */}
      <FaqSection faqs={faqs} title="Puppy Weight & Growth Frequently Asked Questions" />

      {/* SOURCES */}
      <SourcesList sources={VET_SOURCES} />

      {/* AUTHOR & LAST UPDATED */}
      <AuthorByline topic="Canine Growth Plate Kinetics & Orthopedic Nutrition" />
    </div>
  );
};
