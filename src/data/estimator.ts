export type EstimatorMode = 'turnkey' | 'amc';

export type PropertyTypeId = 'villa' | 'society' | 'hospitality' | 'commercial';
export type FinishTierId = 'essential' | 'signature' | 'architectural';

export interface PropertyOption {
  id: PropertyTypeId;
  label: string;
  subtitle: string;
  defaultArea: number;
  minArea: number;
  maxArea: number;
  multiplier: number;
  amcMinMonthly: number;
}

export interface FinishTierOption {
  id: FinishTierId;
  label: string;
  tagline: string;
  turnkeyRateMin: number; // ₹ per sq.ft.
  turnkeyRateMax: number; // ₹ per sq.ft.
  amcRateMin: number;     // ₹ per sq.ft. / month
  amcRateMax: number;     // ₹ per sq.ft. / month
  highlights: string[];
}

export interface AddonModule {
  id: string;
  label: string;
  detail: string;
  type: 'per_sqft' | 'flat';
  minCost: number;
  maxCost: number;
  modes: EstimatorMode[];
}

export const PUNE_LOCALITIES = [
  'Baner / Balewadi',
  'Hinjawadi',
  'Wakad / Tathawade',
  'Aundh / Pashan',
  'Pimple Saudagar / Rahatani',
  'Pimpri-Chinchwad (PCMC)',
  'Bavdhan / Kothrud',
  'Other Pune / Lonavala / Mulshi',
] as const;

export const PROPERTY_OPTIONS: PropertyOption[] = [
  {
    id: 'villa',
    label: 'Villa / Bungalow',
    subtitle: 'Private lawns, courtyards & terrace gardens',
    defaultArea: 1200,
    minArea: 300,
    maxArea: 10000,
    multiplier: 1.0,
    amcMinMonthly: 6500,
  },
  {
    id: 'hospitality',
    label: 'Hotel / Garden Cafe',
    subtitle: 'Lobbies, outdoor dining & poolside greens',
    defaultArea: 2200,
    minArea: 400,
    maxArea: 15000,
    multiplier: 1.12,
    amcMinMonthly: 9500,
  },
  {
    id: 'society',
    label: 'Housing Society',
    subtitle: 'Podium gardens, walkways & clubhouses',
    defaultArea: 5000,
    minArea: 1000,
    maxArea: 25000,
    multiplier: 0.94,
    amcMinMonthly: 14000,
  },
  {
    id: 'commercial',
    label: 'IT / Corporate Park',
    subtitle: 'Campus avenues, entry planters & indoor foliage',
    defaultArea: 8000,
    minArea: 1500,
    maxArea: 30000,
    multiplier: 0.92,
    amcMinMonthly: 18000,
  },
];

export const FINISH_TIERS: FinishTierOption[] = [
  {
    id: 'essential',
    label: 'Essential Greening',
    tagline: 'Clean softscape, turf lawn & hardy Pune-climate planting',
    turnkeyRateMin: 165,
    turnkeyRateMax: 245,
    amcRateMin: 8,
    amcRateMax: 12,
    highlights: [
      'Site soil prep & organic enrichment',
      'Acclimatized native shrubs & turf lawn',
      'Standard nursery planting & clean edging',
    ],
  },
  {
    id: 'signature',
    label: 'Signature Turnkey',
    tagline: 'Layered tropical planting, pathways & architectural planters',
    turnkeyRateMin: 310,
    turnkeyRateMax: 460,
    amcRateMin: 12,
    amcRateMax: 17,
    highlights: [
      'Multi-layer foliage & focal specimen trees',
      'Natural stone pathways & curated planters',
      'Organic soil, cocopeat & drainage engineering',
    ],
  },
  {
    id: 'architectural',
    label: 'Architectural Luxury',
    tagline: 'MPLA design collaboration + custom hardscape & statement features',
    turnkeyRateMin: 540,
    turnkeyRateMax: 780,
    amcRateMin: 16,
    amcRateMax: 23,
    highlights: [
      '2D/3D concept drawings with MPLA studio',
      'Bespoke FRP / cast-stone vessels & pergola zones',
      'Dedicated horticulturist supervision & handover',
    ],
  },
];

export const ADDON_MODULES: AddonModule[] = [
  {
    id: 'mpla-design',
    label: 'MPLA Concept & Layout Drawings',
    detail: 'Architectural zoning, planting schedule & 3D views',
    type: 'flat',
    minCost: 18000,
    maxCost: 42000,
    modes: ['turnkey'],
  },
  {
    id: 'drip-irrigation',
    label: 'Automated Drip & Sprinkler System',
    detail: 'Timer-controlled water-saving irrigation lines',
    type: 'per_sqft',
    minCost: 35,
    maxCost: 60,
    modes: ['turnkey'],
  },
  {
    id: 'garden-lighting',
    label: 'Warm Architectural Garden Lighting',
    detail: 'Weatherproof bollard, uplight & canopy fixtures',
    type: 'per_sqft',
    minCost: 45,
    maxCost: 85,
    modes: ['turnkey'],
  },
  {
    id: 'statement-planters',
    label: 'Statement FRP / Ceramic Planter Pack',
    detail: 'Curated entrance & patio vessels with acclimatized specimens',
    type: 'flat',
    minCost: 22000,
    maxCost: 55000,
    modes: ['turnkey', 'amc'],
  },
  {
    id: 'seasonal-rotation',
    label: 'Seasonal Flowering Rotation & Compost Refills',
    detail: 'Quarterly organic vermicompost top-up & seasonal blooms',
    type: 'flat',
    minCost: 3500,
    maxCost: 7500,
    modes: ['amc'],
  },
  {
    id: 'pest-nutrition',
    label: 'Organic Pest & Micronutrient Program',
    detail: '100% chemical-free preventive sprays & root boosters',
    type: 'flat',
    minCost: 2500,
    maxCost: 5500,
    modes: ['amc'],
  },
];

export const AREA_PRESETS = [500, 1200, 2500, 5000, 10000] as const;

export function formatINR(amount: number): string {
  const rounded = Math.round(amount / 500) * 500;
  if (rounded >= 100000) {
    const lakhs = rounded / 100000;
    return `₹${lakhs.toFixed(lakhs >= 10 ? 1 : 2)} L`;
  }
  return `₹${rounded.toLocaleString('en-IN')}`;
}
