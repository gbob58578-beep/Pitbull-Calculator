import React, { useState } from 'react';
import { PageId } from '../types';
import { MapPin, FileCode, Copy, Check, Download, ExternalLink, ArrowRight } from 'lucide-react';

interface SitemapPageProps {
  onNavigate: (page: PageId) => void;
}

export const SitemapPage: React.FC<SitemapPageProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);

  const SITE_PAGES = [
    {
      id: 'home' as PageId,
      path: '/',
      title: 'Home: Hub & Pitbull Breed Disambiguation Matrix',
      priority: '1.0',
      changefreq: 'weekly',
      desc: 'Central portal, tool directory, and multi-breed comparison table distinguishing APBT, AmStaff, Staffy, and American Bully.',
    },
    {
      id: 'calorie-and-food' as PageId,
      path: '/calculators/calorie-and-food',
      title: 'Calorie & Daily Food Calculator (RER / MER)',
      priority: '0.9',
      changefreq: 'monthly',
      desc: 'Resting and maintenance energy calculations (70 × kg^0.75) with kibble label density and portion converters.',
    },
    {
      id: 'puppy-weight-estimator' as PageId,
      path: '/calculators/puppy-weight-estimator',
      title: 'Puppy Weight & Adult Growth Range Estimator',
      priority: '0.9',
      changefreq: 'monthly',
      desc: 'Sigmoidal growth range model emphasizing orthopedic safety and prevention of rapid growth plate closure.',
    },
    {
      id: 'dog-age' as PageId,
      path: '/calculators/dog-age',
      title: 'Canine Biological Dog Age Calculator',
      priority: '0.8',
      changefreq: 'monthly',
      desc: 'Canine physiological aging matrix (Year 1 = 15, Year 2 = +9, Later = +5) with senior care checklists.',
    },
    {
      id: 'pregnancy-due-date' as PageId,
      path: '/calculators/pregnancy-due-date',
      title: 'Pregnancy Due Date & Gestation Calculator',
      priority: '0.8',
      changefreq: 'monthly',
      desc: '63-day clinical gestation tracker for ovulation vs mating dates with trimester veterinary milestones.',
    },
    {
      id: 'about' as PageId,
      path: '/about',
      title: 'About Our Mission & Editorial Standards',
      priority: '0.5',
      changefreq: 'monthly',
      desc: 'Background, zero-advertising commitment, and E-E-A-T academic sourcing guarantees.',
    },
    {
      id: 'editorial-policy' as PageId,
      path: '/editorial-policy',
      title: 'Editorial Policy & [CHECK] Verification Standard',
      priority: '0.5',
      changefreq: 'monthly',
      desc: 'Primary veterinary citation requirements, fact-checking workflows, and public correction process.',
    },
    {
      id: 'disclaimer' as PageId,
      path: '/disclaimer',
      title: 'Veterinary Medical Disclaimer',
      priority: '0.5',
      changefreq: 'monthly',
      desc: 'Formal notice that tool estimates do not substitute for in-person clinical veterinary medicine.',
    },
    {
      id: 'privacy-policy' as PageId,
      path: '/privacy-policy',
      title: 'Privacy Policy (Zero-Data Model)',
      priority: '0.4',
      changefreq: 'yearly',
      desc: 'Documentation of zero-cookie, zero-account, 100% client-side calculation architecture.',
    },
    {
      id: 'contact' as PageId,
      path: '/contact',
      title: 'Contact Editorial Team & Peer Review',
      priority: '0.5',
      changefreq: 'yearly',
      desc: 'Direct communication portal for veterinary peer review, correction notices, and feedback.',
    },
  ];

  const xmlSitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITE_PAGES.map(
  (page) => `  <url>
    <loc>https://pitbullcalculator.org${page.path}</loc>
    <lastmod>2026-12-22</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
).join('\n')}
</urlset>`;

  const robotsTxtContent = `User-agent: *
Allow: /
Sitemap: https://pitbullcalculator.org/sitemap.xml`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-10 pb-16 max-w-4xl mx-auto pt-4 text-zinc-300">
      <div className="border-b border-zinc-800 pb-6">
        <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1">
          SEO & Architecture Index
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          XML Sitemap & Crawl Index
        </h1>
      </div>

      <div className="space-y-8 text-sm leading-relaxed">
        <p className="text-zinc-300">
          Pitbull Calculator implements a clean, flat URL architecture. All primary veterinary tools and transparency policies are indexed below for search engines and site visitors.
        </p>

        {/* Visual Directory List */}
        <div className="space-y-3">
          <h2 className="text-base font-bold text-white tracking-tight">
            Complete Index of Pages ({SITE_PAGES.length} URLs)
          </h2>
          <div className="space-y-2">
            {SITE_PAGES.map((page) => (
              <div
                key={page.id}
                className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      onClick={() => onNavigate(page.id)}
                      className="font-bold text-white text-sm hover:underline text-left flex items-center gap-1.5"
                    >
                      <span>{page.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                    </button>
                    <span className="font-mono text-zinc-400 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                      {page.path}
                    </span>
                  </div>
                  <p className="text-zinc-400">{page.desc}</p>
                </div>

                <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400 shrink-0">
                  <span>Priority: {page.priority}</span>
                  <span>·</span>
                  <span>{page.changefreq}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Raw XML Sitemap Code View */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCode className="w-5 h-5 text-zinc-300" />
              <h2 className="text-base font-bold text-white tracking-tight">
                Raw XML Sitemap (sitemap.xml)
              </h2>
            </div>
            <button
              onClick={() => copyToClipboard(xmlSitemapContent)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied XML' : 'Copy Sitemap'}</span>
            </button>
          </div>

          <pre className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl overflow-x-auto text-xs font-mono text-zinc-300 max-h-64 scrollbar-thin">
            {xmlSitemapContent}
          </pre>
        </div>

        {/* Robots.txt Preview */}
        <div className="border border-zinc-800 bg-zinc-900 rounded-2xl p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2">
            <FileCode className="w-5 h-5 text-zinc-300" />
            <h2 className="text-base font-bold text-white tracking-tight">
              Crawler Directives (robots.txt)
            </h2>
          </div>
          <pre className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl text-xs font-mono text-zinc-300">
            {robotsTxtContent}
          </pre>
        </div>
      </div>
    </div>
  );
};
