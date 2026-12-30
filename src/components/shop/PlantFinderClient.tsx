'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Leaf,
  Mail,
  MessageCircle,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Sun,
} from 'lucide-react';
import { getCatalogItemBySlug } from '@/data/catalog';
import { CONTACT } from '@/data/contact';
import { useCart } from '@/context/CartContext';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { getGmailComposeUrl } from '@/lib/email';
import type { CatalogItem } from '@/types';

type SpaceId = 'balcony' | 'indoor-lobby' | 'villa-lawn' | 'cafe-rooftop';
type LightId = 'low-ac' | 'partial-shade' | 'full-pune-sun';
type StyleId = 'minimal-ceramic' | 'statement-frp' | 'bulk-commercial';

const SPACES: { id: SpaceId; label: string; note: string }[] = [
  { id: 'balcony', label: 'Balcony / Terrace', note: 'Compact containers & lightweight potting mix' },
  { id: 'indoor-lobby', label: 'Indoor / Office Lobby', note: 'AC-tolerant foliage & refined ceramic vessels' },
  { id: 'villa-lawn', label: 'Villa Lawn / Courtyard', note: 'Layered palms, shrubs & organic ground beds' },
  { id: 'cafe-rooftop', label: 'Cafe / Hotel Patio', note: 'Privacy screening & statement dining planters' },
];

const LIGHT_LEVELS: { id: LightId; label: string; note: string }[] = [
  { id: 'low-ac', label: 'Low Light / AC Indoor', note: 'Indirect window light or air-conditioned interiors' },
  { id: 'partial-shade', label: 'Morning Sun / Partial Shade', note: '2–4 hours of gentle eastern or filtered light' },
  { id: 'full-pune-sun', label: 'Full Pune Sun (5+ hrs)', note: 'Open west/south exposures & terrace heat' },
];

const VESSEL_STYLES: { id: StyleId; label: string; note: string }[] = [
  { id: 'minimal-ceramic', label: 'Minimal Ceramic & Terracotta', note: 'Warm ivory, matte forest & handcrafted clay' },
  { id: 'statement-frp', label: 'Architectural FRP / Stone', note: 'All-weather lightweight troughs & tall cylinders' },
  { id: 'bulk-commercial', label: 'Bulk Project / Wholesale Lot', note: 'Direct nursery volume pricing (50+ units)' },
];

export function PlantFinderClient() {
  const { addToBag, setCartOpen, showToast } = useCart();
  const [space, setSpace] = useState<SpaceId>('balcony');
  const [light, setLight] = useState<LightId>('partial-shade');
  const [style, setStyle] = useState<StyleId>('minimal-ceramic');

  const recommendation = useMemo(() => {
    const plantSlug =
      style === 'bulk-commercial' ? 'wholesale-plants' : 'indoor-outdoor-plants';
    const planterSlug =
      style === 'minimal-ceramic' ? 'designer-pots' : 'statement-planters';
    const mediaSlug =
      space === 'balcony' || space === 'cafe-rooftop'
        ? 'washed-cocopeat-blocks'
        : space === 'villa-lawn'
          ? 'organic-manure-compost'
          : 'enriched-garden-soil';

    const plantListByLight: Record<LightId, string[]> = {
      'low-ac': ['ZZ Plant', 'Sansevieria (Snake Plant)', 'Aglaonema Silver Bay', 'Peace Lily'],
      'partial-shade': ['Areca Palm', 'Monstera Deliciosa', 'Raphis Palm', 'Philodendron Xanadu'],
      'full-pune-sun': ['Foxtail / Bismarck Palm', 'Bougainvillea', 'Plumeria', 'Ficus Panda & Ixora'],
    };

    const items = [plantSlug, planterSlug, mediaSlug]
      .map((slug) => getCatalogItemBySlug(slug))
      .filter((item): item is CatalogItem => Boolean(item));

    const bundleTitle =
      space === 'cafe-rooftop'
        ? 'Hospitality Terrace & Dining Bundle'
        : space === 'indoor-lobby'
          ? 'Biophilic Indoor & Lobby Bundle'
          : space === 'villa-lawn'
            ? 'Villa Courtyard Revival Bundle'
            : 'Pune Balcony Sanctuary Bundle';

    return {
      bundleTitle,
      suggestedSpecies: plantListByLight[light],
      items,
    };
  }, [space, light, style]);

  const spaceLabel = SPACES.find((s) => s.id === space)?.label ?? '';
  const lightLabel = LIGHT_LEVELS.find((l) => l.id === light)?.label ?? '';
  const styleLabel = VESSEL_STYLES.find((st) => st.id === style)?.label ?? '';

  const bundleBrief = [
    `Hello Gardenscape Agritech! I used your Plant & Planter Finder and would like pricing for the "${recommendation.bundleTitle}":`,
    '',
    `• Space: ${spaceLabel}`,
    `• Sunlight: ${lightLabel}`,
    `• Vessel Preference: ${styleLabel}`,
    `• Matched Catalog Items: ${recommendation.items.map((i) => i.name).join(', ')}`,
    `• Suggested Species: ${recommendation.suggestedSpecies.join(', ')}`,
    '',
    'Please share availability and a quote for Pune delivery.',
  ].join('\n');

  const waUrl = getWhatsAppUrl(CONTACT.wa1, bundleBrief);
  const gmailUrl = getGmailComposeUrl(
    CONTACT.email,
    `Plant & Planter Bundle Quote — ${recommendation.bundleTitle}`,
    bundleBrief
  );

  const handleReset = () => {
    setSpace('balcony');
    setLight('partial-shade');
    setStyle('minimal-ceramic');
  };

  const handleAddFullBundleToBag = () => {
    let addedCount = 0;
    recommendation.items.forEach((item) => {
      if (item.type === 'product') {
        addToBag(item, item.variants?.[0] || item.unit, 1);
        addedCount += 1;
      }
    });
    if (addedCount > 0) {
      showToast(`Added ${addedCount}-Item Bundle to Quote Bag`);
      setCartOpen(true);
    }
  };

  return (
    <main className="gs-grain bg-[#F5F2E9] min-h-screen pt-8 pb-20 sm:pt-12 sm:pb-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#829B45] transition-transform duration-300 group-hover:-translate-x-0.5" />
            <span>Back to Shop</span>
          </Link>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/85 border border-[#234B35]/14 text-xs font-semibold text-[#234B35] hover:bg-[#234B35] hover:text-[#F5F2E9] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Selections</span>
          </button>
        </div>

        {/* Header */}
        <div className="max-w-2xl space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#234B35]/8 border border-[#234B35]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#234B35]">
            <Sparkles className="w-3.5 h-3.5 text-[#D5A04B]" />
            <span>3-Step Botanical Matcher</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#152E20] leading-[1.04]">
            Find Your Ideal{' '}
            <span className="italic font-medium gs-text-shimmer pr-1">Plant &amp; Planter Pair</span>
          </h1>
          <p className="text-sm sm:text-base text-[#152E20]/74 leading-relaxed">
            Match your space, Pune sunlight exposure, and vessel aesthetic to get a curated
            plant, planter, and organic growing-media bundle ready for instant quoting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* LEFT 7 COLS — 3 STEPS */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1 */}
            <section className="rounded-[1.75rem] bg-white/90 border border-[#234B35]/12 p-5 sm:p-7 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                01 / Where Are You Planting?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SPACES.map((opt) => {
                  const active = opt.id === space;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSpace(opt.id)}
                      className={`text-left p-4 rounded-2xl border transition-all ${
                        active
                          ? 'bg-[#152E20] text-[#F5F2E9] border-[#152E20] shadow-md'
                          : 'bg-[#FAF8F2] text-[#152E20] border-[#234B35]/12 hover:border-[#234B35]/40'
                      }`}
                    >
                      <p className="text-sm font-bold">{opt.label}</p>
                      <p
                        className={`text-xs mt-1 ${
                          active ? 'text-[#F5F2E9]/72' : 'text-[#152E20]/65'
                        }`}
                      >
                        {opt.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 2 */}
            <section className="rounded-[1.75rem] bg-white/90 border border-[#234B35]/12 p-5 sm:p-7 space-y-4">
              <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                <Sun className="w-3.5 h-3.5 text-[#D5A04B]" />
                <span>02 / Sunlight &amp; Microclimate</span>
              </p>
              <div className="grid grid-cols-1 gap-3">
                {LIGHT_LEVELS.map((opt) => {
                  const active = opt.id === light;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setLight(opt.id)}
                      className={`text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                        active
                          ? 'bg-[#FAF8F2] border-[#234B35] ring-2 ring-[#829B45]/35'
                          : 'bg-white border-[#234B35]/12 hover:border-[#234B35]/35'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold text-[#152E20]">{opt.label}</p>
                        <p className="text-xs text-[#152E20]/68 mt-0.5">{opt.note}</p>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                          active
                            ? 'bg-[#234B35] border-[#234B35] text-[#D5A04B]'
                            : 'border-[#234B35]/25'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 3 */}
            <section className="rounded-[1.75rem] bg-white/90 border border-[#234B35]/12 p-5 sm:p-7 space-y-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
                03 / Vessel Aesthetic &amp; Order Scale
              </p>
              <div className="grid grid-cols-1 gap-3">
                {VESSEL_STYLES.map((opt) => {
                  const active = opt.id === style;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStyle(opt.id)}
                      className={`text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                        active
                          ? 'bg-[#FAF8F2] border-[#234B35] ring-2 ring-[#829B45]/35'
                          : 'bg-white border-[#234B35]/12 hover:border-[#234B35]/35'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold text-[#152E20]">{opt.label}</p>
                        <p className="text-xs text-[#152E20]/68 mt-0.5">{opt.note}</p>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                          active
                            ? 'bg-[#234B35] border-[#234B35] text-[#D5A04B]'
                            : 'border-[#234B35]/25'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* RIGHT 5 COLS — LIVE CURATED BUNDLE RESULT */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <motion.div
              key={`${space}-${light}-${style}`}
              initial={{ opacity: 0.85, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="uiverse-card-dark rounded-[2rem] p-6 sm:p-8 text-[#F5F2E9] space-y-6 shadow-2xl"
            >
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D5A04B]/18 border border-[#D5A04B]/40 text-[10px] font-bold uppercase tracking-[0.18em] text-[#D5A04B]">
                  <Leaf className="w-3.5 h-3.5" />
                  <span>Your Curated 3-Part Bundle</span>
                </span>
                <h2 className="font-serif text-3xl font-semibold leading-tight">
                  {recommendation.bundleTitle}
                </h2>
              </div>

              {/* Matched Real Catalog Items */}
              <div className="space-y-3">
                {recommendation.items.map((item, idx) => (
                  <Link
                    key={item.id}
                    href={`/shop/${item.slug}`}
                    className="group flex items-center gap-3.5 p-3 rounded-2xl bg-[#F5F2E9]/[0.06] hover:bg-[#F5F2E9]/[0.12] border border-[#F5F2E9]/12 transition-colors"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0 bg-[#152E20]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#D5A04B]">
                        0{idx + 1} • {item.category}
                      </p>
                      <p className="text-sm font-bold text-[#F5F2E9] truncate">{item.name}</p>
                      <p className="text-[11px] text-[#F5F2E9]/68 truncate">{item.unit}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#D5A04B] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                ))}
              </div>

              {/* Suggested Species for Chosen Sunlight */}
              <div className="pt-2 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5F2E9]/60">
                  Best Acclimatized Species for {lightLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {recommendation.suggestedSpecies.map((sp) => (
                    <span
                      key={sp}
                      className="px-2.5 py-1 rounded-lg bg-[#829B45]/20 border border-[#829B45]/35 text-[11px] font-semibold text-[#D9F0B2]"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleAddFullBundleToBag}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#D5A04B] hover:bg-[#e1ae5a] text-[#152E20] text-sm font-bold transition-colors shadow-md"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add 3-Item Bundle to Quote Bag</span>
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uiverse-btn-whatsapp w-full py-3.5 px-5 rounded-xl text-sm font-semibold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Request Bundle Quote on WhatsApp</span>
                </a>
                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] border border-[#F5F2E9]/18 text-xs sm:text-sm font-semibold text-[#F5F2E9] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email This Bundle</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
