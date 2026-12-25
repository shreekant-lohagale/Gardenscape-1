import type { Metadata } from 'next';
import { ShopCatalogClient } from '@/components/shop/ShopCatalogClient';

export const metadata: Metadata = {
  title: 'Shop & Services — GARDENSCAPE AGRITECH',
  description:
    'Browse nursery-fresh indoor & outdoor plants, wholesale bulk lots, designer planters, organic growing media, and turnkey landscaping services.',
};

export default function ShopPage() {
  return <ShopCatalogClient />;
}
