export type ProjectCategory =
  | 'Residential Villas'
  | 'Hotels & Cafes'
  | 'Housing Societies'
  | 'Commercial & IT';

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  category: ProjectCategory;
  locality: string;
  areaSqFt: string;
  timeline: string;
  year: string;
  collaboration: string;
  coverImage: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  plantPalette: string[];
  metrics: { label: string; value: string }[];
  relatedCatalogSlugs: string[];
}

export const PROJECT_CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Residential Villas',
  'Hotels & Cafes',
  'Housing Societies',
  'Commercial & IT',
] as const;

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'baner-courtyard-villa-sanctuary',
    title: 'The Baner Courtyard Sanctuary',
    category: 'Residential Villas',
    locality: 'Baner, Pune',
    areaSqFt: '2,400 sq. ft.',
    timeline: '5 Weeks',
    year: '2026',
    collaboration: 'Design: MPLA • Execution: Gardenscape Agritech',
    // Replace with your real Pune site photo (e.g. '/images/projects/baner-villa.jpg')
    coverImage:
      'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1200&q=80',
    summary:
      'A layered tropical bungalow garden combining natural basalt stepping stones, shade-tolerant courtyard palms, and low-maintenance drip irrigation.',
    challenge:
      'Compacted builder-grade soil, heavy west-facing Pune heat, and zero drainage slope across the perimeter lawn.',
    solution:
      'Re-engineered the top 14 inches with screened garden soil, washed cocopeat, and organic vermicompost, paired with multi-tier shade trees and timer-driven drip lines.',
    deliverables: [
      'Architectural zoning & planting plan (MPLA)',
      'Soil grading, drainage & organic enrichment',
      'Acclimatized specimen palms & native flowering beds',
      'Automated drip irrigation & warm canopy uplighting',
    ],
    plantPalette: ['Areca Palm', 'Plumeria Alba', 'Heliconia', 'Mexican Grass Turf', 'Bougainvillea'],
    metrics: [
      { label: 'Site Area', value: '2,400 sq.ft.' },
      { label: 'Water Saved', value: '~42% (Drip)' },
      { label: 'Execution', value: '5 Weeks' },
    ],
    relatedCatalogSlugs: ['landscape-execution', 'statement-planters', 'enriched-garden-soil'],
  },
  {
    slug: 'balewadi-rooftop-botanical-cafe',
    title: 'Balewadi Botanical Dining Terrace',
    category: 'Hotels & Cafes',
    locality: 'Balewadi High Street, Pune',
    areaSqFt: '1,850 sq. ft.',
    timeline: '3 Weeks',
    year: '2026',
    collaboration: 'Turnkey Styling & AMC: Gardenscape Agritech',
    coverImage:
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80',
    summary:
      'Lightweight UV-resistant FRP trough planters and lush acoustic privacy hedges engineered for a high-footfall open-air dining terrace.',
    challenge:
      'Strict rooftop structural load limits and intense afternoon winds requiring lightweight vessels and wind-hardy foliage.',
    solution:
      'Specified custom charcoal & warm-ivory FRP planters filled with lightweight cocopeat-enriched potting mix, plus scheduled monthly AMC upkeep.',
    deliverables: [
      '38 custom UV-stabilized FRP statement planters',
      'Lightweight cocopeat & vermicompost root media',
      'Acoustic bamboo & Ficus privacy screening',
      'Monthly horticulturist AMC & seasonal bloom rotation',
    ],
    plantPalette: ['Ficus Panda', 'Raphis Palm', 'Monstera Deliciosa', 'Trailing Wedelia'],
    metrics: [
      { label: 'Planters Installed', value: '38 Custom FRP' },
      { label: 'Load Reduction', value: '45% Lighter Mix' },
      { label: 'Ongoing Care', value: 'Monthly AMC' },
    ],
    relatedCatalogSlugs: ['statement-planters', 'washed-cocopeat-blocks', 'garden-maintenance'],
  },
  {
    slug: 'wakad-podium-society-green-revival',
    title: 'Wakad Podium & Clubhouse Revival',
    category: 'Housing Societies',
    locality: 'Wakad, Pimpri-Chinchwad',
    areaSqFt: '6,500 sq. ft.',
    timeline: '4 Weeks + AMC',
    year: '2026',
    collaboration: 'Horticulture & Bulk Nursery: Gardenscape Agritech',
    coverImage:
      'https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=1200&q=80',
    summary:
      'Complete rejuvenation of a 220-flat gated society podium lawn, children’s play perimeter, and senior-citizen walking trail with 100% organic inputs.',
    challenge:
      'Patchy turf, chemical fertilizer buildup, and high summer plant mortality across common podium beds.',
    solution:
      'Replaced depleted topsoil with aged organic compost, planted hardy pollinator hedges from our wholesale nursery, and transitioned the society to a predictable annual AMC.',
    deliverables: [
      '650+ acclimatized nursery shrubs & groundcovers',
      'Full organic vermicompost & soil top-dressing',
      'Child- and pet-safe chemical-free pest program',
      'Dedicated weekly maintenance crew & monthly audits',
    ],
    plantPalette: ['Ixora Dwarf', 'Fountain Grass', 'Foxtail Palm', 'Duranta Gold', 'Tabernaemontana'],
    metrics: [
      { label: 'Podium Area', value: '6,500 sq.ft.' },
      { label: 'Plants Supplied', value: '650+ Units' },
      { label: 'Inputs', value: '100% Organic' },
    ],
    relatedCatalogSlugs: ['garden-maintenance', 'wholesale-plants', 'organic-manure-compost'],
  },
  {
    slug: 'hinjawadi-corporate-atrium-biophilia',
    title: 'Hinjawadi Corporate Atrium & Avenue',
    category: 'Commercial & IT',
    locality: 'Hinjawadi Phase 2, Pune',
    areaSqFt: '9,200 sq. ft.',
    timeline: '6 Weeks',
    year: '2026',
    collaboration: 'Design: MPLA • Bulk Supply & Execution: Gardenscape Agritech',
    coverImage:
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1200&q=80',
    summary:
      'Biophilic reception clusters and drought-resilient avenue planting engineered for year-round visual polish across a multi-wing office campus.',
    challenge:
      'Low-light air-conditioned reception zones paired with high-heat outdoor parking avenues needing uniform visual grading.',
    solution:
      'Curated low-light indoor specimen foliage in ceramic vessels for lobbies alongside hardy native avenue borders supplied directly from our wholesale nursery.',
    deliverables: [
      'Wholesale lot of 1,100+ graded avenue & indoor plants',
      'Glazed ceramic & matte stoneware lobby vessels',
      'B2B BOQ delivery with zero-disruption weekend installation',
      'Quarterly rotation & indoor foliage health checks',
    ],
    plantPalette: ['ZZ Plant', 'Sansevieria Laurentii', 'Aglaonema', 'Bougainvillea Torch', 'Roystonea Palm'],
    metrics: [
      { label: 'Campus Zone', value: '9,200 sq.ft.' },
      { label: 'Wholesale Lot', value: '1,100+ Plants' },
      { label: 'Install Window', value: 'Zero Downtime' },
    ],
    relatedCatalogSlugs: ['wholesale-plants', 'designer-pots', 'indoor-outdoor-plants'],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
