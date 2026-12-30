import type { CatalogItem } from '@/types';
import { SITE_URL } from '@/lib/site';

interface CatalogItemJsonLdProps {
  item: CatalogItem;
}

export function CatalogItemJsonLd({ item }: CatalogItemJsonLdProps) {
  const imageUrl = item.image.startsWith('http')
    ? item.image
    : `${SITE_URL}${item.image}`;

  const schema =
    item.type === 'service'
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: item.name,
          description: item.description,
          serviceType: item.category,
          image: imageUrl,
          url: `${SITE_URL}/shop/${item.slug}`,
          areaServed: {
            '@type': 'City',
            name: 'Pune',
          },
          provider: {
            '@type': 'Organization',
            name: 'Gardenscape Agritech',
            url: SITE_URL,
          },
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: item.name,
          description: item.description,
          sku: item.id,
          category: item.category,
          image: imageUrl,
          url: `${SITE_URL}/shop/${item.slug}`,
          brand: {
            '@type': 'Brand',
            name: 'Gardenscape Agritech',
          },
        };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}