'use client';

import { useMemo, useState } from 'react';
import { Check, Mail, MessageCircle, PackageCheck, Sparkles, Truck } from 'lucide-react';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { getGmailComposeUrl } from '@/lib/email';

const MOQ_TIERS = [
  {
    id: '50+',
    label: '50+ Units',
    subtitle: 'Boutique villas, cafes & interior styling lots',
  },
  {
    id: '250+',
    label: '250+ Units',
    subtitle: 'Gated housing societies, clubhouses & resorts',
  },
  {
    id: '1000+',
    label: '1,000+ Project Lot',
    subtitle: 'Builders, townships & corporate IT campuses',
  },
] as const;

const BULK_CATEGORIES = [
  'Specimen Palms & Focal Trees',
  'Privacy Hedges & Groundcovers',
  'Indoor Lobby & Biophilic Foliage',
  'Bulk Enriched Garden Soil (Ton / Tractor)',
  'Bulk Washed Cocopeat Blocks',
  'Bulk Organic Vermicompost & Manure',
] as const;

export function WholesaleInquiryClient() {
  const [selectedMoq, setSelectedMoq] = useState<string>('250+ Units');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    'Specimen Palms & Focal Trees',
    'Privacy Hedges & Groundcovers',
  ]);
  const [siteLocation, setSiteLocation] = useState('Pune / PCMC');

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((item) => item !== cat) : [...prev, cat]
    );
  };

  const b2bBrief = useMemo(() => {
    const cats =
      selectedCategories.length > 0 ? selectedCategories.join(', ') : 'General Wholesale Lot';
    return [
      'Hello Gardenscape Agritech! I would like to request your B2B Wholesale Nursery Rate Card & availability:',
      '',
      `• Order Scale / MOQ: ${selectedMoq}`,
      `• Bulk Categories: ${cats}`,
      `• Delivery Location: ${siteLocation || 'Pune / PCMC'}`,
      '',
      'Please share trade pricing, grading photos, and dispatch timelines.',
    ].join('\n');
  }, [selectedMoq, selectedCategories, siteLocation]);

  const waUrl = getWhatsAppUrl(CONTACT.wa1, b2bBrief);
  const gmailUrl = getGmailComposeUrl(
    CONTACT.email,
    `B2B Wholesale Nursery Rate-Card Request (${selectedMoq})`,
    b2bBrief
  );

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
      {/* Left 7 Cols: MOQ & Bulk Categories */}
      <div className="lg:col-span-7 space-y-6">
        <div className="rounded-[1.75rem] bg-white/92 border border-[#234B35]/12 p-6 sm:p-8 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
            01 / Select Order Scale (MOQ)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {MOQ_TIERS.map((tier) => {
              const active = selectedMoq === tier.label;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedMoq(tier.label)}
                  className={`text-left p-4 rounded-2xl border transition-all ${
                    active
                      ? 'bg-[#152E20] text-[#F5F2E9] border-[#152E20] shadow-md'
                      : 'bg-[#FAF8F2] text-[#152E20] border-[#234B35]/12 hover:border-[#234B35]/40'
                  }`}
                >
                  <p className="font-serif text-xl font-bold">{tier.label}</p>
                  <p
                    className={`text-xs mt-1 leading-relaxed ${
                      active ? 'text-[#F5F2E9]/72' : 'text-[#152E20]/68'
                    }`}
                  >
                    {tier.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-[1.75rem] bg-white/92 border border-[#234B35]/12 p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#82977A]">
              02 / Select Bulk Supply Categories
            </p>
            <span className="text-xs font-semibold text-[#82977A]">
              {selectedCategories.length} selected
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {BULK_CATEGORIES.map((cat) => {
              const checked = selectedCategories.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`text-left p-3.5 rounded-2xl border transition-all flex items-center gap-3 ${
                    checked
                      ? 'bg-[#234B35]/6 border-[#234B35]'
                      : 'bg-[#FAF8F2] border-[#234B35]/12 hover:border-[#234B35]/35'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border ${
                      checked
                        ? 'bg-[#234B35] border-[#234B35] text-[#D5A04B]'
                        : 'bg-white border-[#234B35]/25'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5" />}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#152E20]">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <label
              htmlFor="b2b-site-location"
              className="block text-[11px] font-bold uppercase tracking-[0.16em] text-[#82977A] mb-2"
            >
              03 / Delivery Location
            </label>
            <input
              id="b2b-site-location"
              type="text"
              value={siteLocation}
              onChange={(e) => setSiteLocation(e.target.value)}
              placeholder="e.g. Hinjawadi Phase 2, Baner, Lonavala..."
              className="w-full px-4 py-3 rounded-xl bg-[#FAF8F2] border border-[#234B35]/16 text-sm font-medium text-[#152E20] focus:outline-none focus:border-[#234B35]"
            />
          </div>
        </div>
      </div>

      {/* Right 5 Cols: B2B Dispatch Card */}
      <div className="lg:col-span-5 lg:sticky lg:top-24">
        <div className="uiverse-card-dark rounded-[2rem] p-6 sm:p-8 text-[#F5F2E9] space-y-6 shadow-2xl">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D5A04B]/16 border border-[#D5A04B]/40 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>B2B Trade Rate-Card Request</span>
            </span>
            <h2 className="font-serif text-3xl font-semibold leading-tight">
              Direct Nursery Dispatch
            </h2>
          </div>

          <div className="rounded-2xl bg-[#F5F2E9]/[0.05] border border-[#F5F2E9]/12 p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#F5F2E9]/65">Order Tier</span>
              <span className="font-semibold text-[#D5A04B]">{selectedMoq}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#F5F2E9]/65">Location</span>
              <span className="font-semibold text-[#F5F2E9]">{siteLocation || 'Pune'}</span>
            </div>
            <div className="pt-2 border-t border-[#F5F2E9]/10">
              <span className="text-[#F5F2E9]/65 block mb-1">Selected Lots:</span>
              <p className="text-[#F5F2E9]/90 leading-relaxed">
                {selectedCategories.length > 0
                  ? selectedCategories.join(' • ')
                  : 'General Wholesale Inquiry'}
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="uiverse-btn-whatsapp w-full py-3.5 px-5 rounded-xl text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Request B2B Quote on WhatsApp</span>
            </a>
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] border border-[#F5F2E9]/20 text-xs sm:text-sm font-semibold text-[#F5F2E9] transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Email BOQ to {CONTACT.email}</span>
            </a>
          </div>

          <div className="pt-4 border-t border-[#F5F2E9]/12 grid grid-cols-2 gap-3 text-[11px] text-[#F5F2E9]/72">
            <div className="flex items-center gap-2">
              <PackageCheck className="w-4 h-4 text-[#829B45] shrink-0" />
              <span>Uniform Healthy Grading</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#D5A04B] shrink-0" />
              <span>Dedicated Site Transport</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
