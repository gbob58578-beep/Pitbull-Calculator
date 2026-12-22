import React from 'react';
import { AlertTriangle, Clock, Activity, ShieldCheck } from 'lucide-react';

interface WhenToSeeVetProps {
  customSymptoms?: string[];
  context?: string;
}

export const WhenToSeeVet: React.FC<WhenToSeeVetProps> = ({
  customSymptoms,
  context = 'general health and nutrition',
}) => {
  const defaultSymptoms = [
    'Unexplained rapid weight loss exceeding 5% of body weight in 2–4 weeks',
    'Refusal of food (anorexia) or water lasting longer than 24 hours',
    'Persistent vomiting, blood in stool, or inability to keep water down',
    'Ravenous hunger accompanied by excessive urination and extreme thirst (red flag for diabetes, Cushing’s disease, or kidney disorders)',
    'Sudden lethargy, collapse, pale gums, or distended abdomen (bloat / GDV emergency)',
    'Straining to urinate, vocalizing in pain, or visible swelling around the abdomen or joints'
  ];

  const symptoms = customSymptoms || defaultSymptoms;

  return (
    <section className="my-8 p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-amber-950/40 border border-amber-800/60 rounded-lg text-amber-300">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">
            When to See a Veterinarian: Clinical Red Flags
          </h2>
          <p className="text-xs text-zinc-400">
            Immediate evaluation criteria regarding {context}
          </p>
        </div>
      </div>

      <p className="text-sm text-zinc-300 mb-4 leading-relaxed">
        Online calculators provide general mathematical starting points for healthy dogs. If your Pitbull-type dog exhibits any of the following clinical signs, bypass online formulas and seek professional veterinary evaluation immediately:
      </p>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-zinc-300 mb-5">
        {symptoms.map((symptom, idx) => (
          <li key={idx} className="flex items-start gap-2.5 p-3 bg-zinc-950/60 border border-zinc-800/80 rounded-lg">
            <span className="text-amber-400 font-bold text-xs mt-0.5 shrink-0">●</span>
            <span className="leading-snug">{symptom}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-zinc-800 text-xs text-zinc-400">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-zinc-400" />
          <span>If signs are acute, contact an AAHA-accredited animal hospital or 24/7 emergency clinic immediately.</span>
        </div>
        <div className="flex items-center gap-1.5 font-medium text-zinc-300">
          <Activity className="w-4 h-4 text-zinc-400" />
          <span>Triage Priority: Urgent</span>
        </div>
      </div>
    </section>
  );
};
