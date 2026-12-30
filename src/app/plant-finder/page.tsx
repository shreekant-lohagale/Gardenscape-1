import type { Metadata } from 'next';
import { PlantFinderClient } from '@/components/shop/PlantFinderClient';

export const metadata: Metadata = {
  title: 'Plant & Planter Bundle Finder | GARDENSCAPE AGRITECH Pune',
  description:
    'Match your space, Pune sunlight exposure, and vessel style to find the ideal acclimatized plants, planters, and organic growing media bundle.',
  alternates: { canonical: '/plant-finder' },
};

export default function PlantFinderPage() {
  return <PlantFinderClient />;
}
