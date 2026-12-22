import React, { useState, useMemo } from 'react';
import { UnitSystem, FaqItem } from '../types';
import { VET_SOURCES } from '../data/breedData';
import { SourcesList } from '../components/SourcesList';
import { AuthorByline } from '../components/AuthorByline';
import { WhenToSeeVet } from '../components/WhenToSeeVet';
import { FaqSection } from '../components/FaqSection';
import {
  Heart,
  Calendar,
  Clock,
  AlertCircle,
  HelpCircle,
  CheckCircle2,
  Stethoscope,
  Info,
  ShieldAlert,
  ChevronRight
} from 'lucide-react';

interface PregnancyPageProps {
  unitSystem: UnitSystem;
  onToggleUnit: (system: UnitSystem) => void;
}

export const PregnancyPage: React.FC<PregnancyPageProps> = ({
  unitSystem,
  onToggleUnit,
}) => {
  // Input: Date format YYYY-MM-DD
  const todayStr = useMemo(() => {
    const d = new Date();
    return d.toISOString().split('T')[0];
  }, []);

  const [dateInput, setDateInput] = useState<string>(todayStr);
  const [calculationBasis, setCalculationBasis] = useState<'ovulation' | 'mating'>('ovulation');

  // Parse and calculate dates
  const calculations = useMemo(() => {
    if (!dateInput) return null;

    const baseDate = new Date(dateInput + 'T12:00:00Z');
    if (isNaN(baseDate.getTime())) return null;

    const addDays = (d: Date, days: number): Date => {
      const copy = new Date(d);
      copy.setDate(copy.getDate() + days);
      return copy;
    };

    const formatDate = (d: Date): string => {
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    };

    if (calculationBasis === 'ovulation') {
      const dueDate = addDays(baseDate, 63);
      const earlyWindow = addDays(baseDate, 62);
      const lateWindow = addDays(baseDate, 64);

      // Milestones
      const ultrasoundWindow = `${formatDate(addDays(baseDate, 25))} – ${formatDate(addDays(baseDate, 30))}`;
      const fetalHeartbeats = formatDate(addDays(baseDate, 22));
      const calcification = formatDate(addDays(baseDate, 45));
      const xrayWindow = `${formatDate(addDays(baseDate, 52))} – ${formatDate(addDays(baseDate, 56))}`;
      const tempMonitorStart = formatDate(addDays(baseDate, 56));

      return {
        basis: 'ovulation',
        formattedBase: formatDate(baseDate),
        dueDate: formatDate(dueDate),
        windowText: `${formatDate(earlyWindow)} to ${formatDate(lateWindow)}`,
        accuracyNote: 'High accuracy (±1 day). Canine gestation from confirmed ovulation is consistently 63 days.',
        milestones: [
          { day: 'Day 22', title: 'Cardiac Activity', date: fetalHeartbeats, desc: 'Fetal heartbeats detectable on diagnostic veterinary ultrasound.' },
          { day: 'Day 25–30', title: 'Ultrasound Viability Window', date: ultrasoundWindow, desc: 'Optimal window to confirm pregnancy, check heart rates, and assess gestational sacs.' },
          { day: 'Day 45', title: 'Skeletal Calcification Begins', date: calcification, desc: 'Fetal skulls and spines begin mineralizing; puppy skeletons become radio-opaque.' },
          { day: 'Day 52–56', title: 'Diagnostic X-Ray (Puppy Count)', date: xrayWindow, desc: 'Abdominal radiograph can accurately count fetal skulls to prepare for whelping count.' },
          { day: 'Day 56', title: 'Temperature Monitoring', date: tempMonitorStart, desc: 'Begin checking rectal temperature twice daily. A drop below 37.2°C (99.0°F) signals labor within 12–24h.' },
          { day: 'Day 63', title: 'Target Whelping Due Date', date: formatDate(dueDate), desc: 'Expected delivery date. Clinical alert if labor does not begin by Day 65.' },
        ],
      };
    } else {
      // Mating basis (58–68 day range, average 63)
      const avgDueDate = addDays(baseDate, 63);
      const earlyWindow = addDays(baseDate, 58);
      const lateWindow = addDays(baseDate, 68);

      const ultrasoundWindow = `${formatDate(addDays(baseDate, 28))} – ${formatDate(addDays(baseDate, 35))}`;
      const xrayWindow = `${formatDate(addDays(baseDate, 50))} – ${formatDate(addDays(baseDate, 58))}`;
      const tempMonitorStart = formatDate(addDays(baseDate, 55));

      return {
        basis: 'mating',
        formattedBase: formatDate(baseDate),
        dueDate: formatDate(avgDueDate),
        windowText: `${formatDate(earlyWindow)} to ${formatDate(lateWindow)}`,
        accuracyNote: 'Wide range (58–68 days). Canine sperm can survive in the reproductive tract for up to 5–7 days before fertilization.',
        milestones: [
          { day: 'Day 28–35', title: 'Ultrasound Confirmation', date: ultrasoundWindow, desc: 'Slightly delayed window to account for delayed fertilization after mating.' },
          { day: 'Day 50–58', title: 'Radiograph Puppy Count', date: xrayWindow, desc: 'Veterinary radiograph to verify puppy numbers and head diameters relative to the birth canal.' },
          { day: 'Day 55', title: 'Whelping Box & Temp Checks', date: tempMonitorStart, desc: 'Set up quiet nesting area; check rectal temperature morning and evening.' },
          { day: 'Day 58', title: 'Earliest Normal Whelping', date: formatDate(earlyWindow), desc: 'Viable puppies may arrive if fertilization occurred immediately upon mating.' },
          { day: 'Day 63', title: 'Statistical Average Due Date', date: formatDate(avgDueDate), desc: 'Most common delivery timeline.' },
          { day: 'Day 68', title: 'Latest Normal Whelping', date: formatDate(lateWindow), desc: 'Latest safe delivery date if sperm survived 5–7 days prior to ovulation.' },
        ],
      };
    }
  }, [dateInput, calculationBasis]);

  const faqs: FaqItem[] = [
    {
      question: 'Why is gestation from mating less exact than from ovulation?',
      answer:
        'In dogs, the physiological gestation length from ovulation is strictly 63 days (±1 day). However, bitches accept mating throughout their fertile estrus window, and healthy canine semen can survive inside the bitch’s uterus for 5 to 7 days waiting for ova to mature. If mating occurs 5 days prior to ovulation, the bitch will appear to whelp on "Day 68" post-mating, whereas fertilization actually only lasted 63 days.'
    },
    {
      question: 'How do veterinarians pinpoint exact ovulation in dogs?',
      answer:
        'Veterinarians measure serial quantitative serum progesterone blood levels (often starting 5–7 days into proestrus). Progesterone remains under 1.0 ng/mL during early heat, surges to 2.0 ng/mL during the Luteinizing Hormone (LH) peak, and reaches 4.0 to 10.0 ng/mL (typically ~5.0 ng/mL) at ovulation. Confirming ovulation gives an exact 63-day whelping date.'
    },
    {
      question: 'What is the body temperature drop before whelping?',
      answer:
        'During canine pregnancy, high levels of the hormone progesterone maintain an elevated body temperature (~38.0°C to 38.6°C / 100.5°F to 101.5°F). Approximately 12 to 24 hours before active labor begins, progesterone abruptly plummets. This hormonal withdrawal causes the bitch’s rectal temperature to drop below 37.2°C (99.0°F).'
    },
    {
      question: 'Do American Bullies have a higher risk of cesarean sections (C-sections)?',
      answer:
        'Yes. Particularly in pocket and extreme micro varieties of American Bullies, large blocky puppy heads combined with narrower maternal pelvic structures can result in cephalopelvic disproportion. Reputable breeders work closely with veterinary surgeons to schedule elective C-sections or keep a surgeon on standby.'
    },
    {
      question: 'What is the danger of green discharge during canine whelping?',
      answer:
        'If dark green vaginal discharge (uteroverdin) appears before the delivery of the first puppy, it indicates that a placenta has separated from the uterine wall. Without immediate puppy delivery within 30–45 minutes, the puppy suffers fatal asphyxiation. Emergency veterinary surgical intervention (C-section) is required immediately.'
    }
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Page Title & H1 */}
      <section className="pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1 flex items-center gap-1.5">
              <span>Canine Obstetrics & Gestation</span>
              <span>·</span>
              <span>63-Day Clinical Timeline</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Pitbull Pregnancy Due Date Calculator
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
              <Heart className="w-5 h-5 text-zinc-200" />
              <span>Step 1: Enter Breeding Timeline</span>
            </h2>
            <span className="text-xs font-mono text-zinc-400">Obstetric Protocol</span>
          </div>

          {/* Basis Selector: Ovulation vs Mating */}
          <div>
            <label className="text-sm font-semibold text-zinc-200 block mb-2">
              Calculation Starting Point
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCalculationBasis('ovulation')}
                className={`p-3.5 rounded-xl border text-left transition-all min-h-[48px] flex items-start justify-between ${
                  calculationBasis === 'ovulation'
                    ? 'bg-zinc-950 border-white text-white'
                    : 'bg-zinc-950/60 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <div>
                  <div className="font-semibold text-sm">Confirmed Ovulation Date</div>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Verified by serum progesterone testing (~5.0 ng/mL). Highly exact (63 days ±1).
                  </p>
                </div>
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ml-2 mt-0.5 ${
                    calculationBasis === 'ovulation' ? 'border-white bg-white' : 'border-zinc-600'
                  }`}
                >
                  {calculationBasis === 'ovulation' && (
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
                  )}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setCalculationBasis('mating')}
                className={`p-3.5 rounded-xl border text-left transition-all min-h-[48px] flex items-start justify-between ${
                  calculationBasis === 'mating'
                    ? 'bg-zinc-950 border-white text-white'
                    : 'bg-zinc-950/60 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                <div>
                  <div className="font-semibold text-sm">First Mating / Breeding Date</div>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Less exact (58–68 day range) due to prolonged canine sperm survival.
                  </p>
                </div>
                <div
                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ml-2 mt-0.5 ${
                    calculationBasis === 'mating' ? 'border-white bg-white' : 'border-zinc-600'
                  }`}
                >
                  {calculationBasis === 'mating' && (
                    <div className="w-1.5 h-1.5 rounded-full bg-zinc-950" />
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* Date Picker Input */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label htmlFor="breeding-date" className="text-sm font-semibold text-zinc-200">
                {calculationBasis === 'ovulation' ? 'Date of Ovulation' : 'Date of First Mating'}
              </label>
              <span className="text-xs text-zinc-400 font-mono">Select Calendar Date</span>
            </div>

            <div className="relative">
              <input
                id="breeding-date"
                type="date"
                value={dateInput}
                onChange={(e) => setDateInput(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3.5 text-base font-mono text-white focus:outline-none focus:ring-2 focus:ring-zinc-400 min-h-[48px]"
              />
            </div>
            <p className="mt-1 text-xs text-zinc-400">
              Selected: <strong className="text-zinc-200">{calculations?.formattedBase}</strong>
            </p>
          </div>
        </div>

        {/* Right Column: Calculated Results (5 cols) */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-20">
          <div className="bg-zinc-900 border-2 border-zinc-700 rounded-2xl p-6 sm:p-7 text-white shadow-xl">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-5">
              <h2 className="text-sm font-mono uppercase tracking-wider text-zinc-400">
                Projected Whelping Due Date
              </h2>
              <span className="text-xs bg-emerald-950/60 text-emerald-400 border border-emerald-800/60 px-2 py-0.5 rounded font-mono">
                {calculationBasis === 'ovulation' ? '±1 Day Precision' : '58–68 Day Window'}
              </span>
            </div>

            {calculations && (
              <div className="space-y-6">
                <div>
                  <span className="text-xs text-zinc-400 block mb-1">
                    Expected Due Date:
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black font-mono tracking-tight text-white">
                      {calculations.dueDate}
                    </span>
                  </div>
                  <div className="text-xs text-zinc-300 mt-2 font-mono">
                    Estimated Delivery Window: {calculations.windowText}
                  </div>
                </div>

                {/* Accuracy Context */}
                <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl text-xs space-y-2">
                  <div className="font-semibold text-zinc-200 flex items-center gap-1.5">
                    <Info className="w-4 h-4 text-zinc-400" />
                    <span>Clinical Accuracy Note:</span>
                  </div>
                  <p className="text-zinc-400 leading-relaxed">
                    {calculations.accuracyNote}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-400">
            <strong className="text-zinc-200 block mb-1">Emergency Prep:</strong>
            Locate your nearest 24-hour emergency veterinary hospital and have their emergency phone number saved on your phone before Day 55.
          </div>
        </div>
      </section>

      {/* PREGNANCY MILESTONES TIMELINE */}
      {calculations && (
        <section className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-800 pb-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 block mb-1">
                Clinical Gestation Schedule
              </span>
              <h2 className="text-xl font-bold text-white tracking-tight">
                Veterinary Milestone Calendar
              </h2>
            </div>
            <span className="text-xs font-mono text-zinc-400">
              63 Days Gestation
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {calculations.milestones.map((m, idx) => (
              <div
                key={idx}
                className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl flex flex-col justify-between space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40">
                    {m.day}
                  </span>
                  <span className="text-xs font-mono text-zinc-400">{m.date}</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white mb-1">{m.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FORMULA & WORKED EXAMPLE */}
      <section className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight mb-2">
            The Gestation Formula & Biological Science
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            In domestic canines (Canis lupus familiaris), the duration of embryonic and fetal development is strictly fixed at <strong>63 days from ovulation</strong>, governed by progesterone synthesis and corpus luteum regression.
          </p>
        </div>

        <div className="space-y-3 text-xs sm:text-sm font-mono text-zinc-300">
          <h3 className="text-sm font-bold text-white font-sans">
            Worked Example: First Mating on May 1
          </h3>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 1: First Natural Mating Date</span>
            <span className="font-bold text-white">May 1</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 2: Add Standard 63-Day Canine Gestation Period</span>
            <span className="font-bold text-white">May 1 + 63 Days = July 3</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 3: Calculate Safe Biological Window (58 to 68 Days)</span>
            <span className="font-bold text-emerald-400">June 28 to July 8</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 4: Diagnostic Ultrasound Window (Day 28–35)</span>
            <span className="font-bold text-white">May 29 – June 5</span>
          </div>

          <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Step 5: Setup Whelping Box & Temperature Checks</span>
            <span className="font-bold text-white">June 25 (Day 55)</span>
          </div>
        </div>
      </section>

      {/* WHEN TO SEE A VET: WHELPING RED FLAGS */}
      <WhenToSeeVet
        context="canine pregnancy, labor, and whelping emergencies"
        customSymptoms={[
          'Gestation exceeds 65 days from confirmed ovulation (or 70 days from first mating) with no onset of labor',
          'Dark green or black vaginal discharge appearing before the birth of the first puppy (acute placental detachment)',
          'Strong, hard abdominal contractions lasting longer than 45 minutes without producing a puppy',
          'More than 2 hours passing between puppies with intermittent straining or visible maternal distress',
          'A puppy visibly wedged in the birth canal that cannot be gently eased out within 5 minutes',
          'Maternal muscle tremors, stumbling, panting, or rigid stiffness (canine eclampsia / hypocalcemia emergency)'
        ]}
      />

      {/* FAQS */}
      <FaqSection faqs={faqs} title="Pregnancy & Gestation Frequently Asked Questions" />

      {/* SOURCES */}
      <SourcesList sources={VET_SOURCES} />

      {/* AUTHOR */}
      <AuthorByline topic="Canine Reproductive Endocrinology & Theriogenology" />
    </div>
  );
};
