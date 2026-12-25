'use client';

import { CheckCircle2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export function Toast() {
  const { toastMsg } = useCart();

  if (!toastMsg) return null;

  return (
    <div className="fixed bottom-16 right-4 z-50 bg-[#1A3A27] text-[#F5F2E9] px-4 py-2.5 rounded-xl shadow-xl border border-[#D5A04B]/40 flex items-center gap-2 text-xs sm:text-sm font-medium">
      <CheckCircle2 className="w-4 h-4 text-[#D5A04B]" />
      <span>{toastMsg}</span>
    </div>
  );
}
