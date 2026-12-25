'use client';

import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { CONTACT } from '@/data/contact';
import { buildWhatsAppMessage, getWhatsAppUrl } from '@/lib/whatsapp';
import { useCart } from '@/context/CartContext';

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cartItems,
    cartCount,
    updateQty,
    removeFromBag,
    clientType,
    selectedOfferings,
    proceedBagToInquiry,
    showToast,
  } = useCart();

  if (!cartOpen) return null;

  const openDirectBagWhatsApp = (phoneDigits: string, label: string) => {
    const bagMessage = buildWhatsAppMessage(
      {
        name: 'Direct Inquiry Bag Customer',
        phone: 'Will share on chat',
        email: '',
        city: '',
        notes: 'Sent directly from the Gardenscape Agritech Inquiry Bag.',
      },
      clientType,
      selectedOfferings,
      cartItems
    );
    window.open(getWhatsAppUrl(phoneDigits, bagMessage), '_blank', 'noopener,noreferrer');
    showToast(`Opening WhatsApp (${label})`);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#1A3A27]/55 backdrop-blur-xs"
        onClick={() => setCartOpen(false)}
      />
      <aside className="relative z-10 w-full max-w-md bg-[#F5F2E9] h-full shadow-2xl flex flex-col">
        <div className="p-6 bg-white border-b border-[#82977A]/25 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#1A3A27]" />
            <h3 className="font-serif text-2xl font-semibold text-[#1A3A27]">Inquiry Bag</h3>
            <span className="px-2 py-0.5 rounded-full bg-[#1A3A27]/10 text-[#1A3A27] text-xs font-bold">
              {cartCount}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="p-2 rounded-xl hover:bg-[#F5F2E9] text-[#1A3A27]"
            aria-label="Close Bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-2.5 bg-[#D5A04B]/15 border-b border-[#D5A04B]/30 text-xs font-semibold text-[#1A3A27] flex items-center justify-between">
          <span>Quote-Only • Bulk &amp; Retail</span>
          <span className="text-[#C86E2D] uppercase text-[10px] font-bold">Custom Quote</span>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-14 space-y-3">
              <ShoppingBag className="w-10 h-10 text-[#82977A] mx-auto opacity-60" />
              <p className="font-serif text-2xl font-semibold text-[#1A3A27]">Your bag is empty</p>
              <p className="text-sm text-[#1A2820]/70">
                Add plants, ceramic pots, or organic growing media to request a custom quote.
              </p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={`${item.id}-${item.variant}`}
                className="bg-white rounded-2xl border border-[#82977A]/25 p-3.5 flex items-center gap-3.5"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#1A3A27]/10">
                  <SafeImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif text-base font-semibold text-[#1A3A27] truncate">
                    {item.name}
                  </h4>
                  <p className="text-[11px] text-[#82977A]">{item.variant}</p>
                  <p className="text-xs font-semibold text-[#6F873D] mt-0.5">
                    Price on Request
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="inline-flex items-center rounded-lg border border-[#82977A]/35 bg-[#F5F2E9]">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, -1, item.variant)}
                      className="p-1.5 text-[#1A3A27]"
                      aria-label="Decrease"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-2 text-xs font-bold">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, 1, item.variant)}
                      className="p-1.5 text-[#1A3A27]"
                      aria-label="Increase"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromBag(item.id, item.variant)}
                    className="p-1.5 text-[#82977A] hover:text-red-600"
                    aria-label="Remove"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-6 bg-white border-t border-[#82977A]/25 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#1A2820]/80">Total Selected Items</span>
              <span className="font-serif text-2xl font-bold text-[#1A3A27]">{cartCount}</span>
            </div>
            <p className="text-[11px] text-[#82977A]">
              Pricing &amp; bulk trade discounts will be shared on WhatsApp or Email.
            </p>
            <button
              type="button"
              onClick={proceedBagToInquiry}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#1A3A27] text-[#F5F2E9] text-sm font-semibold hover:bg-[#234B35] shadow-md"
            >
              <span>Fill Details &amp; Send via WhatsApp</span>
              <ArrowRight className="w-4 h-4 text-[#D5A04B]" />
            </button>
            <div className="grid grid-cols-1 gap-2 pt-1">
              <button
                type="button"
                onClick={() => openDirectBagWhatsApp(CONTACT.wa1, CONTACT.phone1Display)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E8E4A] text-white text-xs font-semibold hover:bg-[#16733B]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Request Quote via WhatsApp ({CONTACT.phone1Display})</span>
              </button>
              <button
                type="button"
                onClick={() => openDirectBagWhatsApp(CONTACT.wa2, CONTACT.phone2Display)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F2E9] border border-[#1E8E4A]/40 text-[#15803D] text-xs font-semibold hover:bg-[#1E8E4A] hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Request Quote via WhatsApp ({CONTACT.phone2Display})</span>
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
