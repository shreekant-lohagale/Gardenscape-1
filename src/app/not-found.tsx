import Link from 'next/link';
import { ArrowLeft, Compass, ShoppingBag } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="gs-grain bg-[#F5F2E9] min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full rounded-[2rem] bg-white/92 border border-[#234B35]/14 p-8 sm:p-10 text-center space-y-5 shadow-[0_24px_60px_-24px_rgba(21,46,32,0.2)]">
        <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#D5A04B]">
          Page Not Found • 404
        </p>

        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#152E20] leading-tight">
          This path isn&rsquo;t planted yet.
        </h1>

        <p className="text-sm text-[#152E20]/72 leading-relaxed">
          The page you tried to open may have moved. Head back to the homepage, explore
          our catalog, or browse our Pune projects.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <Link
            href="/"
            className="uiverse-btn-primary px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4 text-[#D5A04B]" />
            <span>Home</span>
          </Link>
          <Link
            href="/shop"
            className="uiverse-btn-outline px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Shop</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-[#F5F2E9] border border-[#234B35]/14 text-xs sm:text-sm font-semibold text-[#152E20]"
          >
            <Compass className="w-4 h-4 text-[#829B45]" />
            <span>Projects</span>
          </Link>
        </div>
      </div>
    </main>
  );
}