import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CATALOG_ITEMS, getCatalogItemBySlug } from '@/data/catalog';
import { ProductDetailClient } from '@/components/shop/ProductDetailClient';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gardenscapeagritech.vercel.app';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATALOG_ITEMS.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getCatalogItemBySlug(slug);

  if (!item) {
    return {
      title: 'Offering Not Found — GARDENSCAPE AGRITECH',
    };
  }

  const title = `${item.name} (${item.priceLabel}) — GARDENSCAPE AGRITECH`;

  return {
    title,
    description: item.description,
    openGraph: {
      title,
      description: item.description,
      url: `/shop/${item.slug}`,
      type: 'website',
      images: [
        {
          url: item.image,
          width: 1200,
          height: 800,
          alt: item.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: item.description,
      images: [item.image],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const item = getCatalogItemBySlug(slug);

  if (!item) {
    notFound();
  }

  const sameCategory = CATALOG_ITEMS.filter(
    (x) => x.slug !== item.slug && x.category === item.category
  );
  const others = CATALOG_ITEMS.filter(
    (x) => x.slug !== item.slug && x.category !== item.category
  );
  const relatedItems = [...sameCategory, ...others].slice(0, 4);

  const absoluteImage = item.image.startsWith('http')
    ? item.image
    : `${SITE_URL}${item.image}`;

  const jsonLd =
    item.type === 'service'
      ? {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: item.name,
          description: item.description,
          image: absoluteImage,
          provider: {
            '@type': 'LocalBusiness',
            name: 'Gardenscape Agritech',
            url: SITE_URL,
          },
          areaServed: {
            '@type': 'City',
            name: 'Pune',
          },
          url: `${SITE_URL}/shop/${item.slug}`,
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: item.name,
          description: item.description,
          image: absoluteImage,
          category: item.category,
          brand: {
            '@type': 'Brand',
            name: 'Gardenscape Agritech',
          },
          areaServed: 'Pune',
          url: `${SITE_URL}/shop/${item.slug}`,
        };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailClient item={item} relatedItems={relatedItems} />
    </>
  );
}
