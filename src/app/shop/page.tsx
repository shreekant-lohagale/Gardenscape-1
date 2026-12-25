import type { Metadata } from 'next';
import { ShopCatalogClient } from '@/components/shop/ShopCatalogClient';

const SHOP_TITLE = 'Shop & Services — GARDENSCAPE AGRITECH';
const SHOP_DESCRIPTION =
  'Browse nursery-fresh indoor & outdoor plants, wholesale bulk lots, designer planters, organic growing media, and turnkey landscaping services.';

export const metadata: Metadata = {
  title: SHOP_TITLE,
  description: SHOP_DESCRIPTION,
  openGraph: {
    title: SHOP_TITLE,
    description: SHOP_DESCRIPTION,
    url: '/shop',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SHOP_TITLE,
    description: SHOP_DESCRIPTION,
  },
};

export default function ShopPage() {
  return <ShopCatalogClient />;
}
