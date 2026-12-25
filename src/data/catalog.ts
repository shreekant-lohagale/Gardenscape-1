import type { CatalogItem } from '@/types';

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 'landscape-execution',
    slug: 'landscape-execution',
    name: 'Landscape Execution',
    type: 'service',
    category: 'Turnkey Services',
    badge: 'Turnkey Service',
    price: null,
    priceLabel: 'Custom Site Quote',
    unit: 'Residential, Resort & Commercial',
    image:
      'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=800&q=80',
    description:
      'Complete on-site landscape execution turning architectural drawings into lush, enduring living gardens.',
    variants: ['Villa Garden', 'Commercial Campus', 'Resort Grounds'],
    specs: ['Site grading & soil prep', 'Acclimatized planting', 'MPLA Architect coordination'],
  },
  {
    id: 'garden-maintenance',
    slug: 'garden-maintenance',
    name: 'Garden Maintenance',
    type: 'service',
    category: 'Turnkey Services',
    badge: 'AMC Service',
    price: null,
    priceLabel: 'Monthly / Annual AMC',
    unit: 'Scheduled Horticulturist Care',
    image:
      'https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=800&q=80',
    description:
      'Consistent pruning, lawn manicuring, organic fertilization, and pest management to keep gardens thriving.',
    variants: ['Monthly Care', 'Quarterly Overhaul', 'Commercial AMC'],
    specs: ['Trained garden staff', '100% organic inputs', 'Seasonal plant rotation'],
  },
  {
    id: 'indoor-outdoor-plants',
    slug: 'indoor-outdoor-plants',
    name: 'Indoor & Outdoor Plants',
    type: 'product',
    category: 'Plants & Nursery',
    badge: 'Nursery Fresh',
    price: null,
    priceLabel: 'Price on Request',
    unit: 'Retail & Bulk Nursery',
    image:
      'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80',
    description:
      'Curated Areca Palms, Fiddle Leaf Figs, Monstera, and hardy outdoor ornamentals grown for Indian climates.',
    variants: ['6" Nursery Pot', '10" Specimen', '14" Statement'],
    specs: ['Acclimatized roots', 'Pest-free guarantee', 'Care card included'],
  },
  {
    id: 'wholesale-plants',
    slug: 'wholesale-plants',
    name: 'Wholesale Plants',
    type: 'product',
    category: 'Plants & Nursery',
    badge: 'Bulk B2B Supply',
    price: null,
    priceLabel: 'Price on Request',
    unit: 'Bulk B2B Project Lot',
    image:
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80',
    description:
      'Direct-from-nursery bulk plant supply for builders, resorts, townships, and landscape contractors.',
    variants: ['50+ Units', '250+ Units', '1000+ Project Lot'],
    specs: ['Trade wholesale rates', 'Uniform healthy grading', 'Dedicated transport'],
  },
  {
    id: 'designer-pots',
    slug: 'designer-pots',
    name: 'Designer Pots',
    type: 'product',
    category: 'Pots & Planters',
    badge: 'Handcrafted',
    price: null,
    priceLabel: 'Price on Request',
    unit: 'Ceramic & Terracotta Series',
    image:
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80',
    description:
      'Minimalist glazed ceramic, matte stoneware, and breathable terracotta pots with built-in drainage.',
    variants: ['Warm Ivory 8"', 'Terracotta 10"', 'Forest Matte 12"'],
    specs: ['Drainage hole + saucer', 'Breathable clay/ceramic', 'Indoor & balcony safe'],
  },
  {
    id: 'statement-planters',
    slug: 'statement-planters',
    name: 'Statement Planters',
    type: 'product',
    category: 'Pots & Planters',
    badge: 'Architectural Grade',
    price: null,
    priceLabel: 'Price on Request',
    unit: 'FRP & Cast-Stone Series',
    image:
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=800&q=80',
    description:
      'UV-resistant FRP and cast-stone architectural planters tailored for villa entrances, patios, and lobbies.',
    variants: ['18" Cylinder', '24" Tapered', '36" Rectangular Trough'],
    specs: ['All-weather UV finish', 'Lightweight structural FRP', 'Custom architectural colors'],
  },
  {
    id: 'precision-garden-tools',
    slug: 'precision-garden-tools',
    name: 'Precision Garden Tools',
    type: 'product',
    category: 'Tools & Growing Media',
    badge: 'Pro Essentials',
    price: null,
    priceLabel: 'Price on Request',
    unit: 'Complete 4-Piece Kit',
    image:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80',
    description:
      'Hardened steel bypass pruners, ergonomic hand trowel, cultivator, and watering essentials built to last.',
    variants: ['Essential 4-Pc Kit', 'Pro Pruner Set', 'Full Gardener Bundle'],
    specs: ['Rust-resistant carbon steel', 'Non-slip ergonomic grip', 'Ideal for daily upkeep'],
  },
  {
    id: 'enriched-garden-soil',
    slug: 'enriched-garden-soil',
    name: 'Enriched Garden Soil',
    type: 'product',
    category: 'Tools & Growing Media',
    badge: '10 kg / Bulk',
    price: null,
    priceLabel: 'Price on Request',
    unit: 'Ready-to-Use Potting Mix',
    image:
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80',
    description:
      'Screened, pH-balanced, nutrient-rich potting and garden soil engineered for vigorous root growth.',
    variants: ['10 kg Bag', '25 kg Bag', 'Bulk Tractor / Ton'],
    specs: ['Weed & pathogen free', 'Balanced aeration', 'Ready for immediate planting'],
  },
  {
    id: 'washed-cocopeat-blocks',
    slug: 'washed-cocopeat-blocks',
    name: 'Washed Cocopeat Blocks',
    type: 'product',
    category: 'Tools & Growing Media',
    badge: '5 kg / Bulk',
    price: null,
    priceLabel: 'Price on Request',
    unit: 'Low-EC Organic Block',
    image:
      'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80',
    description:
      'Triple-washed, low-EC organic cocopeat that expands up to 75L and retains optimal root moisture.',
    variants: ['5 kg Single Block', '25 kg Pack (5 Blocks)', 'Bulk Nursery Lot'],
    specs: ['Low EC (< 0.5 mS/cm)', 'Expands 5× with water', 'Ideal for rooftops & pots'],
  },
  {
    id: 'organic-manure-compost',
    slug: 'organic-manure-compost',
    name: 'Organic Manure & Compost',
    type: 'product',
    category: 'Tools & Growing Media',
    badge: '10 kg / Bulk',
    price: null,
    priceLabel: 'Price on Request',
    unit: 'Organic Vermicompost',
    image:
      'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=800&q=80',
    description:
      'Odor-free vermicompost and aged organic manure packed with beneficial microbes for lush foliage.',
    variants: ['10 kg Bag', '25 kg Sack', 'Bulk Farm Supply'],
    specs: ['100% chemical-free', 'Slow-release nutrients', 'Boosts flowering & fruiting'],
  },
];

export const FILTER_TABS = [
  'All (10)',
  'Turnkey Services',
  'Plants & Nursery',
  'Pots & Planters',
  'Tools & Growing Media',
] as const;

export const SHOP_CATEGORIES = [
  'All',
  'Turnkey Services',
  'Plants & Nursery',
  'Pots & Planters',
  'Tools & Growing Media',
] as const;

export function getCatalogItemBySlug(slug: string): CatalogItem | undefined {
  return CATALOG_ITEMS.find((item) => item.slug === slug);
}
