'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  CheckCircle2,
  ShoppingBag,
  MessageCircle,
  ArrowRight,
  Plus,
  Minus,
} from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { ProductCard } from '@/components/shop/ProductCard';
import { CONTACT } from '@/data/contact';
import { buildWhatsAppMessage, getWhatsAppUrl } from '@/lib/whatsapp';
import { useCart } from '@/context/CartContext';
import type { CatalogItem } from '@/types';

interface ProductDetailClientProps {
  item: CatalogItem;
  relatedItems: CatalogItem[];
}

export function ProductDetailClient({ item, relatedItems }: ProductDetailClientProps) {
  const { addToBag, jumpToContactWithSelection, clientType, showToast } = useCart();
  const [selectedVariant, setSelectedVariant] = useState(item.variants?.[0] || item.unit);
  const [qty, setQty] = useState(1);

  const handleInstantWhatsAppOrder = () => {
    if (item.type !== 'product') return;
    const message = buildWhatsAppMessage(
      {
        name: 'Instant Product Quote',
        phone: 'Will share on chat',
        email: '',
        city: '',
        notes: `Instant WhatsApp quote request from PDP for ${item.name}.`,
      },
      clientType,
      [item.name],
      [
        {
          id: item.id,
          name: item.name,
          variant: selectedVariant,
          price: item.price ?? null,
          image: item.image,
          qty,
        },
      ]
    );
    window.open(getWhatsAppUrl(CONTACT.wa1, message), '_blank', 'noopener,noreferrer');
    showToast(`Opening WhatsApp for ${item.name}`);
  };

  return (
    <main className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#82977A] mb-8">
          <Link href="/" className="hover:text-[#1A3A27] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/shop" className="hover:text-[#1A3A27] transition-colors">
            Shop
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#1A3A27] font-semibold">{item.name}</span>
        </nav>

        {/* Main Product / Service Detail Split */}
        <div className="bg-white rounded-3xl border border-[#82977A]/25 p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Large Product Photo */}
          <div className="lg:col-span-6">
            <div className="relative h-80 sm:h-[460px] rounded-3xl overflow-hidden bg-[#1A3A27]/10 border border-[#D5A04B]/30">
              <SafeImage
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
              />
              <span
                className={`absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md ${
                  item.type === 'product'
                    ? 'bg-[#FAF8F2]/90 text-[#1A3A27]'
                    : 'bg-[#1A3A27]/90 text-[#D5A04B]'
                }`}
              >
                {item.badge}
              </span>
            </div>
          </div>

          {/* Product Details & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6F873D]">
                {item.category}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1A3A27] mt-1.5 leading-tight">
                {item.name}
              </h1>
              <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#C86E2D]">
                  {item.priceLabel}
                </span>
                <span className="text-sm text-[#82977A]">• {item.unit}</span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#1A2820]/80 leading-relaxed">
              {item.description}
            </p>

            {/* Variant Selector */}
            {item.variants && item.variants.length > 0 && (
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1A3A27] mb-2.5">
                  Select Option / Variant
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.variants.map((variant) => {
                    const active = selectedVariant === variant;
                    return (
                      <button
                        key={variant}
                        type="button"
                        onClick={() => setSelectedVariant(variant)}
                        className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                          active
                            ? 'bg-[#1A3A27] text-[#F5F2E9] border-[#1A3A27] shadow-sm'
                            : 'bg-[#F5F2E9] text-[#1A3A27] border-[#82977A]/35 hover:border-[#1A3A27]'
                        }`}
                      >
                        {variant}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity Picker (Products only) */}
            {item.type === 'product' && (
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#1A3A27]">
                  Quantity
                </span>
                <div className="inline-flex items-center rounded-xl border border-[#82977A]/35 bg-[#F5F2E9] p-1">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="p-2 text-[#1A3A27] hover:bg-white rounded-lg transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-[#1A3A27]">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    className="p-2 text-[#1A3A27] hover:bg-white rounded-lg transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="pt-2 space-y-3">
              {item.type === 'product' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => addToBag(item, selectedVariant, qty)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#1A3A27] text-[#F5F2E9] text-sm font-semibold hover:bg-[#234B35] transition-colors shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#D5A04B]" />
                    <span>Add to Inquiry Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleInstantWhatsAppOrder}
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#1E8E4A] text-white text-sm font-semibold hover:bg-[#16733B] transition-colors shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Request Quote on WhatsApp</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => jumpToContactWithSelection(item.name)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#1A3A27] text-[#F5F2E9] text-sm font-semibold hover:bg-[#234B35] transition-colors shadow-md"
                >
                  <span>Request Site Quote</span>
                  <ArrowRight className="w-4 h-4 text-[#D5A04B]" />
                </button>
              )}
            </div>

            {/* Specs List */}
            <div className="pt-4 border-t border-[#82977A]/25 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1A3A27]">
                Key Specifications &amp; Guarantees
              </p>
              <ul className="space-y-2">
                {item.specs.map((spec) => (
                  <li key={spec} className="flex items-center gap-2.5 text-sm text-[#1A2820]/85">
                    <CheckCircle2 className="w-4 h-4 text-[#6F873D] shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Related Items Grid */}
        {relatedItems.length > 0 && (
          <section className="mt-16">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#6F873D] mb-1">
                  You May Also Need
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A3A27]">
                  Related Offerings
                </h2>
              </div>
              <Link
                href="/shop"
                className="text-xs sm:text-sm font-semibold text-[#1A3A27] hover:text-[#C86E2D] inline-flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedItems.map((rel) => (
                <ProductCard key={rel.id} item={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
