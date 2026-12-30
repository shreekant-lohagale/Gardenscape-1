import type { Metadata } from 'next';
import { LandscapeEstimatorClient } from '@/components/estimator/LandscapeEstimatorClient';

export const metadata: Metadata = {
  title: 'Pune Landscape & AMC Cost Estimator | GARDENSCAPE AGRITECH',
  description:
    'Estimate turnkey landscaping execution and monthly garden maintenance (AMC) budgets for villas, housing societies, hotels, cafes, and IT parks in Pune.',
  alternates: {
    canonical: '/estimator',
  },
};

export default function EstimatorPage() {
  return <LandscapeEstimatorClient />;
}
