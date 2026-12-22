import React, { useState, useEffect } from 'react';
import { PageId, UnitSystem } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CalorieCalculatorPage } from './pages/CalorieCalculatorPage';
import { PuppyWeightPage } from './pages/PuppyWeightPage';
import { DogAgePage } from './pages/DogAgePage';
import { PregnancyPage } from './pages/PregnancyPage';
import { AboutPage } from './pages/AboutPage';
import { EditorialPolicyPage } from './pages/EditorialPolicyPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ContactPage } from './pages/ContactPage';
import { SitemapPage } from './pages/SitemapPage';

const PAGE_METADATA: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'Pitbull Calculator – Evidence-Based Dog Nutrition & Care Tools',
    description: 'Fast, mobile-first veterinary calculators for Pitbull-type dogs: puppy weight estimator, food calories (RER/MER), biological age, and pregnancy due dates.',
  },
  'calorie-and-food': {
    title: 'Pitbull Calorie & Food Calculator – RER / MER Energy Equations',
    description: 'Calculate daily canine energy requirements using veterinary RER = 70 × (kg)^0.75 and translate kcal directly to grams or cups of dog food.',
  },
  'puppy-weight-estimator': {
    title: 'Pitbull Puppy Weight Estimator – Adult Growth Range Model',
    description: 'Scientifically calibrated growth curve model estimating adult weight ranges for APBT, AmStaff, Staffy, and American Bully puppies.',
  },
  'dog-age': {
    title: 'Pitbull Dog Age Calculator – Biological Aging & Life Stages',
    description: 'Convert canine chronological years to human equivalent biological age using the AAHA physiological formula (Year 1 = 15, Year 2 = +9, Later = +5).',
  },
  'pregnancy-due-date': {
    title: 'Pitbull Pregnancy Due Date Calculator – 63-Day Gestation Tracker',
    description: 'Track canine pregnancy milestones, ultrasound windows, radiograph dates, and expected whelping due dates from ovulation or mating.',
  },
  about: {
    title: 'About Our Mission – Pitbull Calculator',
    description: 'Learn about our independent, non-commercial pet health tools, breed disambiguation framework, and E-E-A-T scientific guarantees.',
  },
  'editorial-policy': {
    title: 'Editorial Policy & [CHECK] Verification – Pitbull Calculator',
    description: 'Our peer-reviewed veterinary literature citation requirements, [CHECK] transparency marker standard, and public correction process.',
  },
  disclaimer: {
    title: 'Veterinary Medical Disclaimer – Pitbull Calculator',
    description: 'Formal legal and clinical boundaries clarifying that calculator outputs are informational estimates and do not replace licensed veterinary medicine.',
  },
  'privacy-policy': {
    title: 'Privacy Policy – Zero Tracking Architecture | Pitbull Calculator',
    description: 'We collect zero cookies, require no accounts, and execute 100% of calculations in your local browser memory.',
  },
  contact: {
    title: 'Contact Editorial Team & Peer Review – Pitbull Calculator',
    description: 'Submit veterinary peer review feedback, report factual updates or citation changes, and contact our pet health editorial team.',
  },
  sitemap: {
    title: 'XML Sitemap & URL Architecture – Pitbull Calculator',
    description: 'Complete directory of all pages, calculators, XML sitemap export, and search engine crawler directives.',
  },
};

export default function App() {
  // Read initial page from hash if present
  const getInitialPage = (): PageId => {
    const hash = window.location.hash.replace('#', '') as PageId;
    if (hash && PAGE_METADATA[hash]) {
      return hash;
    }
    return 'home';
  };

  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  // Default to Metric as selected in Phase 1 clarification
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('metric');

  // Sync hash routing and browser history
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (hash && PAGE_METADATA[hash]) {
        setCurrentPage(hash);
      } else if (!window.location.hash) {
        setCurrentPage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update SEO Title & Meta Description on page navigation
  useEffect(() => {
    const meta = PAGE_METADATA[currentPage] || PAGE_METADATA.home;
    document.title = meta.title;

    // Update meta description
    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement('meta');
      descTag.setAttribute('name', 'description');
      document.head.appendChild(descTag);
    }
    descTag.setAttribute('content', meta.description);

    // Update OpenGraph Title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    // Update OpenGraph Description
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    // Update Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute(
      'href',
      window.location.origin + (currentPage === 'home' ? '/' : `#${currentPage}`)
    );
  }, [currentPage]);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
  };

  // Structured Data Schema for WebApplication
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Pitbull Calculator',
    url: 'https://pitbullcalculator.org',
    applicationCategory: 'HealthApplication',
    operatingSystem: 'All',
    description:
      'Fast, mobile-first veterinary calculators for Pitbull-type dogs: puppy weight estimator, food calories (RER/MER), biological age, and pregnancy due dates.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Organization',
      name: 'Pitbull Calculator Editorial Team',
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 selection:bg-zinc-800 selection:text-white">
      {/* Schema.org WebApplication Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />

      {/* Shared Header with 3-Zone Contract and Unit Switcher */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        unitSystem={unitSystem}
        onToggleUnit={setUnitSystem}
      />

      {/* Main Content Viewport Canvas */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-4">
        {currentPage === 'home' && (
          <HomePage onNavigate={handleNavigate} unitSystem={unitSystem} />
        )}
        {currentPage === 'calorie-and-food' && (
          <CalorieCalculatorPage
            unitSystem={unitSystem}
            onToggleUnit={setUnitSystem}
          />
        )}
        {currentPage === 'puppy-weight-estimator' && (
          <PuppyWeightPage
            unitSystem={unitSystem}
            onToggleUnit={setUnitSystem}
          />
        )}
        {currentPage === 'dog-age' && (
          <DogAgePage
            unitSystem={unitSystem}
            onToggleUnit={setUnitSystem}
          />
        )}
        {currentPage === 'pregnancy-due-date' && (
          <PregnancyPage
            unitSystem={unitSystem}
            onToggleUnit={setUnitSystem}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'editorial-policy' && (
          <EditorialPolicyPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'disclaimer' && (
          <DisclaimerPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'privacy-policy' && (
          <PrivacyPolicyPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'contact' && (
          <ContactPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'sitemap' && (
          <SitemapPage onNavigate={handleNavigate} />
        )}
      </main>

      {/* Shared Compliant Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
