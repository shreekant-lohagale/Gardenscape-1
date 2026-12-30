import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { CartProvider } from '@/context/CartContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { QuickActionDock } from '@/components/layout/QuickActionDock';
import { CartDrawer } from '@/components/shop/CartDrawer';
import { QuickViewModal } from '@/components/shop/QuickViewModal';
import { Toast } from '@/components/ui/Toast';
import { CONTACT } from '@/data/contact';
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

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gardenscapeagritech.vercel.app';
const SITE_TITLE = 'GARDENSCAPE AGRITECH — Where Nature Meets Innovation';
const SITE_DESCRIPTION =
  'Turnkey landscape architecture, garden execution, wholesale & retail plant nursery, designer planters, and organic growing media in Pune & across India.';

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: 'Gardenscape Agritech',
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  telephone: CONTACT.phone1Display,
  email: CONTACT.email,
  sameAs: [CONTACT.instagramUrl],
  areaServed: [
    'Pune',
    'Hinjawadi',
    'Wakad',
    'Baner',
    'Balewadi',
    'Aundh',
    'Pimple Saudagar',
    'Pimpri-Chinchwad',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Pune',
    addressRegion: 'MH',
    addressCountry: 'IN',
  },
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: 'GARDENSCAPE AGRITECH',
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorantGaramond.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F5F2E9] text-[#1A2820] antialiased selection:bg-[#1A3A27] selection:text-[#F5F2E9]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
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
