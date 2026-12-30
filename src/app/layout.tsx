import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { CartProvider } from '@/context/CartContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { QuickActionDock } from '@/components/layout/QuickActionDock';
import { CartDrawer } from '@/components/shop/CartDrawer';
import { QuickViewModal } from '@/components/shop/QuickViewModal';
import { Toast } from '@/components/ui/Toast';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';
import { CONTACT } from '@/data/contact';
import {
  PUNE_SERVICE_AREAS,
  SITE_ADDRESS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from '@/lib/site';
import './globals.css';

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant-garamond',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta-sans',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#152E20',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  keywords: [
    'landscaping Pune',
    'turnkey landscape execution Pune',
    'garden maintenance AMC Pune',
    'wholesale plant nursery Pune',
    'architectural planters Pune',
    'Gardenscape Agritech',
  ],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: 'Gardenscape Agritech',
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  telephone: CONTACT.phone1Display,
  email: CONTACT.email,
  sameAs: [CONTACT.instagramUrl],
  areaServed: PUNE_SERVICE_AREAS.map((area) => ({
    '@type': 'Place',
    name: area,
  })),
  address: {
    '@type': 'PostalAddress',
    ...(SITE_ADDRESS.streetAddress ? { streetAddress: SITE_ADDRESS.streetAddress } : {}),
    ...(SITE_ADDRESS.postalCode ? { postalCode: SITE_ADDRESS.postalCode } : {}),
    addressLocality: SITE_ADDRESS.addressLocality,
    addressRegion: SITE_ADDRESS.addressRegion,
    addressCountry: SITE_ADDRESS.addressCountry,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F5F2E9] text-[#1A2820] antialiased selection:bg-[#1A3A27] selection:text-[#F5F2E9]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <GoogleAnalytics />
        <CartProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <QuickActionDock />
          <QuickViewModal />
          <CartDrawer />
          <Toast />
        </CartProvider>
      </body>
    </html>
  );
}