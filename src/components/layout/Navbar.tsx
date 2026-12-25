'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Menu, X, ArrowRight, Phone, Mail, Instagram } from 'lucide-react';
import { GardenscapeLogo } from '@/components/brand/GardenscapeLogo';
import { CONTACT } from '@/data/contact';
import { useCart } from '@/context/CartContext';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cartCount, setCartOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3 pb-2 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto bg-[#FAF8F2]/90 backdrop-blur-xl border border-[#1A3A27]/12 rounded-2xl shadow-[0_8px_30px_rgba(26,58,39,0.08)] px-4 sm:px-6 h-18 py-2.5 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="focus:outline-none shrink-0">
          <GardenscapeLogo variant="horizontal" theme="light" />
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#1A3A27]/85">
          <Link href="/#showcase" className="hover:text-[#1A3A27] transition-colors">
            Showcase
          </Link>
          <Link href="/shop" className="hover:text-[#1A3A27] transition-colors font-semibold">
            Shop
          </Link>
          <Link href="/#blueprint-to-bloom" className="hover:text-[#1A3A27] transition-colors">
            Blueprint to Bloom
          </Link>
          <Link href="/#process" className="hover:text-[#1A3A27] transition-colors">
            Process
          </Link>
          <Link href="/#contact" className="hover:text-[#1A3A27] transition-colors">
            Contact
          </Link>
        </nav>

        {/* Right Actions: Direct Phone Pill + Bag + Book Consult */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <a
            href={`tel:+91${CONTACT.phone1Raw}`}
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F5F2E9] border border-[#1A3A27]/15 text-xs font-semibold text-[#1A3A27] hover:border-[#1A3A27] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#C86E2D]" />
            <span>{CONTACT.phone1Raw}</span>
          </a>

          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center p-2 rounded-xl bg-[#F5F2E9] border border-[#1A3A27]/15 text-[#1A3A27] hover:border-[#1A3A27] hover:text-[#C86E2D] transition-colors"
            aria-label="Follow Gardenscape Agritech on Instagram"
            title={CONTACT.instagramHandle}
          >
            <Instagram className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#1A3A27]/20 text-xs sm:text-sm font-semibold text-[#1A3A27] hover:border-[#1A3A27] transition-colors"
            aria-label="Open Shopping Bag"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#C86E2D] text-white text-[11px] font-bold">
              {cartCount}
            </span>
          </button>

          <Link
            href="/#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1A3A27] text-[#F5F2E9] text-xs sm:text-sm font-semibold hover:bg-[#234B35] transition-colors shadow-sm"
          >
            <span>Book Consult</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D5A04B]" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl bg-white border border-[#1A3A27]/20 text-[#1A3A27]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 pointer-events-auto bg-[#FAF8F2] border border-[#1A3A27]/15 rounded-2xl p-4 shadow-2xl space-y-1.5">
          {[
            { label: 'Showcase', href: '/#showcase' },
            { label: 'Shop & Services', href: '/shop' },
            { label: 'Blueprint to Bloom', href: '/#blueprint-to-bloom' },
            { label: 'Process', href: '/#process' },
            { label: 'Contact', href: '/#contact' },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-4 py-2.5 rounded-xl text-sm font-semibold text-[#1A3A27] hover:bg-[#F5F2E9]"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 mt-2 border-t border-[#82977A]/25 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <a
              href={`tel:+91${CONTACT.phone1Raw}`}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#1A3A27]/15 font-semibold text-[#1A3A27]"
            >
              <Phone className="w-3.5 h-3.5 text-[#C86E2D]" />
              <span>{CONTACT.phone1Display}</span>
            </a>
            <a
              href={`tel:+91${CONTACT.phone2Raw}`}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#1A3A27]/15 font-semibold text-[#1A3A27]"
            >
              <Phone className="w-3.5 h-3.5 text-[#C86E2D]" />
              <span>{CONTACT.phone2Display}</span>
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#1A3A27] text-[#F5F2E9] font-semibold"
            >
              <Mail className="w-3.5 h-3.5 text-[#D5A04B]" />
              <span className="truncate">{CONTACT.email}</span>
            </a>
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-[#1A3A27]/15 font-semibold text-[#1A3A27]"
            >
              <Instagram className="w-3.5 h-3.5 text-[#C86E2D]" />
              <span>{CONTACT.instagramHandle}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
