import { BreedInfo, CitationSource } from '../types';

export const BREEDS: BreedInfo[] = [
  {
    id: 'apbt',
    commonName: 'American Pit Bull Terrier (APBT)',
    formalName: 'American Pit Bull Terrier',
    recognizedBy: ['UKC (United Kennel Club)', 'ADBA (American Dog Breeders Association)'],
    recognizedYear: 'UKC: 1898 · ADBA: 1909',
    maleWeightRangeKg: [16, 27],
    femaleWeightRangeKg: [14, 23],
    maleWeightRangeLb: [35, 60],
    femaleWeightRangeLb: [30, 50],
    heightRangeCm: [46, 53],
    heightRangeInches: [18, 21],
    typicalLifespanYears: [12, 14],
    buildSummary: 'Athletic, lean, highly agile working terrier with defined musculature without exaggerated bone heaviness. NOT recognized by the AKC.',
    distinguishingFeatures: [
      'Proportionate, agile build focused on functional athleticism',
      'Brick-shaped head with moderately defined cheek muscles',
      'Tuck-up at the loin with strong, whip-like tail',
      'Typically lighter and longer in leg than the American Staffordshire Terrier'
    ],
    officialStandardsUrl: 'https://www.ukcdogs.com/american-pit-bull-terrier'
  },
  {
    id: 'amstaff',
    commonName: 'American Staffordshire Terrier (AmStaff)',
    formalName: 'American Staffordshire Terrier',
    recognizedBy: ['AKC (American Kennel Club)', 'FCI (Fédération Cynologique Internationale)'],
    recognizedYear: 'AKC: 1936',
    maleWeightRangeKg: [25, 32],
    femaleWeightRangeKg: [20, 27],
    maleWeightRangeLb: [55, 70],
    femaleWeightRangeLb: [45, 60],
    heightRangeCm: [46, 48],
    heightRangeInches: [18, 19],
    typicalLifespanYears: [12, 16],
    buildSummary: 'Heavier-boned, show-standard dog developed from earlier APBT lines, bred under AKC conformation standards for structure, temperament, and substantial substance.',
    distinguishingFeatures: [
      'Heavier bone density and broader head than the working APBT',
      'Prominent cheek muscles with distinct stop',
      'Deep, broad chest without being disproportionately low-slung',
      'Strict AKC conformation standard with nose color requirements'
    ],
    officialStandardsUrl: 'https://www.akc.org/dog-breeds/american-staffordshire-terrier/'
  },
  {
    id: 'staffy',
    commonName: 'Staffordshire Bull Terrier (Staffy)',
    formalName: 'Staffordshire Bull Terrier',
    recognizedBy: ['The Kennel Club (UK)', 'AKC (American Kennel Club)', 'FCI'],
    recognizedYear: 'UK KC: 1935 · AKC: 1974',
    maleWeightRangeKg: [13, 17],
    femaleWeightRangeKg: [11, 15],
    maleWeightRangeLb: [28, 38],
    femaleWeightRangeLb: [24, 34],
    heightRangeCm: [36, 41],
    heightRangeInches: [14, 16],
    typicalLifespanYears: [12, 14],
    buildSummary: 'The smallest and most compact of the recognised bull-and-terrier breeds. Originating in the Black Country of England, noted for high muscular density in a short frame.',
    distinguishingFeatures: [
      'Distinctly short, broad skull with pronounced cheek muscles',
      'Noticeably shorter in height than APBT and AmStaff',
      'Great strength for its compact size',
      'Close-coupled body with short back and straight front legs'
    ],
    officialStandardsUrl: 'https://www.thekennelclub.org.uk/search/breeds-a-to-z/breeds/terrier/staffordshire-bull-terrier/'
  },
  {
    id: 'bully_pocket',
    commonName: 'American Bully (Pocket Variety)',
    formalName: 'American Bully — Pocket',
    recognizedBy: ['ABKC (American Bully Kennel Club)', 'UKC (United Kennel Club)'],
    recognizedYear: 'ABKC: 2004 · UKC: 2013',
    maleWeightRangeKg: [14, 25],
    femaleWeightRangeKg: [11, 22],
    maleWeightRangeLb: [30, 55],
    femaleWeightRangeLb: [25, 48],
    heightRangeCm: [36, 43],
    heightRangeInches: [14, 17],
    typicalLifespanYears: [10, 13],
    buildSummary: 'A compact version of the American Bully. Developed from crosses of APBT and AmStaff with English/French Bulldogs. Height under 17 inches for males, 16 inches for females.',
    distinguishingFeatures: [
      'Low center of gravity with heavy muscle mass',
      'Blocky head with strong underjaw',
      'Compact torso with wide chest spring',
      '[CHECK: Weight is not fixed in standard; determined by proportion to height]'
    ],
    officialStandardsUrl: 'https://www.ukcdogs.com/american-bully'
  },
  {
    id: 'bully_standard',
    commonName: 'American Bully (Standard / Classic)',
    formalName: 'American Bully — Standard & Classic',
    recognizedBy: ['ABKC', 'UKC'],
    recognizedYear: 'ABKC: 2004 · UKC: 2013',
    maleWeightRangeKg: [30, 45],
    femaleWeightRangeKg: [25, 38],
    maleWeightRangeLb: [65, 100],
    femaleWeightRangeLb: [55, 85],
    heightRangeCm: [43, 51],
    heightRangeInches: [17, 20],
    typicalLifespanYears: [10, 12],
    buildSummary: 'Medium-to-large companion breed with substantial bone, muscle definition, and blocky head structure. Calm temperament standard emphasizing physical bulk.',
    distinguishingFeatures: [
      'Wide-set front legs with deep brisket',
      'Very broad, square head structure',
      'Dense, muscular hindquarters',
      '[CHECK: Must exhibit healthy gait without compromised respiration]'
    ],
    officialStandardsUrl: 'https://www.ukcdogs.com/american-bully'
  },
  {
    id: 'bully_xl',
    commonName: 'American Bully (XL Variety)',
    formalName: 'American Bully — XL',
    recognizedBy: ['ABKC', 'UKC'],
    recognizedYear: 'ABKC: 2004 · UKC: 2013',
    maleWeightRangeKg: [40, 65],
    femaleWeightRangeKg: [35, 55],
    maleWeightRangeLb: [88, 143],
    femaleWeightRangeLb: [77, 121],
    heightRangeCm: [51, 58],
    heightRangeInches: [20, 23],
    typicalLifespanYears: [8, 11],
    buildSummary: 'The largest variety of the American Bully breed. Characterised by immense frame size, heavy bone, and significant muscular body mass.',
    distinguishingFeatures: [
      'Males over 20 inches (51 cm) at the withers',
      'Significant mass requiring careful joint and weight management',
      'Subject to breed-specific legislation in several international jurisdictions [CHECK]',
      'Higher metabolic load due to massive lean tissue mass'
    ],
    officialStandardsUrl: 'https://www.ukcdogs.com/american-bully'
  }
];

export const VET_SOURCES: CitationSource[] = [
  {
    title: 'Global Nutritional Assessment Guidelines',
    organization: 'World Small Animal Veterinary Association (WSAVA)',
    url: 'https://wsava.org/global-guidelines/global-nutrition-guidelines/',
    description: 'Peer-reviewed international standard for canine energy requirements (RER formula 70 × [BW_kg]^0.75) and nutritional assessment.',
    isPeerReviewed: true
  },
  {
    title: 'Canine Life Stage Guidelines',
    organization: 'American Animal Hospital Association (AAHA)',
    url: 'https://www.aaha.org/aaha-guidelines/life-stage-canine-2019/nutrition/',
    description: 'Evidence-based clinical guidelines on life-stage caloric multipliers, body condition scoring (BCS), and senior canine health screening.',
    isPeerReviewed: true
  },
  {
    title: 'Nutrient Requirements of Dogs and Cats',
    organization: 'National Research Council (NRC) of the National Academies',
    url: 'https://nap.nationalacademies.org/catalog/10668/nutrient-requirements-of-dogs-and-cats',
    description: 'Foundational scientific textbook defining metabolic body size scaling (kg^0.75) and macronutrient thresholds for domestic canines.',
    isPeerReviewed: true
  },
  {
    title: 'Small Animal Clinical Nutrition, 5th Edition',
    organization: 'Mark Morris Institute / UC Davis Veterinary Medicine',
    url: 'https://www.markmorrisinstitute.org/',
    description: 'Comprehensive veterinary reference manual on clinical nutrition, energy partitioning, and disease prevention in companion animals.',
    isPeerReviewed: true
  },
  {
    title: 'Official Breed Standard: American Pit Bull Terrier',
    organization: 'United Kennel Club (UKC)',
    url: 'https://www.ukcdogs.com/american-pit-bull-terrier',
    description: 'Official historical breed registry standard establishing anatomical weight, proportion, and physical temperament benchmarks.',
    isPeerReviewed: false
  },
  {
    title: 'Official Breed Standard: American Staffordshire Terrier',
    organization: 'American Kennel Club (AKC)',
    url: 'https://www.akc.org/dog-breeds/american-staffordshire-terrier/',
    description: 'Recognized purebred standard detailing conformation, size constraints, and skeletal characteristics.',
    isPeerReviewed: false
  }
];
