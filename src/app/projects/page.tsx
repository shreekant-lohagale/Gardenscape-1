import type { Metadata } from 'next';
import { ProjectsGalleryClient } from '@/components/projects/ProjectsGalleryClient';

export const metadata: Metadata = {
  title: 'Pune Landscape Portfolio & Case Studies | GARDENSCAPE AGRITECH',
  description:
    'Explore residential villas, garden cafes, housing societies, and corporate landscapes executed across Baner, Balewadi, Wakad, and Hinjawadi in Pune.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return <ProjectsGalleryClient />;
}
