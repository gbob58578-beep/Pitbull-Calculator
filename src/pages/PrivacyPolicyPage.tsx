import React from 'react';
import { PageId } from '../types';
import { Lock, ShieldCheck, Database, EyeOff } from 'lucide-react';

interface PrivacyPolicyPageProps {
  onNavigate: (page: PageId) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-10 pb-16 max-w-4xl mx-auto pt-4 text-zinc-300">
      <div className="border-b border-zinc-800 pb-6">
        <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1">
          Zero-Data Architecture
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Privacy Policy
        </h1>
      </div>

      <div className="space-y-6 text-sm leading-relaxed">
        <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl space-y-3">
          <div className="flex items-center gap-2 text-white font-bold text-base">
            <Lock className="w-5 h-5 text-emerald-400" />
            <span>Our Core Commitment: We Do Not Track You</span>
          </div>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Unlike many commercial pet sites that install ad trackers, sell pet profiles to insurance advertisers, or log personal information, Pitbull Calculator operates on a strict zero-data, client-side model.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
            <div className="font-bold text-white text-sm flex items-center gap-2">
              <EyeOff className="w-4 h-4 text-zinc-400" />
              <span>Zero Tracking Cookies</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              We do not use advertising cookies, remarketing pixels, or third-party behavioral profiling scripts.
            </p>
          </div>

          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
            <div className="font-bold text-white text-sm flex items-center gap-2">
              <Database className="w-4 h-4 text-zinc-400" />
              <span>100% Client-Side Math</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Your dog’s weight, age, calorie targets, and whelping dates are computed entirely within your device’s browser memory. No pet data is sent to our servers.
            </p>
          </div>

          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl space-y-2">
            <div className="font-bold text-white text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-zinc-400" />
              <span>No Accounts Required</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              All tools are completely free and un-gated. We never ask for your email address, phone number, or payment details.
            </p>
          </div>
        </div>

        <div className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-3">
          <h2 className="text-base font-bold text-white tracking-tight">
            Third-Party External Links
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Our calculator pages contain outbound links to external educational bodies (such as WSAVA, AAHA, UKC, and AKC). When you click an external link, you leave our site and become subject to that third-party organization’s respective privacy policy.
          </p>
        </div>
      </div>
    </div>
  );
};
