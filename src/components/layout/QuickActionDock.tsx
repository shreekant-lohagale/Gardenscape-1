'use client';

import { useState } from 'react';
import { MessageCircle, Phone, ShoppingBag, Instagram } from 'lucide-react';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { useCart } from '@/context/CartContext';

export function QuickActionDock() {
  const [waDockOpen, setWaDockOpen] = useState(false);
  const { cartCount, setCartOpen } = useCart();

  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2">
      {waDockOpen && (
        <div className="bg-[#FAF8F2] border border-[#1A3A27]/20 rounded-2xl p-3 shadow-2xl w-64 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6F873D] px-1">
            Chat on WhatsApp
          </p>
          <a
            href={getWhatsAppUrl(
              CONTACT.wa1,
              'Hello Gardenscape Agritech! I would like to discuss a project or plant order.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#1E8E4A] text-white text-xs font-semibold hover:bg-[#16733B]"
          >
            <span>Primary: {CONTACT.phone1Display}</span>
            <MessageCircle className="w-4 h-4" />
          </a>
          <a
            href={getWhatsAppUrl(
              CONTACT.wa2,
              'Hello Gardenscape Agritech! I would like to discuss a project or plant order.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#1A3A27] text-[#F5F2E9] text-xs font-semibold hover:bg-[#234B35]"
          >
            <span>Secondary: {CONTACT.phone2Display}</span>
            <MessageCircle className="w-4 h-4 text-[#D5A04B]" />
          </a>
        </div>
      )}

      <div className="flex items-center gap-2 bg-[#1A3A27]/95 backdrop-blur-md text-[#F5F2E9] border border-[#D5A04B]/40 rounded-full px-3.5 py-2 shadow-2xl">
        <button
          type="button"
          onClick={() => setWaDockOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6EE79A] hover:text-white transition-colors pr-2.5 border-r border-white/15"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </button>
        <a
          href={CONTACT.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-xs font-semibold hover:text-[#D5A04B] transition-colors pr-2 border-r border-white/15"
          aria-label="Instagram"
          title={CONTACT.instagramHandle}
        >
          <Instagram className="w-3.5 h-3.5 text-[#D5A04B]" />
        </a>
        <a
          href={`tel:+91${CONTACT.phone1Raw}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-[#D5A04B] transition-colors pr-2 border-r border-white/15"
          title={`Call ${CONTACT.phone1Display}`}
        >
          <Phone className="w-3.5 h-3.5 text-[#D5A04B]" />
          <span className="hidden sm:inline">{CONTACT.phone1Raw}</span>
        </a>
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="inline-flex items-center gap-1 text-xs font-semibold hover:text-[#D5A04B] transition-colors pl-0.5"
          title="Open Inquiry Bag"
        >
          <ShoppingBag className="w-3.5 h-3.5 text-[#D5A04B]" />
          <span>{cartCount}</span>
        </button>
      </div>
    </div>
  );
}
