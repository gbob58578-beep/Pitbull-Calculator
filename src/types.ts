export type UnitSystem = 'metric' | 'imperial';

export type PageId =
  | 'home'
  | 'calorie-and-food'
  | 'puppy-weight-estimator'
  | 'dog-age'
  | 'pregnancy-due-date'
  | 'about'
  | 'editorial-policy'
  | 'disclaimer'
  | 'privacy-policy'
  | 'contact'
  | 'sitemap';

export type BreedTypeId =
  | 'apbt'
  | 'amstaff'
  | 'staffy'
  | 'bully_pocket'
  | 'bully_standard'
  | 'bully_xl';

export interface BreedInfo {
  id: BreedTypeId;
  commonName: string;
  formalName: string;
  recognizedBy: string[];
  recognizedYear: string;
  maleWeightRangeKg: [number, number];
  femaleWeightRangeKg: [number, number];
  maleWeightRangeLb: [number, number];
  femaleWeightRangeLb: [number, number];
  heightRangeCm: [number, number];
  heightRangeInches: [number, number];
  typicalLifespanYears: [number, number];
  buildSummary: string;
  distinguishingFeatures: string[];
  officialStandardsUrl: string;
  isUmbrellaOnly?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CitationSource {
  title: string;
  organization: string;
  url: string;
  description: string;
  isPeerReviewed: boolean;
}
