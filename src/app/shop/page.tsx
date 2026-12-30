import type { Metadata } from 'next';
import { ShopCatalogClient } from '@/components/shop/ShopCatalogClient';

export const metadata: Metadata = {
  title: 'Shop Plants, Planters & Landscaping Supplies | GARDENSCAPE AGRITECH',
  description:
    'Browse acclimatized indoor and outdoor plants, wholesale nursery lots, ceramic and FRP planters, garden tools, and organic growing media in Pune.',
  alternates: {
    canonical: '/shop',
  },
};

export default function ShopPage() {
  return <ShopCatalogClient />;
}