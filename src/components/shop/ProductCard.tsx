'use client';

import Link from 'next/link';
import { Eye, Plus, Minus, ChevronRight } from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { useCart } from '@/context/CartContext';
import type { CatalogItem } from '@/types';

interface ProductCardProps {
  item: CatalogItem;
}

export function ProductCard({ item }: ProductCardProps) {
  const { getCartQty, addToBag, updateQty, openQuickView, jumpToContactWithSelection } = useCart();

  const isProduct = item.type === 'product';
  const qtyInBag = getCartQty(item.id);

  return (
    <article className="catalog-card group bg-white rounded-3xl border border-[#82977A]/25 overflow-hidden flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div>
        {/* Full-Bleed Rounded-Top Photography */}
        <div className="relative h-52 overflow-hidden bg-[#1A3A27]/10">
          <Link href={`/shop/${item.slug}`} className="block w-full h-full">
            <SafeImage
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
          <span
            className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-md pointer-events-none ${
              isProduct
                ? 'bg-[#FAF8F2]/90 text-[#1A3A27]'
                : 'bg-[#1A3A27]/90 text-[#D5A04B]'
            }`}
          >
            {item.badge}
          </span>

          {/* Quick-View Trigger */}
          <button
            type="button"
            onClick={() => openQuickView(item)}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF8F2]/90 backdrop-blur-md text-[#1A3A27] flex items-center justify-center hover:bg-[#1A3A27] hover:text-white transition-colors shadow-sm"
            aria-label={`Quick view ${item.name}`}
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#82977A]">
            {item.category}
          </p>
          <Link href={`/shop/${item.slug}`} className="block group/title">
            <h3 className="font-serif text-2xl font-semibold text-[#1A3A27] mt-1 group-hover/title:text-[#C86E2D] transition-colors">
              {item.name}
            </h3>
          </Link>
          <p className="text-xs sm:text-sm text-[#1A2820]/70 mt-2 leading-relaxed line-clamp-2">
            {item.description}
          </p>
        </div>
      </div>

      {/* Footer Pricing & Inline +/- or Request Quote */}
      <div className="px-5 pb-5 pt-3 border-t border-[#82977A]/15 flex items-center justify-between gap-2">
        <div>
          <p className="text-base font-bold text-[#1A3A27]">{item.priceLabel}</p>
          <p className="text-[11px] text-[#82977A]">{item.unit}</p>
        </div>

        {item.type === 'product' ? (
          qtyInBag > 0 ? (
            <div className="inline-flex items-center rounded-xl bg-[#1A3A27] text-[#F5F2E9] p-1">
              <button
                type="button"
                onClick={() => updateQty(item.id, -1)}
                className="p-1.5 hover:bg-white/15 rounded-lg"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2.5 text-xs font-bold">{qtyInBag}</span>
              <button
                type="button"
                onClick={() => updateQty(item.id, 1)}
                className="p-1.5 hover:bg-white/15 rounded-lg"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToBag(item)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1A3A27] text-[#F5F2E9] text-xs font-semibold hover:bg-[#6F873D] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add to Bag</span>
            </button>
          )
        ) : (
          <button
            type="button"
            onClick={() => jumpToContactWithSelection(item.name)}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#F5F2E9] border border-[#1A3A27]/25 text-[#1A3A27] text-xs font-semibold hover:bg-[#1A3A27] hover:text-[#F5F2E9] transition-colors"
          >
            <span>Request Quote</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </article>
  );
}
