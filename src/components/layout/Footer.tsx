import Link from 'next/link';
import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight, Instagram } from 'lucide-react';
import { GardenscapeLogo } from '@/components/brand/GardenscapeLogo';
import { CONTACT } from '@/data/contact';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export function Footer() {
  return (
    <footer className="bg-[#1A3A27] text-[#F5F2E9] border-t border-[#D5A04B]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <GardenscapeLogo variant="horizontal" theme="dark" />
            <p className="text-sm text-[#F5F2E9]/75 max-w-md leading-relaxed">
              Where Nature Meets Innovation. Turnkey landscape design &amp; execution, curated retail &amp; wholesale plants, architectural planters, and organic growing media—all under one roof.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/8 border border-[#D5A04B]/30 text-xs font-semibold text-[#D5A04B]">
              <span>From Blueprint to Bloom</span>
              <span className="text-[#F5F2E9]/80">• Turnkey Landscaping</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#F5F2E9]/85">
              <li>
                <Link href="/#showcase" className="hover:text-[#D5A04B] transition-colors">
                  Spaces Showcase
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1 hover:text-[#D5A04B] transition-colors font-semibold"
                >
                  <span>Shop &amp; Services</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D5A04B]" />
                </Link>
              </li>
              <li>
                <Link href="/#blueprint-to-bloom" className="hover:text-[#D5A04B] transition-colors">
                  Blueprint to Bloom
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-[#D5A04B] transition-colors">
                  4-Step Process
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-[#D5A04B] transition-colors">
                  Book Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Connect */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
              Connect
            </p>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-3 text-[#F5F2E9]/90 hover:text-[#D5A04B] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#D5A04B] shrink-0" />
                <span className="truncate">{CONTACT.email}</span>
              </a>

              <div className="flex items-center justify-between gap-2">
                <a
                  href={`tel:+91${CONTACT.phone1Raw}`}
                  className="flex items-center gap-3 text-[#F5F2E9]/90 hover:text-[#D5A04B] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#A7D397] shrink-0" />
                  <span>{CONTACT.phone1Display} (Primary)</span>
                </a>
                <a
                  href={getWhatsAppUrl(
                    CONTACT.wa1,
                    'Hello Gardenscape Agritech! I would like to connect regarding a project or order.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-[#25D366]/20 text-[#6EE79A] hover:bg-[#25D366]/35 transition-colors"
                  aria-label="WhatsApp Primary Desk"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>

              <div className="flex items-center justify-between gap-2">
                <a
                  href={`tel:+91${CONTACT.phone2Raw}`}
                  className="flex items-center gap-3 text-[#F5F2E9]/90 hover:text-[#D5A04B] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F4A261] shrink-0" />
                  <span>{CONTACT.phone2Display} (Secondary)</span>
                </a>
                <a
                  href={getWhatsAppUrl(
                    CONTACT.wa2,
                    'Hello Gardenscape Agritech! I would like to connect regarding a project or order.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg bg-[#25D366]/20 text-[#6EE79A] hover:bg-[#25D366]/35 transition-colors"
                  aria-label="WhatsApp Secondary Desk"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>

              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/8 border border-white/15 text-xs font-semibold text-[#F5F2E9] hover:border-[#D5A04B] hover:text-[#D5A04B] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#D5A04B]" />
                <span>{CONTACT.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <div className="flex items-center gap-3 text-[#F5F2E9]/70 pt-1">
                <MapPin className="w-4 h-4 text-[#D5A04B] shrink-0" />
                <span>{CONTACT.location}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F5F2E9]/65">
          <p>© {new Date().getFullYear()} GARDENSCAPE AGRITECH. All rights reserved.</p>
          <p className="text-[#D5A04B] font-medium">
            Where Nature Meets Innovation — From Blueprint to Bloom.
          </p>
        </div>
      </div>
    </footer>
  );
}
