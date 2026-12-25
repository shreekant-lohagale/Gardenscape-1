import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { CartProvider } from '@/context/CartContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { QuickActionDock } from '@/components/layout/QuickActionDock';
import { CartDrawer } from '@/components/shop/CartDrawer';
import { QuickViewModal } from '@/components/shop/QuickViewModal';
import { Toast } from '@/components/ui/Toast';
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

export const metadata: Metadata = {
  title: 'GARDENSCAPE AGRITECH — Where Nature Meets Innovation',
  description:
    'Thoughtful landscape design, turnkey execution, nursery plants, designer planters, and agritech solutions by Gardenscape Agritech in collaboration with MPLA Architect.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorantGaramond.variable} ${plusJakartaSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F5F2E9] text-[#1A2820] antialiased selection:bg-[#1A3A27] selection:text-[#F5F2E9]">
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
