'use client';

import { useState, type FormEvent } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  MessageCircle,
  ShoppingBag,
  ArrowRight,
  ExternalLink,
  Instagram,
} from 'lucide-react';
import { CATALOG_ITEMS } from '@/data/catalog';
import { CONTACT, WA_RECIPIENT_OPTIONS } from '@/data/contact';
import { getGmailComposeUrl, getMailtoUrl } from '@/lib/email';
import { buildWhatsAppMessage, getWhatsAppUrl } from '@/lib/whatsapp';
import { useCart } from '@/context/CartContext';
import type { InquiryFormData, WhatsAppRecipient } from '@/types';

export function ContactHubSection() {
  const {
    cartItems,
    cartCount,
    clearBag,
    setCartOpen,
    clientType,
    setClientType,
    selectedOfferings,
    toggleOfferingChip,
    showToast,
  } = useCart();

  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    phone: '',
    email: '',
    city: '',
    notes: '',
  });
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [submittedSubject, setSubmittedSubject] = useState('');
  const [copiedKey, setCopiedKey] = useState('');
  const [waRecipient, setWaRecipient] = useState<WhatsAppRecipient>('primary');
  const [openedWaNumbers, setOpenedWaNumbers] = useState<string[]>([]);

  const handleCopy = (text: string, key: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedKey(key);
    showToast(key === 'waSummary' ? 'Copied summary text' : `Copied ${text}`);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const launchWhatsAppDesk = (phoneDigits: string, label: string, messageText: string) => {
    const url = getWhatsAppUrl(phoneDigits, messageText);
    window.open(url, '_blank', 'noopener,noreferrer');
    setOpenedWaNumbers((prev) => (prev.includes(phoneDigits) ? prev : [...prev, phoneDigits]));
    showToast(`Opened WhatsApp for ${label}`);
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormError('Please enter your Name and Phone Number so we can get back to you.');
      return;
    }
    setFormError('');

    const messageSnapshot = buildWhatsAppMessage(
      formData,
      clientType,
      selectedOfferings,
      cartItems
    );
    const subjectSnapshot = `Gardenscape Agritech Inquiry — ${clientType} (${
      formData.name.trim() || 'New Client'
    })`;

    setSubmittedMessage(messageSnapshot);
    setSubmittedSubject(subjectSnapshot);
    setOpenedWaNumbers([]);
    setFormSubmitted(true);

    if (waRecipient === 'secondary') {
      launchWhatsAppDesk(CONTACT.wa2, CONTACT.phone2Display, messageSnapshot);
    } else {
      launchWhatsAppDesk(CONTACT.wa1, CONTACT.phone1Display, messageSnapshot);
    }

    clearBag();
  };

  const gmailHref = getGmailComposeUrl(CONTACT.email, submittedSubject, submittedMessage);
  const mailtoHref = getMailtoUrl(CONTACT.email, submittedSubject, submittedMessage);

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#FAF8F2] border-t border-[#82977A]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT: Prominent Deep Forest Green Direct Contact Panel */}
          <div className="lg:col-span-5 bg-[#1A3A27] text-[#F5F2E9] rounded-3xl p-7 sm:p-10 space-y-7 shadow-xl">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#D5A04B] mb-2">
                Direct Contact Hub
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
                Let’s Grow Something Timeless Together
              </h2>
              <p className="mt-3 text-sm text-[#F5F2E9]/75 leading-relaxed">
                Reach us directly by phone or email for site consultations, bulk wholesale plant pricing, or custom landscape projects.
              </p>
            </div>

            {/* Impossible-to-Miss Contact Cards (Email + Both Phone Numbers) */}
            <div className="space-y-3.5">
              {/* Email Card */}
              <div className="p-4 rounded-2xl bg-white/8 border border-white/15 flex items-center justify-between gap-3">
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3.5 min-w-0 group">
                  <div className="w-10 h-10 rounded-xl bg-[#D5A04B]/20 text-[#D5A04B] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D5A04B]">
                      Email Us
                    </p>
                    <p className="text-sm font-semibold text-white truncate group-hover:underline">
                      {CONTACT.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT.email, 'email')}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#F5F2E9] shrink-0"
                  aria-label="Copy Email"
                >
                  {copiedKey === 'email' ? (
                    <Check className="w-4 h-4 text-[#D5A04B]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Primary Phone Card */}
              <div className="p-4 rounded-2xl bg-white/8 border border-white/15 flex items-center justify-between gap-3">
                <a href={`tel:+91${CONTACT.phone1Raw}`} className="flex items-center gap-3.5 group">
                  <div className="w-10 h-10 rounded-xl bg-[#6F873D]/25 text-[#A7D397] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A7D397]">
                      Primary Desk
                    </p>
                    <p className="text-sm font-semibold text-white group-hover:underline">
                      {CONTACT.phone1Display}
                    </p>
                  </div>
                </a>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={getWhatsAppUrl(
                      CONTACT.wa1,
                      'Hello Gardenscape Agritech! I would like to inquire about landscaping / plants.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366]/35 text-[#6EE79A]"
                    aria-label="WhatsApp Primary Desk"
                    title="Chat on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT.phone1Raw, 'phone1')}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#F5F2E9]"
                    aria-label="Copy Primary Phone"
                  >
                    {copiedKey === 'phone1' ? (
                      <Check className="w-4 h-4 text-[#D5A04B]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Secondary Phone Card */}
              <div className="p-4 rounded-2xl bg-white/8 border border-white/15 flex items-center justify-between gap-3">
                <a href={`tel:+91${CONTACT.phone2Raw}`} className="flex items-center gap-3.5 group">
                  <div className="w-10 h-10 rounded-xl bg-[#C86E2D]/25 text-[#F4A261] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F4A261]">
                      Secondary Desk
                    </p>
                    <p className="text-sm font-semibold text-white group-hover:underline">
                      {CONTACT.phone2Display}
                    </p>
                  </div>
                </a>
                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={getWhatsAppUrl(
                      CONTACT.wa2,
                      'Hello Gardenscape Agritech! I would like to inquire about landscaping / plants.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-[#25D366]/20 hover:bg-[#25D366]/35 text-[#6EE79A]"
                    aria-label="WhatsApp Secondary Desk"
                    title="Chat on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(CONTACT.phone2Raw, 'phone2')}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#F5F2E9]"
                    aria-label="Copy Secondary Phone"
                  >
                    {copiedKey === 'phone2' ? (
                      <Check className="w-4 h-4 text-[#D5A04B]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Instagram Card */}
              <div className="p-4 rounded-2xl bg-white/8 border border-white/15 flex items-center justify-between gap-3">
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#D5A04B]/20 text-[#D5A04B] flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D5A04B]">
                      Instagram
                    </p>
                    <p className="text-sm font-semibold text-white truncate group-hover:underline">
                      {CONTACT.instagramHandle}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT.instagramHandle, 'instagram')}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-[#F5F2E9] shrink-0"
                  aria-label="Copy Instagram Handle"
                >
                  {copiedKey === 'instagram' ? (
                    <Check className="w-4 h-4 text-[#D5A04B]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-white/15 flex items-center gap-2.5 text-xs text-[#F5F2E9]/70">
              <MapPin className="w-4 h-4 text-[#D5A04B] shrink-0" />
              <span>Serving Residential, Commercial &amp; Resort Projects Across India</span>
            </div>
          </div>

          {/* RIGHT: Interactive Quote & Pre-Order Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#82977A]/30 p-6 sm:p-10 shadow-sm">
            {formSubmitted ? (
              <div className="space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#25D366]/15 text-[#15803D] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A3A27]">
                        WhatsApp Dispatch Ready
                      </h3>
                      <p className="text-xs sm:text-sm text-[#1A2820]/70">
                        Send your formatted quote request to either or both Gardenscape Agritech desks below.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Prominent One-Click WhatsApp Buttons for Both Numbers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      launchWhatsAppDesk(CONTACT.wa1, CONTACT.phone1Display, submittedMessage)
                    }
                    className="flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl bg-[#1E8E4A] hover:bg-[#16733B] text-white text-left transition-colors shadow-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <MessageCircle className="w-5 h-5 shrink-0" />
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-white/80">
                          Primary Desk
                        </p>
                        <p className="text-sm font-bold">{CONTACT.phone1Display}</p>
                      </div>
                    </div>
                    {openedWaNumbers.includes(CONTACT.wa1) && (
                      <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold">
                        Opened ✓
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      launchWhatsAppDesk(CONTACT.wa2, CONTACT.phone2Display, submittedMessage)
                    }
                    className={`flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl text-white text-left transition-colors shadow-sm ${
                      waRecipient === 'both' && !openedWaNumbers.includes(CONTACT.wa2)
                        ? 'bg-[#15803D] ring-2 ring-[#D5A04B] ring-offset-2'
                        : 'bg-[#1E8E4A] hover:bg-[#16733B]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <MessageCircle className="w-5 h-5 shrink-0" />
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-white/80">
                          Secondary Desk
                        </p>
                        <p className="text-sm font-bold">{CONTACT.phone2Display}</p>
                      </div>
                    </div>
                    {openedWaNumbers.includes(CONTACT.wa2) ? (
                      <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-bold">
                        Opened ✓
                      </span>
                    ) : waRecipient === 'both' ? (
                      <span className="px-2 py-0.5 rounded-full bg-[#D5A04B] text-[#1A3A27] text-[10px] font-bold">
                        Send 2nd →
                      </span>
                    ) : null}
                  </button>
                </div>

                {/* Live Preview of Exact Snapshotted WhatsApp Message */}
                <div className="rounded-2xl bg-[#F5F2E9] border border-[#82977A]/30 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1A3A27]">
                      Message Preview
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(submittedMessage, 'waSummary')}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-[#1A3A27]/15 text-xs font-semibold text-[#1A3A27] hover:border-[#1A3A27]"
                    >
                      {copiedKey === 'waSummary' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#15803D]" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Summary Text</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs text-[#1A2820]/85 leading-relaxed max-h-52 overflow-y-auto">
                    {submittedMessage}
                  </pre>
                </div>

                {/* Gmail Web Compose + Mailto Fallback & Edit Inquiry */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                    <a
                      href={gmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F5F2E9] border border-[#1A3A27]/20 text-xs sm:text-sm font-semibold text-[#1A3A27] hover:border-[#1A3A27]"
                    >
                      <Mail className="w-4 h-4 text-[#C86E2D]" />
                      <span>Also Send via Email ({CONTACT.email})</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#82977A]" />
                    </a>
                    <a
                      href={mailtoHref}
                      className="text-center sm:text-left text-xs font-semibold text-[#6F873D] hover:text-[#1A3A27] underline underline-offset-2"
                    >
                      Use default mail app
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="px-5 py-3 rounded-xl border border-[#82977A]/40 text-xs sm:text-sm font-semibold text-[#1A3A27] hover:bg-[#F5F2E9]"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6" noValidate>
                <div>
                  <h3 className="font-serif text-3xl font-semibold text-[#1A3A27]">
                    Project Quote &amp; Inquiry Request
                  </h3>
                  <p className="text-xs sm:text-sm text-[#82977A] mt-1">
                    Fill in your details below to dispatch your inquiry &amp; Inquiry Bag directly to our WhatsApp desks.
                  </p>
                </div>

                {/* Attached Inquiry Bag Summary Banner (if bag has items) */}
                {cartItems.length > 0 && (
                  <div className="p-4 rounded-2xl bg-[#F5F2E9] border border-[#D5A04B]/45 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-[#1A3A27] text-[#D5A04B] flex items-center justify-center shrink-0">
                        <ShoppingBag className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#1A3A27]">
                          {cartCount} Bag {cartCount === 1 ? 'Item' : 'Items'} Attached • Pricing shared on quote
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCartOpen(true)}
                      className="text-xs font-bold text-[#1A3A27] underline hover:text-[#C86E2D]"
                    >
                      Edit Bag
                    </button>
                  </div>
                )}

                {/* Client Type Selector */}
                <div>
                  <label className="block text-xs font-bold tracking-[0.16em] uppercase text-[#1A3A27] mb-2.5">
                    1. I am a...
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      'Homeowner',
                      'Architect / Builder',
                      'Resort / Hospitality',
                      'Corporate / Bulk Nursery',
                    ].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setClientType(type)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                          clientType === type
                            ? 'bg-[#1A3A27] text-[#F5F2E9] border-[#1A3A27]'
                            : 'bg-[#F5F2E9] text-[#1A3A27] border-[#82977A]/30 hover:border-[#1A3A27]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Service / Product Interest Chips */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-bold tracking-[0.16em] uppercase text-[#1A3A27]">
                      2. Services or Supplies Needed
                    </label>
                    <span className="text-xs font-medium text-[#82977A]">
                      {selectedOfferings.length} selected
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {CATALOG_ITEMS.map((item) => {
                      const active = selectedOfferings.includes(item.name);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleOfferingChip(item.name)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                            active
                              ? 'bg-[#6F873D] text-white border-[#6F873D]'
                              : 'bg-[#F5F2E9] text-[#1A3A27] border-[#82977A]/30 hover:border-[#1A3A27]'
                          }`}
                        >
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3A27]/80 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E9] border border-[#82977A]/35 text-sm focus:outline-none focus:border-[#1A3A27]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3A27]/80 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E9] border border-[#82977A]/35 text-sm focus:outline-none focus:border-[#1A3A27]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3A27]/80 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E9] border border-[#82977A]/35 text-sm focus:outline-none focus:border-[#1A3A27]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3A27]/80 mb-1.5">
                      City / Site Location
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g., Pune, Maharashtra"
                      className="w-full px-4 py-3 rounded-xl bg-[#F5F2E9] border border-[#82977A]/35 text-sm focus:outline-none focus:border-[#1A3A27]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A3A27]/80 mb-1.5">
                    Additional Project Notes
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Share approximate area, plant quantities, or timeline..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F5F2E9] border border-[#82977A]/35 text-sm focus:outline-none focus:border-[#1A3A27]"
                  />
                </div>

                {/* WhatsApp Recipient Selector */}
                <div className="p-4 rounded-2xl bg-[#F5F2E9] border border-[#82977A]/30 space-y-2.5">
                  <label className="block text-xs font-bold tracking-[0.16em] uppercase text-[#1A3A27]">
                    3. Send Inquiry to WhatsApp
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {WA_RECIPIENT_OPTIONS.map((opt) => {
                      const active = waRecipient === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setWaRecipient(opt.id)}
                          className={`p-3 rounded-xl border text-left transition-all ${
                            active
                              ? 'bg-[#1A3A27] text-[#F5F2E9] border-[#1A3A27] shadow-sm'
                              : 'bg-white text-[#1A3A27] border-[#82977A]/30 hover:border-[#1A3A27]'
                          }`}
                        >
                          <p className="text-xs font-bold">{opt.title}</p>
                          <p
                            className={`text-[11px] mt-0.5 ${
                              active ? 'text-[#D5A04B]' : 'text-[#82977A]'
                            }`}
                          >
                            {opt.sub}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {formError && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700 font-medium">
                    {formError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#1E8E4A] text-white font-semibold text-sm sm:text-base hover:bg-[#16733B] transition-colors shadow-md"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Submit &amp; Open WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
