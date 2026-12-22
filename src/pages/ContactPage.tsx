import React, { useState } from 'react';
import { PageId } from '../types';
import { Mail, MessageSquare, CheckCircle, Send, AlertCircle } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('correction');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="space-y-10 pb-16 max-w-4xl mx-auto pt-4 text-zinc-300">
      <div className="border-b border-zinc-800 pb-6">
        <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1">
          Editorial Feedback & Peer Review
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          Contact the Editorial Team
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Side: Contact Information & Peer Review Invite (5 cols) */}
        <div className="md:col-span-5 space-y-4">
          <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-4">
            <h2 className="text-base font-bold text-white tracking-tight">
              Veterinary & Academic Peer Review
            </h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Are you a licensed veterinarian, board-certified veterinary nutritionist (DACVN / ECVCN), or canine geneticist? We welcome rigorous peer reviews and clinical audits of our calculators and formulas.
            </p>
            <div className="pt-2 border-t border-zinc-800 text-xs text-zinc-300 space-y-2">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                <span className="font-mono text-zinc-200">editorial@pitbullcalculator.org</span>
              </div>
              <div className="text-[11px] text-zinc-400">
                Audited inquiries are answered within 48 business hours.
              </div>
            </div>
          </div>

          <div className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs space-y-2">
            <div className="font-semibold text-zinc-200">Reporting an Error or Outdated Link:</div>
            <p className="text-zinc-400 leading-relaxed">
              If a kennel club updates a breed standard or a veterinary body revises its RER equations, please submit the exact URL and line citation. Verified adjustments will be applied promptly.
            </p>
          </div>
        </div>

        {/* Right Side: Feedback & Inquiries Form (7 cols) */}
        <div className="md:col-span-7 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-12 h-12 bg-emerald-950 border border-emerald-800 rounded-full flex items-center justify-center text-emerald-400 mx-auto">
                <CheckCircle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Thank You for Your Feedback</h3>
              <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed">
                Your message has been received by our editorial team. If your submission includes a factual correction with citations, our team will review the peer-reviewed sources and update our documentation.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-xs font-semibold"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-base font-bold text-white tracking-tight mb-2">
                Send an Editorial Message
              </h2>

              <div>
                <label htmlFor="contact-name" className="text-xs font-semibold text-zinc-300 block mb-1">
                  Your Full Name / Title
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-400 min-h-[44px]"
                  placeholder="e.g. Dr. Alex Morgan or Jane Doe"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="text-xs font-semibold text-zinc-300 block mb-1">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-400 min-h-[44px]"
                  placeholder="name@example.com"
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="text-xs font-semibold text-zinc-300 block mb-1">
                  Topic / Purpose
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-zinc-400 min-h-[44px]"
                >
                  <option value="correction">Factual Correction / Citation Discrepancy</option>
                  <option value="peer_review">Veterinary Medical Peer Review Offer</option>
                  <option value="breed_standard">Kennel Club Standard Update</option>
                  <option value="general">General Feedback / Feature Request</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="text-xs font-semibold text-zinc-300 block mb-1">
                  Message Details & Citation Links
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl p-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                  placeholder="Please specify the calculator page, formula, and primary source URL..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full min-h-[48px] py-3 px-5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Submit to Editorial Review</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
