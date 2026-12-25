import type { BentoSpace, ProcessStep } from '@/types';

export const HERO_IMAGES = {
  mainArch:
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
  floatingDetail:
    'https://images.unsplash.com/photo-1463320726281-696a485928c7?auto=format&fit=crop&w=600&q=80',
};

export const BENTO_SPACES: BentoSpace[] = [
  {
    id: 'villa',
    title: 'Luxury Villa & Residential Gardens',
    clientType: 'Homeowner',
    span: 'lg:col-span-7',
    height: 'h-80 sm:h-96',
    tags: ['Courtyards', 'Lawns', 'Organic Soil'],
    image:
      'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1200&q=80',
    desc: 'Serene private sanctuaries engineered with native flora, terraced walkways, and low-maintenance irrigation.',
  },
  {
    id: 'commercial',
    title: 'Commercial & Corporate Green Atriums',
    clientType: 'Corporate / Bulk Nursery',
    span: 'lg:col-span-5',
    height: 'h-80 sm:h-96',
    tags: ['Biophilic Offices', 'Indoor Palms', 'AMC'],
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
    desc: 'Air-purifying indoor greenery and statement planters that elevate modern business parks and lobbies.',
  },
  {
    id: 'resort',
    title: 'Resort & Hospitality Landscapes',
    clientType: 'Resort / Hospitality',
    span: 'lg:col-span-5',
    height: 'h-72 sm:h-80',
    tags: ['Tropical Grounds', 'Poolside Palms', 'Wholesale'],
    image:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80',
    desc: 'Immersive resort grounds designed with MPLA Architect and executed with acclimatized nursery stock.',
  },
  {
    id: 'rooftop',
    title: 'Urban Rooftop Botanical Retreats',
    clientType: 'Architect / Builder',
    span: 'lg:col-span-7',
    height: 'h-72 sm:h-80',
    tags: ['Lightweight Cocopeat', 'FRP Planters', 'Terraces'],
    image:
      'https://images.unsplash.com/photo-1598902108854-10e335adac99?auto=format&fit=crop&w=1200&q=80',
    desc: 'Elevated city oases built with lightweight cocopeat blends, weather-proof planters, and lush privacy screening.',
  },
];

export const BEFORE_AFTER_IMAGE =
  'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1100&q=85';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Consult',
    timeline: 'Days 1 – 5',
    partner: 'MPLA Architect + Gardenscape',
    headline: 'Site Assessment & Vision Alignment',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80',
    description:
      'We inspect site topography, sunlight paths, soil drainage, and architectural lines to align on scope, plant palette, and budget.',
    deliverables: [
      'On-site soil & microclimate audit',
      'Space utility & planting theme brief',
      'Preliminary project budget & schedule',
    ],
  },
  {
    num: '02',
    title: 'Design',
    timeline: 'Weeks 1 – 3',
    partner: 'MPLA Architect',
    headline: 'Master Planning & 3D Visualization',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80',
    description:
      'MPLA Architect translates the brief into detailed architectural layouts, hardscape drawings, and photorealistic 3D views.',
    deliverables: [
      '2D CAD landscape & irrigation layout',
      'Species-by-species planting schedule',
      '3D walkthrough renders before execution',
    ],
  },
  {
    num: '03',
    title: 'Execute',
    timeline: 'Weeks 3 – 8',
    partner: 'Gardenscape Agritech',
    headline: 'Nursery Supply & Turnkey Execution',
    image:
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=80',
    description:
      'Our agritech crew prepares enriched soil beds, delivers acclimatized nursery plants and architectural planters, and installs the garden.',
    deliverables: [
      'Soil conditioning with cocopeat & manure',
      'Direct nursery plant delivery & installation',
      'Final site handover & care guide',
    ],
  },
  {
    num: '04',
    title: 'Maintain',
    timeline: 'Ongoing AMC',
    partner: 'Gardenscape Agritech',
    headline: 'Scheduled Long-Term Garden Care',
    image:
      'https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=1000&q=80',
    description:
      'We protect your living investment with scheduled pruning, organic nutrition, pest prevention, and seasonal flower rotations.',
    deliverables: [
      'Weekly / bi-weekly horticulturist visits',
      'Organic manure & micronutrient top-ups',
      'Seasonal pruning & plant health monitoring',
    ],
  },
];
