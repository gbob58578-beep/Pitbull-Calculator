import React, { useState, useMemo } from 'react';
import { UnitSystem, FaqItem } from '../types';
import { VET_SOURCES } from '../data/breedData';
import { SourcesList } from '../components/SourcesList';
import { AuthorByline } from '../components/AuthorByline';
import { WhenToSeeVet } from '../components/WhenToSeeVet';
import { FaqSection } from '../components/FaqSection';
import {
  Flame,
  Scale,
  Utensils,
  AlertCircle,
  HelpCircle,
  CheckCircle,
  Info,
  Layers,
  ArrowRight
} from 'lucide-react';

interface CalorieCalculatorPageProps {
  unitSystem: UnitSystem;
  onToggleUnit: (system: UnitSystem) => void;
}

export const CalorieCalculatorPage: React.FC<CalorieCalculatorPageProps> = ({
  unitSystem,
  onToggleUnit,
}) => {
  // Input states
  const [weightInput, setWeightInput] = useState<string>('25'); // default 25 kg (~55 lb)
  const [multiplierKey, setMultiplierKey] = useState<string>('neutered_adult');
  const [foodUnit, setFoodUnit] = useState<'per_kg' | 'per_cup'>('per_kg');
  const [kcalPerKgInput, setKcalPerKgInput] = useState<string>('3650');
  const [kcalPerCupInput, setKcalPerCupInput] = useState<string>('365');
  const [mealsPerDay, setMealsPerDay] = useState<number>(2);

  // Multiplier options from prompt & WSAVA standard
  const MULTIPLIERS: Record<string, { label: string; factor: number; note: string }> = {
    puppy_under_4m: {
      label: 'Puppy Under 4 Months',
      factor: 3.0,
      note: 'High metabolic rate for rapid skeletal and cellular growth'
    },
    puppy_4m_to_adult: {
      label: 'Puppy 4 Months to Adult',
      factor: 2.0,
      note: 'Steady muscular growth phase until skeletal maturity (~12–18 months)'
    },
    neutered_adult: {
      label: 'Neutered / Spayed Adult',
      factor: 1.6,
      note: 'Standard baseline for spayed or neutered adult Pitbull-type dogs'
    },
    intact_adult: {
      label: 'Intact Adult',
      factor: 1.8,
      note: 'Higher basal metabolic rate due to hormonal expenditure'
    },
    active_working: {
      label: 'High Energy / Working / Agility',
      factor: 2.2,
      note: 'Weight pull, endurance running, or working dogs exercising 2+ hours daily'
    },
    weight_loss: {
      label: 'Weight Loss Target',
      factor: 1.1,
      note: 'Controlled reduction to encourage safe, gradual adipose loss'
    }
  };

  // Convert weight to kg for calculations
  const weightKg = useMemo(() => {
    const raw = parseFloat(weightInput);
    if (isNaN(raw) || raw <= 0) return 0;
    return unitSystem === 'metric' ? raw : raw / 2.20462;
  }, [weightInput, unitSystem]);

  // Error validation
  const weightError = useMemo(() => {
    const raw = parseFloat(weightInput);
    if (!weightInput.trim()) return 'Please enter your dog’s weight.';
    if (isNaN(raw) || raw <= 0) return 'Weight must be greater than zero.';
    if (unitSystem === 'metric') {
      if (raw < 1) return 'Weight is below realistic canine range (minimum 1 kg).';
      if (raw > 90) return 'Weight exceeds typical Pitbull-type range (maximum 90 kg).';
    } else {
      if (raw < 2.2) return 'Weight is below realistic canine range (minimum 2.2 lb).';
      if (raw > 200) return 'Weight exceeds typical Pitbull-type range (maximum 200 lb).';
    }
    return null;
  }, [weightInput, unitSystem]);

  const foodDensityError = useMemo(() => {
    if (foodUnit === 'per_kg') {
      const raw = parseFloat(kcalPerKgInput);
      if (!kcalPerKgInput.trim()) return 'Enter kcal/kg from food packaging.';
      if (isNaN(raw) || raw < 1000 || raw > 6000) {
        return 'Standard commercial dog food ranges between 1,000 and 6,000 kcal/kg.';
      }
    } else {
      const raw = parseFloat(kcalPerCupInput);
      if (!kcalPerCupInput.trim()) return 'Enter kcal/cup from food packaging.';
      if (isNaN(raw) || raw < 150 || raw > 800) {
        return 'Standard commercial dog food ranges between 150 and 800 kcal/cup.';
      }
    }
    return null;
  }, [foodUnit, kcalPerKgInput, kcalPerCupInput]);

  // Exact Veterinary Calculations
  // RER = 70 * (kg ^ 0.75)
  const rer = useMemo(() => {
    if (weightKg <= 0 || weightError) return 0;
    return 70 * Math.pow(weightKg, 0.75);
  }, [weightKg, weightError]);

  const selectedMultiplier = MULTIPLIERS[multiplierKey] || MULTIPLIERS.neutered_adult;
  const mer = useMemo(() => {
    return rer * selectedMultiplier.factor;
  }, [rer, selectedMultiplier]);

  // Food quantities
  const foodGramsPerDay = useMemo(() => {
    if (mer <= 0 || foodDensityError) return 0;
    if (foodUnit === 'per_kg') {
      const density = parseFloat(kcalPerKgInput);
      if (isNaN(density) || density <= 0) return 0;
      return (mer / density) * 1000;
    } else {
      // Estimated: average kibble density is approx 100g per cup if only kcal/cup provided
      const kcalCup = parseFloat(kcalPerCupInput);
      if (isNaN(kcalCup) || kcalCup <= 0) return 0;
      const cups = mer / kcalCup;
      return cups * 105; // ~105g standard kibble cup estimate [CHECK]
    }
  }, [mer, foodUnit, kcalPerKgInput, kcalPerCupInput, foodDensityError]);

  const foodCupsPerDay = useMemo(() => {
    if (mer <= 0 || foodDensityError) return 0;
    if (foodUnit === 'per_cup') {
      const kcalCup = parseFloat(kcalPerCupInput);
      if (isNaN(kcalCup) || kcalCup <= 0) return 0;
      return mer / kcalCup;
    } else {
      const density = parseFloat(kcalPerKgInput);
      if (isNaN(density) || density <= 0) return 0;
      // Average 1 cup dry kibble ≈ 105 grams
      return (mer / density) * (1000 / 105);
    }
  }, [mer, foodUnit, kcalPerKgInput, kcalPerCupInput, foodDensityError]);

  const gramsPerMeal = foodGramsPerDay / mealsPerDay;
  const cupsPerMeal = foodCupsPerDay / mealsPerDay;
  const foodOzPerDay = foodGramsPerDay / 28.3495;
  const ozPerMeal = foodOzPerDay / mealsPerDay;

  // FAQs for this page
  const faqs: FaqItem[] = [
    {
      question: 'What is RER and how is it calculated for dogs?',
      answer:
        'RER stands for Resting Energy Requirement. It represents the baseline calories a dog needs at complete rest in a thermo-neutral room to power vital organs (heart, respiration, kidneys, and brain). The scientifically validated formula endorsed by the World Small Animal Veterinary Association (WSAVA) and the National Research Council (NRC) is: RER = 70 × (Body Weight in kg)^0.75.'
    },
    {
      question: 'Why do Pitbull-type dogs often need different calorie multipliers?',
      answer:
        'American Pit Bull Terriers, Staffordshire Bull Terriers, and American Bullies are dense, high-muscle breeds. Muscle tissue is metabolically more demanding than adipose (fat) tissue, burning more calories even at rest. However, inactive or older dogs can quickly become overweight if fed active working multipliers. Always observe Body Condition Score (BCS) and adjust portions gradually.'
    },
    {
      question: 'Where can I find the kcal value on my dog food bag?',
      answer:
        'Pet food regulations (AAFCO) require manufacturers to print calorie content on the packaging, usually near the Guaranteed Analysis or ingredients list. Look for "Calorie Content (Calculated): ME = ... kcal/kg" or "ME = ... kcal/cup". If your food is in grams, kcal/kg divided by 10 gives kcal per 100g.'
    },
    {
      question: 'How do treats and table scraps factor into daily calories?',
      answer:
        'Veterinary nutritionists strictly recommend that treats, chews, training rewards, and table foods make up no more than 10% of your dog’s total daily caloric allowance (MER). The remaining 90% must come from a complete and balanced diet to avoid micronutrient and calcium deficiencies.'
    },
    {
      question: 'How quickly should I adjust my dog’s food if they are gaining or losing weight?',
      answer:
        'Never make drastic feeding changes overnight. If your dog is gaining excess fat, reduce daily kcal by 10% to 15% and re-weigh after two to three weeks. For safe canine weight loss, target a rate of 1% to 2% of total body weight loss per week.'
    }
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Page Title & H1 */}
      <section className="pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1 flex items-center gap-1.5">
              <span>Veterinary Nutrition Tool</span>
              <span>·</span>
              <span>RER / MER Protocol</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Pitbull Calorie & Food Calculator
            </h1>
          </div>

          {/* Quick unit switcher */}
          <div className="flex items-center gap-2 self-start sm:self-auto bg-zinc-900 border border-zinc-700 p-1 rounded-lg">
            <span className="text-xs text-zinc-400 pl-2">Units:</span>
            <button
              onClick={() => onToggleUnit('metric')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                unitSystem === 'metric'
                  ? 'bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Metric (kg)
            </button>
            <button
              onClick={() => onToggleUnit('imperial')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                unitSystem === 'imperial'
                  ? 'bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Imperial (lb)
            </button>
          </div>
        </div>
      </section>

      {/* CALCULATOR AT TOP: 2-Column Responsive Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Form Controls (7 cols) */}
        <div className="lg:col-span-7 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h2 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <Flame className="w-5 h-5 text-zinc-200" />
              <span>Step 1: Enter Dog Details & Food Specs</span>
            </h2>
            <span className="text-xs font-mono text-zinc-400">Live Validation</span>
          </div>

          {/* Input 1: Weight */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="dog-weight" className="text-sm font-semibold text-zinc-200">
                Dog’s Current Weight ({unitSystem === 'metric' ? 'kg' : 'pounds (lb)'})
              </label>
              <span className="text-xs text-zinc-400 font-mono">
                {unitSystem === 'metric' ? '1 kg to 90 kg' : '2.2 lb to 200 lb'}
              </span>
            </div>

            <div className="relative">
              <input
                id="dog-weight"
                type="number"
                step="0.1"
                min="0.5"
                max="100"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                className={`w-full bg-zinc-950 border rounded-xl px-4 py-3.5 text-lg font-mono text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-400 min-h-[48px] ${
                  weightError ? 'border-red-500' : 'border-zinc-700'
                }`}
                placeholder={unitSystem === 'metric' ? 'e.g. 25' : 'e.g. 55'}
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

          {/* Input 2: Life Stage & Multiplier */}
          <div>
            <label className="text-sm font-semibold text-zinc-200 block mb-2">
              Life Stage & Activity Multiplier (MER Factor)
            </label>
            <div className="space-y-2">
              {Object.entries(MULTIPLIERS).map(([key, data]) => {
                const isSelected = multiplierKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMultiplierKey(key)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all min-h-[48px] flex items-center justify-between ${
                      isSelected
                        ? 'bg-zinc-950 border-white text-white'
                        : 'bg-zinc-950/60 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-sm flex items-center gap-2">
                        <span>{data.label}</span>
                        <span className="font-mono text-xs text-zinc-400">
                          ({data.factor}× RER)
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-0.5">{data.note}</p>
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

          {/* Input 3: Food Energy Density from Label */}
          <div className="pt-2 border-t border-zinc-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <label className="text-sm font-semibold text-zinc-200">
                Food Calorie Density (From Packaging Label)
              </label>

              {/* Toggle density unit */}
              <div className="flex items-center gap-1 bg-zinc-950 p-1 border border-zinc-800 rounded-lg">
                <button
                  type="button"
                  onClick={() => setFoodUnit('per_kg')}
                  className={`px-2 py-1 text-xs font-mono rounded ${
                    foodUnit === 'per_kg'
                      ? 'bg-zinc-800 text-white font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  kcal / kg
                </button>
                <button
                  type="button"
                  onClick={() => setFoodUnit('per_cup')}
                  className={`px-2 py-1 text-xs font-mono rounded ${
                    foodUnit === 'per_cup'
                      ? 'bg-zinc-800 text-white font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  kcal / cup
                </button>
              </div>
            </div>

            {foodUnit === 'per_kg' ? (
              <div>
                <div className="relative">
                  <input
                    type="number"
                    step="10"
                    min="1000"
                    max="6000"
                    value={kcalPerKgInput}
                    onChange={(e) => setKcalPerKgInput(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3.5 text-base font-mono text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-400 min-h-[48px]"
                    placeholder="e.g. 3650"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-zinc-400">
                    kcal / kg
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  Typical dry kibble contains 3,400–3,800 kcal/kg. Look for "Calorie Content: ME".
                </p>
              </div>
            ) : (
              <div>
                <div className="relative">
                  <input
                    type="number"
                    step="5"
                    min="150"
                    max="800"
                    value={kcalPerCupInput}
                    onChange={(e) => setKcalPerCupInput(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3.5 text-base font-mono text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-400 min-h-[48px]"
                    placeholder="e.g. 365"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-zinc-400">
                    kcal / 8-oz cup
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  Standard measuring cup (8 fl oz / ~240 ml). Most dry foods average 340–400 kcal/cup.
                </p>
              </div>
            )}

            {foodDensityError && (
              <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{foodDensityError}</span>
              </p>
            )}
          </div>

          {/* Input 4: Feeding Frequency / Meals Per Day */}
          <div className="pt-2 border-t border-zinc-800">
            <label className="text-sm font-semibold text-zinc-200 block mb-2">
              Feeding Frequency (Meals Per Day)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setMealsPerDay(num)}
                  className={`py-2.5 px-3 rounded-xl border text-sm font-semibold transition-all min-h-[44px] ${
                    mealsPerDay === num
                      ? 'bg-white text-zinc-950 border-white'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  {num} {num === 1 ? 'Meal' : 'Meals'} / Day
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-xs text-zinc-400">
              Adult Pitbulls thrive on 2 meals daily; puppies under 6 months should receive 3 meals to avoid hypoglycemia.
            </p>
          </div>
        </div>

        {/* Right Column: Calculated Results Card (5 cols) */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-20">
          <div className="bg-zinc-900 border-2 border-zinc-700 rounded-2xl p-6 sm:p-7 text-white shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-5">
              <h2 className="text-sm font-mono uppercase tracking-wider text-zinc-400">
                Calculated Daily Nutrition
              </h2>
              <span className="text-xs bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 px-2 py-0.5 rounded font-mono">
                Verified Formula
              </span>
            </div>

            {weightError || foodDensityError ? (
              <div className="py-8 text-center text-zinc-400 space-y-2">
                <AlertCircle className="w-8 h-8 text-zinc-600 mx-auto" />
                <p className="text-sm">Please resolve the input validation alerts to view calculations.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Total Daily Energy (MER) */}
                <div>
                  <span className="text-xs text-zinc-400 block mb-1">
                    Daily Calorie Target (Maintenance Energy / MER)
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-black font-mono tracking-tight text-white">
                      {Math.round(mer).toLocaleString()}
                    </span>
                    <span className="text-lg font-mono text-zinc-400">kcal / day</span>
                  </div>
                  <div className="text-xs text-zinc-400 mt-1 font-mono">
                    Resting Baseline (RER): {Math.round(rer)} kcal/day · Multiplier: {selectedMultiplier.factor}×
                  </div>
                </div>

                {/* Primary Daily Food Quantity */}
                <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl space-y-4">
                  <div>
                    <div className="text-xs text-zinc-400 mb-1 flex items-center justify-between">
                      <span className="font-semibold text-zinc-300">Total Food Per Day:</span>
                      <span className="font-mono text-[11px] text-zinc-400">100% of Daily Intake</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="bg-zinc-900 p-3 rounded-lg border border-zinc-800">
                        <span className="text-xs text-zinc-400 block">Metric Weight</span>
                        <div className="text-xl font-bold font-mono text-white mt-0.5">
                          {Math.round(foodGramsPerDay)}{' '}
                          <span className="text-xs font-normal text-zinc-400">grams/day</span>
                        </div>
                      </div>

                      <div className="bg-zinc-900 p-3 rounded-lg border border-zinc-800">
                        <span className="text-xs text-zinc-400 block">Measuring Cups</span>
                        <div className="text-xl font-bold font-mono text-white mt-0.5">
                          {foodCupsPerDay.toFixed(2)}{' '}
                          <span className="text-xs font-normal text-zinc-400">cups/day</span>
                        </div>
                      </div>
                    </div>

                    {unitSystem === 'imperial' && (
                      <div className="mt-2 text-xs font-mono text-zinc-400 text-right">
                        Equivalent to ≈ {foodOzPerDay.toFixed(1)} oz of food per day
                      </div>
                    )}
                  </div>

                  {/* Per-Meal Portions */}
                  <div className="border-t border-zinc-800 pt-3">
                    <div className="text-xs text-zinc-400 mb-1 font-semibold text-zinc-300">
                      Per-Meal Portion ({mealsPerDay} meals daily):
                    </div>
                    <div className="flex items-center justify-between text-sm font-mono text-zinc-200">
                      <span>
                        <strong className="text-white text-base">{Math.round(gramsPerMeal)}g</strong> (≈ {cupsPerMeal.toFixed(2)} cups)
                      </span>
                      {unitSystem === 'imperial' && (
                        <span className="text-xs text-zinc-400">
                          (≈ {ozPerMeal.toFixed(1)} oz/meal)
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Maximum Treat Allowance (10% Rule) */}
                <div className="p-3.5 bg-zinc-950/70 border border-zinc-800 rounded-xl text-xs text-zinc-300 space-y-1">
                  <div className="flex justify-between font-semibold text-zinc-200">
                    <span>10% Treat Limit:</span>
                    <span className="font-mono text-white">{Math.round(mer * 0.10)} kcal max / day</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-snug">
                    If feeding treats, subtract treat calories from your dog’s main kibble portion to maintain weight stability.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-400">
            <strong className="text-zinc-200 block mb-1">Clinical Note:</strong>
            Use a digital kitchen scale for measuring grams. Measuring cups vary by up to 20% depending on kibble shape, kibble settlement, and brand.
          </div>
        </div>
      </section>

      {/* FORMULA EXPLANATION */}
      <section className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight mb-2">
            The Scientific Formula Explained
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            The resting metabolic rate of mammals does not scale directly with linear body weight; it scales allometrically with metabolic body surface area (Kleiber’s Law). A 30 kg dog does not need triple the food of a 10 kg dog.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl space-y-2">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
              1. Resting Energy Requirement (RER)
            </span>
            <div className="text-lg font-mono font-bold text-white">
              RER (kcal/day) = 70 × (Body Weight in kg)<sup>0.75</sup>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              This calculates the exact energy necessary to power cellular respiration, circulation, and basal thermal regulation at rest.
            </p>
          </div>

          <div className="p-5 bg-zinc-950 border border-zinc-800 rounded-xl space-y-2">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider block">
              2. Maintenance Energy Requirement (MER)
            </span>
            <div className="text-lg font-mono font-bold text-white">
              MER (kcal/day) = RER × Life Stage Multiplier
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Multipliers adjust for hormonal status (spayed/neutered vs intact), growth phase, and activity expenditure.
            </p>
          </div>
        </div>

        {/* Multipliers Reference Table */}
        <div className="overflow-x-auto pt-2">
          <h3 className="text-sm font-bold text-white mb-2">
            Official AAHA / WSAVA Starting Life-Stage Multipliers
          </h3>
          <table className="w-full text-xs text-left text-zinc-300 border-collapse">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950 text-zinc-400 font-mono">
                <th className="p-3">Life Stage / Physiological Status</th>
                <th className="p-3">Multiplier (× RER)</th>
                <th className="p-3">Clinical Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              <tr>
                <td className="p-3 font-semibold text-white">Puppy under 4 months</td>
                <td className="p-3 font-mono font-bold text-emerald-400">3.0 × RER</td>
                <td className="p-3 text-zinc-400">Peak cellular proliferation, bone mineralization, and neurological development.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Puppy 4 months to adult</td>
                <td className="p-3 font-mono font-bold text-emerald-400">2.0 × RER</td>
                <td className="p-3 text-zinc-400">Musculoskeletal mass accretion until growth plate closure at 12–18 months.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Neutered / Spayed Adult</td>
                <td className="p-3 font-mono font-bold text-emerald-400">1.6 × RER</td>
                <td className="p-3 text-zinc-400">Gonadectomy decreases metabolic energy expenditure by approximately 15–20%.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Intact Adult</td>
                <td className="p-3 font-mono font-bold text-emerald-400">1.8 × RER</td>
                <td className="p-3 text-zinc-400">Endogenous sex hormones maintain a higher basal metabolic turnover.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">High Energy / Working Dog</td>
                <td className="p-3 font-mono font-bold text-emerald-400">2.0 – 3.0 × RER</td>
                <td className="p-3 text-zinc-400">Canines engaged in heavy physical exercise, weight pulling, or daily working duties.</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-white">Weight Loss Candidate</td>
                <td className="p-3 font-mono font-bold text-amber-400">1.0 – 1.2 × RER (of ideal weight)</td>
                <td className="p-3 text-zinc-400">Creates a controlled deficit to mobilize adipose reserves without causing malnutrition.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* WORKED EXAMPLE */}
      <section className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1 block">
            Step-by-Step Numerical Walkthrough
          </span>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Worked Example: 25 kg Neutered Adult Pitbull
          </h2>
          <p className="text-sm text-zinc-400">
            Let’s calculate the exact food requirement for an adult neutered American Pit Bull Terrier weighing 25 kg (55.1 lb) eating dry kibble rated at 3,650 kcal/kg.
          </p>
        </div>

        <div className="space-y-3 text-xs sm:text-sm font-mono text-zinc-300">
          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 1: Determine Body Weight in kg</span>
            <span className="font-bold text-white">Weight = 25.0 kg</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 2: Calculate Metabolic Weight (kg^0.75)</span>
            <span className="font-bold text-white">25 ^ 0.75 = 11.1803</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 3: Calculate Resting Energy Requirement (RER)</span>
            <span className="font-bold text-white">70 × 11.1803 = 782.6 kcal/day</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 4: Apply Multiplier for Neutered Adult (1.6)</span>
            <span className="font-bold text-white">MER = 782.6 × 1.6 = 1,252.2 kcal/day</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 5: Convert kcal to Grams using Food Density (3,650 kcal/kg)</span>
            <span className="font-bold text-white">(1,252.2 / 3,650) × 1,000 = 343.1 grams/day</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 6: Split into 2 Daily Meals</span>
            <span className="font-bold text-white">343.1 / 2 = 171.5 grams per meal</span>
          </div>
        </div>

        <div className="text-xs text-zinc-400 bg-zinc-950 p-4 rounded-xl border border-zinc-800">
          <strong className="text-zinc-200 block mb-1">Observation:</strong>
          If measured in standard 8-oz dry measuring cups (assuming ~105g/cup), 343 grams corresponds to approximately 3.25 cups per day, or 1.62 cups per meal.
        </div>
      </section>

      {/* LIMITATIONS & BODY CONDITION SCORING */}
      <section className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-white tracking-tight">
          Clinical Limitations & The Body Condition Score (BCS) Rule
        </h2>
        <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
          <p>
            Mathematical formulas calculate theoretical averages. In clinical practice, two Pitbulls of identical weight can have metabolic rates that differ by <strong>15% to 20%</strong> based on ambient temperature, genetics, thyroid status, coat insulation, and daily spontaneous muscle activity.
          </p>
          <p>
            Never treat the calculated number as a permanent rule. Instead, treat it as a <strong>2-week baseline</strong>. Use the 9-point WSAVA Body Condition Score (BCS) system to evaluate your dog weekly:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
              <span className="font-bold text-amber-400 block mb-1">BCS 1–3: Underweight</span>
              <p className="text-zinc-400">Ribs, spine, and pelvic bones easily visible from a distance. Loss of muscle mass. Increase daily kcal by 10–15%.</p>
            </div>
            <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
              <span className="font-bold text-emerald-400 block mb-1">BCS 4–5: Ideal Condition</span>
              <p className="text-zinc-400">Ribs easily felt with minimal fat cover. Clear waist tuck behind ribs when viewed from above. Maintain current kcal.</p>
            </div>
            <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
              <span className="font-bold text-red-400 block mb-1">BCS 6–9: Overweight / Obese</span>
              <p className="text-zinc-400">Ribs difficult to palpate under fat layer. Loss of waist tuck; fat deposits over spine and base of tail. Reduce daily kcal by 10–15%.</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHEN TO SEE A VET */}
      <WhenToSeeVet
        context="nutrition, sudden weight changes, and digestive issues"
        customSymptoms={[
          'Sudden involuntary weight loss of > 5% in less than a month',
          'Complete refusal of food for more than 24 hours (anorexia)',
          'Distended, hard, or swollen abdomen accompanied by dry retching (Gastric Dilatation-Volvulus / Bloat emergency)',
          'Excessive thirst and frequent urination coupled with weight loss (diabetic or renal marker)',
          'Persistent vomiting or watery diarrhea lasting more than 48 hours',
          'Yellowing of eyes, gums, or skin (icterus/jaundice indicating hepatic or hematologic distress)'
        ]}
      />

      {/* FREQUENTLY ASKED QUESTIONS */}
      <FaqSection faqs={faqs} title="Calorie & Nutrition Frequently Asked Questions" />

      {/* SOURCES */}
      <SourcesList sources={VET_SOURCES} />

      {/* AUTHOR & LAST UPDATED */}
      <AuthorByline topic="Canine Bioenergetics & Clinical RER/MER Formulations" />
    </div>
  );
};
