'use client';

import Link from 'next/link';
import { X, CheckCircle2, ShoppingBag, ArrowRight } from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { useCart } from '@/context/CartContext';

export function QuickViewModal() {
  const {
    quickViewItem,
    quickViewVariant,
    setQuickViewVariant,
    closeQuickView,
    addToBag,
    jumpToContactWithSelection,
  } = useCart();

  if (!quickViewItem) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#1A3A27]/60 backdrop-blur-xs"
        onClick={closeQuickView}
      />
      <div className="relative z-10 w-full max-w-2xl bg-[#FAF8F2] rounded-3xl overflow-hidden shadow-2xl border border-[#D5A04B]/30 grid grid-cols-1 md:grid-cols-2">
        <div className="h-64 md:h-auto bg-[#1A3A27]/10">
          <SafeImage
            src={quickViewItem.image}
            alt={quickViewItem.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-start justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#6F873D]">
                {quickViewItem.category}
              </span>
              <button
                type="button"
                onClick={closeQuickView}
                className="p-1.5 rounded-lg hover:bg-[#1A3A27]/10 text-[#1A3A27]"
                aria-label="Close Quick View"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-serif text-3xl font-semibold text-[#1A3A27] mt-1">
              {quickViewItem.name}
            </h3>
            <p className="text-lg font-bold text-[#C86E2D] mt-1">
              {quickViewItem.priceLabel}{' '}
              <span className="text-xs font-normal text-[#82977A]">({quickViewItem.unit})</span>
            </p>
            <p className="text-sm text-[#1A2820]/75 mt-3 leading-relaxed">
              {quickViewItem.description}
            </p>

            {/* Variant / Pack Size Selector */}
            {quickViewItem.variants && (
              <div className="mt-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#1A3A27] mb-2">
                  Select Option
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {quickViewItem.variants.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setQuickViewVariant(v)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        quickViewVariant === v
                          ? 'bg-[#1A3A27] text-[#F5F2E9] border-[#1A3A27]'
                          : 'bg-white text-[#1A3A27] border-[#82977A]/35'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Specs */}
            <ul className="mt-4 space-y-1.5 text-xs text-[#1A3A27]/85">
              {quickViewItem.specs?.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6F873D]" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            {quickViewItem.type === 'product' ? (
              <button
                type="button"
                onClick={() => {
                  addToBag(quickViewItem, quickViewVariant);
                  closeQuickView();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#1A3A27] text-[#F5F2E9] text-sm font-semibold hover:bg-[#234B35]"
              >
                <ShoppingBag className="w-4 h-4 text-[#D5A04B]" />
                <span>Add to Inquiry Bag</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  closeQuickView();
                  jumpToContactWithSelection(quickViewItem.name);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#1A3A27] text-[#F5F2E9] text-sm font-semibold hover:bg-[#234B35]"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-4 h-4 text-[#D5A04B]" />
              </button>
            )}

            <Link
              href={`/shop/${quickViewItem.slug}`}
              onClick={closeQuickView}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#1A3A27]/20 text-xs font-semibold text-[#1A3A27] hover:border-[#1A3A27] transition-colors"
            >
              <span>View Full Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
