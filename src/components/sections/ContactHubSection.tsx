'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  MessageCircle,
  ShoppingBag,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Instagram,
  Sparkles,
  Clock,
  ShieldCheck,
  Eye,
  EyeOff,
  AlertCircle,
  Building2,
  Home,
  Palmtree,
  Sprout,
  CheckCircle2,
  Edit3,
  Send,
  FileText,
  ChevronDown,
} from 'lucide-react';
import { CATALOG_ITEMS } from '@/data/catalog';
import { CONTACT, WA_RECIPIENT_OPTIONS } from '@/data/contact';
import { getGmailComposeUrl, getMailtoUrl } from '@/lib/email';
import { buildWhatsAppMessage, getWhatsAppUrl } from '@/lib/whatsapp';
import { useCart } from '@/context/CartContext';
import type { InquiryFormData, WhatsAppRecipient } from '@/types';

const CLIENT_TYPES = [
  { label: 'Homeowner', short: 'Homeowner', icon: Home },
  { label: 'Architect / Builder', short: 'Architect', icon: Building2 },
  { label: 'Resort / Hospitality', short: 'Resort', icon: Palmtree },
  { label: 'Corporate / Bulk Nursery', short: 'Corporate', icon: Sprout },
] as const;

const QUICK_NOTE_STARTERS = [
  'Villa / Courtyard landscaping (~1,500 sq.ft)',
  'Balcony / Terrace garden makeover',
  'Bulk wholesale indoor & outdoor plants',
  'Custom architectural planters & growing media',
  'Annual garden maintenance (AMC)',
];

const RESPONSE_PROMISES = [
  { icon: Clock, label: 'Quick WhatsApp Reply' },
  { icon: ShieldCheck, label: 'Custom Quote Only' },
  { icon: Sparkles, label: 'Site Visit Available' },
];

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

  const sectionRef = useRef<HTMLElement | null>(null);
  const formCardRef = useRef<HTMLDivElement | null>(null);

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
  const [showLivePreview, setShowLivePreview] = useState(false);
  const [mobileFormOpen, setMobileFormOpen] = useState(false);

  // Live preview of the exact message before submit
  const liveDraftMessage = useMemo(
    () => buildWhatsAppMessage(formData, clientType, selectedOfferings, cartItems),
    [formData, clientType, selectedOfferings, cartItems]
  );

  // Interactive Quote Readiness score (visual micro-feedback)
  const readinessStats = useMemo(() => {
    const checks = [
      { label: 'Client Profile', done: Boolean(clientType) },
      { label: 'Interests / Bag', done: selectedOfferings.length > 0 || cartItems.length > 0 },
      { label: 'Name & Phone', done: Boolean(formData.name.trim() && formData.phone.trim()) },
      { label: 'Location / Notes', done: Boolean(formData.city.trim() || formData.notes.trim()) },
    ];
    const completed = checks.filter((c) => c.done).length;
    return {
      checks,
      percent: Math.round((completed / checks.length) * 100),
      isRequiredReady: Boolean(formData.name.trim() && formData.phone.trim()),
    };
  }, [clientType, selectedOfferings, cartItems, formData]);

  // GSAP ScrollTrigger Entrance Choreography (Desktop 1024px+ Only)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 1024px)',
      () => {
        gsap.from('.gs-contact-line', {
          yPercent: 112,
          opacity: 0,
          duration: 0.88,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('.gs-contact-left-item', {
          y: 22,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.gs-contact-left',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.gs-contact-form-wrap', {
          y: 34,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.gs-contact-form-wrap',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.to('.gs-contact-bg-lines', {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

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

  const handleAppendNoteStarter = (starter: string) => {
    setFormData((prev) => {
      const existing = prev.notes.trim();
      if (existing.toLowerCase().includes(starter.toLowerCase())) return prev;
      return {
        ...prev,
        notes: existing ? `${existing}\n• ${starter}` : `• ${starter}`,
      };
    });
  };

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormError('Please enter your Name and Phone Number so we can get back to you.');
      if (formCardRef.current) {
        gsap.fromTo(
          formCardRef.current,
          { x: -6 },
          { x: 0, duration: 0.35, ease: 'elastic.out(1, 0.35)', clearProps: 'transform' }
        );
      }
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

  const handleSpotlightMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const directGmailHref = getGmailComposeUrl(
    CONTACT.email,
    'Project & Nursery Inquiry — Gardenscape Agritech',
    'Hello Gardenscape Agritech,\n\nI would like to request a quote for landscaping or plant supply.\n'
  );
  const gmailHref = getGmailComposeUrl(CONTACT.email, submittedSubject, submittedMessage);
  const mailtoHref = getMailtoUrl(CONTACT.email, submittedSubject, submittedMessage);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="gs-grain relative overflow-hidden py-12 lg:py-28 bg-[#FAF8F2] border-t border-[#82977A]/25"
    >
      {/* Ambient Botanical Glow Orbs & Architectural Linework */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full bg-[#234B35]/10 blur-[120px]" />
        <div className="absolute bottom-0 -right-24 w-[480px] h-[480px] rounded-full bg-[#D5A04B]/14 blur-[120px]" />

        <svg
          className="gs-contact-bg-lines absolute inset-0 w-full h-full opacity-[0.05] text-[#234B35]"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-80 240 C 310 120, 620 380, 1020 210 C 1220 120, 1380 200, 1520 160"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-80 700 C 340 580, 660 800, 1080 650 C 1280 570, 1400 660, 1520 620"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <line x1="180" y1="0" x2="180" y2="900" stroke="currentColor" strokeDasharray="4 10" />
          <line x1="1260" y1="0" x2="1260" y2="900" stroke="currentColor" strokeDasharray="4 10" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* ================================================================
              MOBILE-ONLY COMPACT DIRECT ACTION CARD (< 1024px)
          ================================================================ */}
          <div className="lg:hidden space-y-3">
            <div className="rounded-[1.75rem] bg-[#152E20] text-[#F5F2E9] p-5 border border-[#D5A04B]/30 shadow-xl space-y-4">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D5A04B]">
                  <span className="uiverse-pulse-dot" />
                  <span>Direct Pune Desk</span>
                </span>
                <h2 className="font-serif text-3xl font-semibold leading-tight">
                  Start Your <span className="italic text-[#D5A04B]">Project</span>
                </h2>
                <p className="text-xs text-[#F5F2E9]/72">
                  Tap WhatsApp or Call for fast site visits &amp; bulk nursery quotes.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={getWhatsAppUrl(
                    CONTACT.wa1,
                    'Hello Gardenscape Agritech! I would like to inquire about landscaping or plant supply.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uiverse-btn-whatsapp py-3 px-3 rounded-xl text-xs font-bold active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Primary WA</span>
                </a>

                <a
                  href={`tel:+91${CONTACT.phone1Raw}`}
                  className="inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-[#F5F2E9]/10 border border-[#F5F2E9]/18 text-xs font-bold text-[#F5F2E9] active:scale-95 transition-transform"
                >
                  <Phone className="w-4 h-4 text-[#D5A04B] shrink-0" />
                  <span>Call Desk</span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
                <a
                  href={getWhatsAppUrl(
                    CONTACT.wa2,
                    'Hello Gardenscape Agritech! I would like to inquire about landscaping or plant supply.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#F5F2E9]/[0.06] border border-[#F5F2E9]/12 font-semibold text-[#F5F2E9]/85 active:scale-95 transition-transform"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#6EE79A]" />
                  <span>2nd Desk WA</span>
                </a>

                <a
                  href={directGmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#F5F2E9]/[0.06] border border-[#F5F2E9]/12 font-semibold text-[#F5F2E9]/85 active:scale-95 transition-transform"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D5A04B]" />
                  <span>Email Brief</span>
                </a>
              </div>
            </div>

            {/* Expandable Full Quote Form Toggle */}
            <button
              type="button"
              onClick={() => setMobileFormOpen((v) => !v)}
              aria-expanded={mobileFormOpen || formSubmitted}
              className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl bg-white border border-[#234B35]/15 text-xs font-bold text-[#152E20] shadow-xs active:scale-[0.99] transition-transform"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#829B45]" />
                <span>
                  {cartCount > 0
                    ? `Fill Quote Form (${cartCount} Bag ${cartCount === 1 ? 'Item' : 'Items'} Attached)`
                    : 'Or Fill Detailed Project Quote Form'}
                </span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#234B35] transition-transform duration-300 ${
                  mobileFormOpen || formSubmitted ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {/* ================================================================
              LEFT COLUMN — DEEP FOREST SPOTLIGHT DIRECT CONTACT HUB (DESKTOP 1024px+)
          ================================================================ */}
          <div className="gs-contact-left hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <div
              onMouseMove={handleSpotlightMove}
              className="uiverse-card-dark relative rounded-[2rem] text-[#F5F2E9] p-7 sm:p-9 space-y-6 shadow-[0_28px_70px_-20px_rgba(14,32,22,0.55)] overflow-hidden"
            >
              {/* Subtle Architectural Drafting Grid Overlay */}
              <div className="pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern
                      id="contact-hub-grid"
                      width="32"
                      height="32"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="#F5F2E9"
                        strokeWidth="0.6"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#contact-hub-grid)" />
                </svg>
              </div>

              <div className="relative z-10 space-y-6">
                {/* Eyebrow + Masked Heading */}
                <div className="space-y-3">
                  <div className="gs-contact-left-item inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F5F2E9]/8 border border-[#D5A04B]/40 text-[10px] font-bold tracking-[0.2em] uppercase text-[#D5A04B]">
                    <span className="uiverse-pulse-dot" />
                    <span>Direct Contact Hub</span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.06] tracking-tight">
                    <span className="gs-reveal-mask block">
                      <span className="gs-contact-line block">Let&rsquo;s Grow Something</span>
                    </span>
                    <span className="gs-reveal-mask block">
                      <span className="gs-contact-line block">
                        <span className="italic font-medium text-[#D5A04B]">Timeless</span>{' '}
                        Together
                      </span>
                    </span>
                  </h2>

                  <p className="gs-contact-left-item text-sm text-[#F5F2E9]/76 leading-relaxed">
                    Reach our desks directly by WhatsApp, phone, or email for site
                    consultations, bulk wholesale plant quotes, or custom landscape projects.
                  </p>
                </div>

                {/* Quick Response Promises */}
                <div className="gs-contact-left-item flex flex-wrap gap-2">
                  {RESPONSE_PROMISES.map((promise) => {
                    const Icon = promise.icon;
                    return (
                      <span
                        key={promise.label}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F5F2E9]/[0.06] border border-[#F5F2E9]/12 text-[11px] font-medium text-[#F5F2E9]/85"
                      >
                        <Icon className="w-3 h-3 text-[#D5A04B]" />
                        <span>{promise.label}</span>
                      </span>
                    );
                  })}
                </div>

                {/* Direct Contact Cards (Email + Both Desks + Instagram) */}
                <div className="space-y-3">
                  {/* Email Card */}
                  <div className="gs-contact-left-item group p-3.5 sm:p-4 rounded-2xl bg-[#F5F2E9]/[0.06] hover:bg-[#F5F2E9]/[0.11] border border-[#F5F2E9]/14 hover:border-[#D5A04B]/45 transition-all flex items-center justify-between gap-3">
                    <a
                      href={directGmailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3.5 min-w-0 flex-1"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#D5A04B]/20 text-[#D5A04B] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D5A04B]">
                          Email Studio
                        </p>
                        <p className="text-sm font-semibold text-white truncate group-hover:text-[#D5A04B] transition-colors">
                          {CONTACT.email}
                        </p>
                      </div>
                    </a>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleCopy(CONTACT.email, 'email')}
                      className="p-2 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] text-[#F5F2E9] transition-colors shrink-0"
                      aria-label="Copy Email"
                      title="Copy Email"
                    >
                      {copiedKey === 'email' ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </motion.button>
                  </div>

                  {/* Primary Phone Card */}
                  <div className="gs-contact-left-item group p-3.5 sm:p-4 rounded-2xl bg-[#F5F2E9]/[0.06] hover:bg-[#F5F2E9]/[0.11] border border-[#F5F2E9]/14 hover:border-[#829B45]/55 transition-all flex items-center justify-between gap-3">
                    <a
                      href={`tel:+91${CONTACT.phone1Raw}`}
                      className="flex items-center gap-3.5 min-w-0 flex-1"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#829B45]/25 text-[#B6D984] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B6D984]">
                          Primary Desk
                        </p>
                        <p className="text-sm font-semibold text-white group-hover:text-[#D5A04B] transition-colors">
                          {CONTACT.phone1Display}
                        </p>
                      </div>
                    </a>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <motion.a
                        whileHover={{ scale: 1.07 }}
                        whileTap={{ scale: 0.93 }}
                        href={getWhatsAppUrl(
                          CONTACT.wa1,
                          'Hello Gardenscape Agritech! I would like to inquire about landscaping / plants.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366] text-[#6EE79A] hover:text-[#0E2016] transition-colors"
                        aria-label="WhatsApp Primary Desk"
                        title="Chat on WhatsApp"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </motion.a>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleCopy(CONTACT.phone1Raw, 'phone1')}
                        className="p-2 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] text-[#F5F2E9] transition-colors"
                        aria-label="Copy Primary Phone"
                        title="Copy Number"
                      >
                        {copiedKey === 'phone1' ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </motion.button>
                    </div>
                  </div>

                  {/* Secondary Phone Card */}
                  <div className="gs-contact-left-item group p-3.5 sm:p-4 rounded-2xl bg-[#F5F2E9]/[0.06] hover:bg-[#F5F2E9]/[0.11] border border-[#F5F2E9]/14 hover:border-[#D5A04B]/55 transition-all flex items-center justify-between gap-3">
                    <a
                      href={`tel:+91${CONTACT.phone2Raw}`}
                      className="flex items-center gap-3.5 min-w-0 flex-1"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#D5A04B]/22 text-[#F0C173] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F0C173]">
                          Secondary Desk
                        </p>
                        <p className="text-sm font-semibold text-white group-hover:text-[#D5A04B] transition-colors">
                          {CONTACT.phone2Display}
                        </p>
                      </div>
                    </a>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <motion.a
                        whileHover={{ scale: 1.07 }}
                        whileTap={{ scale: 0.93 }}
                        href={getWhatsAppUrl(
                          CONTACT.wa2,
                          'Hello Gardenscape Agritech! I would like to inquire about landscaping / plants.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-[#25D366]/20 hover:bg-[#25D366] text-[#6EE79A] hover:text-[#0E2016] transition-colors"
                        aria-label="WhatsApp Secondary Desk"
                        title="Chat on WhatsApp"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </motion.a>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleCopy(CONTACT.phone2Raw, 'phone2')}
                        className="p-2 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] text-[#F5F2E9] transition-colors"
                        aria-label="Copy Secondary Phone"
                        title="Copy Number"
                      >
                        {copiedKey === 'phone2' ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </motion.button>
                    </div>
                  </div>

                  {/* Instagram Card */}
                  <div className="gs-contact-left-item group p-3.5 sm:p-4 rounded-2xl bg-[#F5F2E9]/[0.06] hover:bg-[#F5F2E9]/[0.11] border border-[#F5F2E9]/14 hover:border-[#D5A04B]/45 transition-all flex items-center justify-between gap-3">
                    <a
                      href={CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3.5 min-w-0 flex-1"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#D5A04B]/20 text-[#D5A04B] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                        <Instagram className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D5A04B]">
                          Instagram Showcase
                        </p>
                        <p className="text-sm font-semibold text-white truncate flex items-center gap-1 group-hover:text-[#D5A04B] transition-colors">
                          <span className="truncate">{CONTACT.instagramHandle}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-75" />
                        </p>
                      </div>
                    </a>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleCopy(CONTACT.instagramHandle, 'instagram')}
                      className="p-2 rounded-xl bg-[#F5F2E9]/10 hover:bg-[#D5A04B] hover:text-[#152E20] text-[#F5F2E9] transition-colors shrink-0"
                      aria-label="Copy Instagram Handle"
                      title="Copy Handle"
                    >
                      {copiedKey === 'instagram' ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </motion.button>
                  </div>
                </div>

                {/* Location Coverage Footer */}
                <div className="gs-contact-left-item pt-4 border-t border-[#F5F2E9]/14 flex items-center gap-2.5 text-xs text-[#F5F2E9]/75">
                  <MapPin className="w-4 h-4 text-[#D5A04B] shrink-0" />
                  <span>Serving Residential, Commercial &amp; Resort Projects Across India</span>
                </div>
              </div>
            </div>
          </div>

          {/* ================================================================
              RIGHT COLUMN — INTERACTIVE QUOTE & WHATSAPP DISPATCH STUDIO
          ================================================================ */}
          <div
            className={`gs-contact-form-wrap lg:col-span-7 ${
              mobileFormOpen || formSubmitted ? 'block' : 'hidden lg:block'
            }`}
          >
            <div
              ref={formCardRef}
              className="uiverse-card rounded-[2rem] bg-white/95 border border-[#234B35]/14 p-5 sm:p-9 lg:p-10 shadow-[0_24px_65px_-24px_rgba(21,46,32,0.18)]"
            >
              <AnimatePresence mode="wait">
                {formSubmitted ? (
                  /* ============================================================
                     POST-SUBMIT: ANIMATED WHATSAPP DISPATCH READY VIEW
                  ============================================================ */
                  <motion.div
                    key="dispatch-ready"
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-6"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#234B35]/12">
                      <div className="flex items-start gap-4">
                        <motion.div
                          initial={{ scale: 0.5, rotate: -14 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                          className="w-13 h-13 rounded-2xl bg-[#168A46]/14 border border-[#168A46]/25 text-[#168A46] flex items-center justify-center shrink-0"
                        >
                          <CheckCircle2 className="w-7 h-7" />
                        </motion.div>
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#829B45]">
                            <Sparkles className="w-3 h-3 text-[#D5A04B]" />
                            <span>Inquiry Bag Snapshot Saved</span>
                          </span>
                          <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20] leading-tight mt-0.5">
                            WhatsApp Dispatch Ready
                          </h3>
                          <p className="text-xs sm:text-sm text-[#152E20]/70 mt-1">
                            Your quote summary is formatted and your bag has been cleared. Send
                            it to either or both Gardenscape Agritech desks below.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <motion.button
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() =>
                          launchWhatsAppDesk(
                            CONTACT.wa1,
                            CONTACT.phone1Display,
                            submittedMessage
                          )
                        }
                        className="uiverse-btn-whatsapp px-4 py-4 rounded-2xl justify-between text-left"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-white/18 flex items-center justify-center shrink-0">
                            <MessageCircle className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-white/80">
                              Primary Desk
                            </p>
                            <p className="text-sm font-bold">{CONTACT.phone1Display}</p>
                          </div>
                        </div>
                        {openedWaNumbers.includes(CONTACT.wa1) ? (
                          <span className="px-2.5 py-1 rounded-full bg-white/22 text-[10px] font-bold">
                            Opened ✓
                          </span>
                        ) : (
                          <Send className="w-4 h-4 opacity-80" />
                        )}
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() =>
                          launchWhatsAppDesk(
                            CONTACT.wa2,
                            CONTACT.phone2Display,
                            submittedMessage
                          )
                        }
                        className={`uiverse-btn-whatsapp px-4 py-4 rounded-2xl justify-between text-left ${
                          waRecipient === 'both' && !openedWaNumbers.includes(CONTACT.wa2)
                            ? 'ring-2 ring-[#D5A04B] ring-offset-2'
                            : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-white/18 flex items-center justify-center shrink-0">
                            <MessageCircle className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-white/80">
                              Secondary Desk
                            </p>
                            <p className="text-sm font-bold">{CONTACT.phone2Display}</p>
                          </div>
                        </div>
                        {openedWaNumbers.includes(CONTACT.wa2) ? (
                          <span className="px-2.5 py-1 rounded-full bg-white/22 text-[10px] font-bold">
                            Opened ✓
                          </span>
                        ) : waRecipient === 'both' ? (
                          <span className="px-2.5 py-1 rounded-full bg-[#D5A04B] text-[#152E20] text-[10px] font-bold animate-pulse">
                            Send 2nd →
                          </span>
                        ) : (
                          <Send className="w-4 h-4 opacity-80" />
                        )}
                      </motion.button>
                    </div>

                    <div className="rounded-2xl bg-[#F5F2E9] border border-[#234B35]/14 p-4 sm:p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#234B35]/10">
                        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#234B35]">
                          <FileText className="w-3.5 h-3.5 text-[#D5A04B]" />
                          <span>Formatted Inquiry Snapshot</span>
                        </span>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => handleCopy(submittedMessage, 'waSummary')}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#234B35]/15 text-xs font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
                        >
                          {copiedKey === 'waSummary' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#168A46]" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Summary Text</span>
                            </>
                          )}
                        </motion.button>
                      </div>
                      <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] text-[#152E20]/85 leading-relaxed max-h-56 overflow-y-auto pr-1">
                        {submittedMessage}
                      </pre>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <a
                          href={gmailHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="uiverse-btn-outline px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold"
                        >
                          <Mail className="w-4 h-4 text-[#D5A04B]" />
                          <span>Also Send via Gmail</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                        </a>
                        <a
                          href={mailtoHref}
                          className="uiverse-link text-center sm:text-left text-xs font-semibold text-[#234B35]/80 hover:text-[#152E20] w-fit mx-auto sm:mx-0"
                        >
                          Use default mail app
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => setFormSubmitted(false)}
                        className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-[#F5F2E9] border border-[#234B35]/18 text-xs sm:text-sm font-semibold text-[#152E20] hover:border-[#234B35] transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Inquiry</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* ============================================================
                     ACTIVE QUOTE REQUEST FORM
                  ============================================================ */
                  <motion.form
                    key="inquiry-form"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    onSubmit={handleFormSubmit}
                    className="space-y-6"
                    noValidate
                  >
                    <div className="space-y-4 pb-5 border-b border-[#234B35]/12">
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#829B45]">
                            Custom Quote Concierge
                          </span>
                          <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#152E20] mt-0.5">
                            Project Quote &amp; Inquiry Request
                          </h3>
                          <p className="text-xs sm:text-sm text-[#152E20]/68 mt-1">
                            Configure your requirements below to dispatch directly to our
                            WhatsApp desks.
                          </p>
                        </div>

                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5F2E9] border border-[#234B35]/12 text-xs font-bold text-[#234B35] shrink-0 self-start sm:self-auto">
                          <span>{readinessStats.percent}%</span>
                          <span className="text-[#82977A] font-medium">Ready</span>
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="h-1.5 w-full rounded-full bg-[#234B35]/10 overflow-hidden">
                          <motion.div
                            animate={{ width: `${readinessStats.percent}%` }}
                            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                            className="h-full rounded-full bg-gradient-to-r from-[#234B35] via-[#829B45] to-[#D5A04B]"
                          />
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
                          {readinessStats.checks.map((item) => (
                            <span
                              key={item.label}
                              className={`inline-flex items-center gap-1 font-medium transition-colors ${
                                item.done ? 'text-[#234B35]' : 'text-[#82977A]'
                              }`}
                            >
                              <CheckCircle2
                                className={`w-3 h-3 ${
                                  item.done ? 'text-[#829B45]' : 'opacity-35'
                                }`}
                              />
                              <span>{item.label}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <AnimatePresence>
                      {cartItems.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, scale: 0.98 }}
                          animate={{ opacity: 1, height: 'auto', scale: 1 }}
                          exit={{ opacity: 0, height: 0, scale: 0.98 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 rounded-2xl bg-gradient-to-r from-[#F5F2E9] to-[#EBE6D8]/70 border border-[#D5A04B]/55 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-[#234B35] text-[#D5A04B] flex items-center justify-center shrink-0 shadow-xs">
                                <ShoppingBag className="w-4 h-4" />
                              </div>
                              <div>
                                <p className="text-xs sm:text-sm font-bold text-[#152E20]">
                                  {cartCount} Bag {cartCount === 1 ? 'Item' : 'Items'} Attached
                                </p>
                                <p className="text-[11px] text-[#152E20]/70">
                                  Custom quote prepared on WhatsApp • Bag clears automatically on
                                  submit
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setCartOpen(true)}
                              className="px-3.5 py-1.5 rounded-xl bg-white border border-[#234B35]/18 text-xs font-bold text-[#152E20] hover:border-[#234B35] transition-colors"
                            >
                              Edit Bag
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div>
                      <label className="block text-xs font-bold tracking-[0.16em] uppercase text-[#234B35] mb-2.5">
                        1. I am a...
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {CLIENT_TYPES.map((typeObj) => {
                          const Icon = typeObj.icon;
                          const isActive = clientType === typeObj.label;
                          return (
                            <button
                              key={typeObj.label}
                              type="button"
                              onClick={() => setClientType(typeObj.label)}
                              className={`relative px-3 py-3 rounded-xl text-xs font-semibold border transition-colors text-left flex flex-col gap-1.5 overflow-hidden ${
                                isActive
                                  ? 'text-[#F5F2E9] border-[#234B35]'
                                  : 'bg-[#F5F2E9]/85 text-[#152E20] border-[#234B35]/14 hover:border-[#234B35]/45 hover:bg-white'
                              }`}
                            >
                              {isActive && (
                                <motion.span
                                  layoutId="contact-client-type-pill"
                                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                  className="absolute inset-0 bg-[#234B35]"
                                />
                              )}
                              <Icon
                                className={`relative z-10 w-4 h-4 ${
                                  isActive ? 'text-[#D5A04B]' : 'text-[#829B45]'
                                }`}
                              />
                              <span className="relative z-10 leading-snug">{typeObj.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <label className="block text-xs font-bold tracking-[0.16em] uppercase text-[#234B35]">
                          2. Services or Supplies Needed
                        </label>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#234B35]/8 text-[11px] font-bold text-[#234B35]">
                          {selectedOfferings.length} selected
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {CATALOG_ITEMS.map((item) => {
                          const active = selectedOfferings.includes(item.name);
                          return (
                            <motion.button
                              key={item.id}
                              type="button"
                              whileTap={{ scale: 0.94 }}
                              onClick={() => toggleOfferingChip(item.name)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                                active
                                  ? 'bg-[#829B45] text-white border-[#829B45] shadow-xs'
                                  : 'bg-[#F5F2E9]/85 text-[#152E20] border-[#234B35]/14 hover:border-[#234B35] hover:bg-white'
                              }`}
                            >
                              {active && <Check className="w-3 h-3 shrink-0" />}
                              <span>{item.name}</span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#152E20]/80 mb-1.5">
                          Full Name <span className="text-[#C86E2D]">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => {
                            setFormData({ ...formData, name: e.target.value });
                            if (formError) setFormError('');
                          }}
                          placeholder="Your Name"
                          className="uiverse-input w-full px-4 py-3 rounded-xl bg-[#F5F2E9]/80 border border-[#234B35]/18 text-sm text-[#152E20] placeholder:text-[#82977A]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#152E20]/80 mb-1.5">
                          Phone Number <span className="text-[#C86E2D]">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => {
                            setFormData({ ...formData, phone: e.target.value });
                            if (formError) setFormError('');
                          }}
                          placeholder="+91 98XXX XXXXX"
                          className="uiverse-input w-full px-4 py-3 rounded-xl bg-[#F5F2E9]/80 border border-[#234B35]/18 text-sm text-[#152E20] placeholder:text-[#82977A]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#152E20]/80 mb-1.5">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@example.com"
                          className="uiverse-input w-full px-4 py-3 rounded-xl bg-[#F5F2E9]/80 border border-[#234B35]/18 text-sm text-[#152E20] placeholder:text-[#82977A]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#152E20]/80 mb-1.5">
                          City / Site Location
                        </label>
                        <input
                          type="text"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          placeholder="e.g., Pune, Maharashtra"
                          className="uiverse-input w-full px-4 py-3 rounded-xl bg-[#F5F2E9]/80 border border-[#234B35]/18 text-sm text-[#152E20] placeholder:text-[#82977A]"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-[#152E20]/80">
                        Additional Project Notes
                      </label>
                      <textarea
                        rows={3}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Share approximate area, plant quantities, or timeline..."
                        className="uiverse-input w-full px-4 py-3 rounded-xl bg-[#F5F2E9]/80 border border-[#234B35]/18 text-sm text-[#152E20] placeholder:text-[#82977A]"
                      />
                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#82977A] mr-1">
                          Quick Add:
                        </span>
                        {QUICK_NOTE_STARTERS.map((starter) => (
                          <button
                            key={starter}
                            type="button"
                            onClick={() => handleAppendNoteStarter(starter)}
                            className="px-2.5 py-1 rounded-lg bg-[#F5F2E9] hover:bg-[#234B35] hover:text-[#F5F2E9] border border-[#234B35]/12 text-[11px] font-medium text-[#234B35] transition-colors"
                          >
                            + {starter}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl bg-[#F5F2E9]/85 border border-[#234B35]/14 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="block text-xs font-bold tracking-[0.16em] uppercase text-[#234B35]">
                          3. Send Inquiry to WhatsApp
                        </label>
                        <button
                          type="button"
                          onClick={() => setShowLivePreview((v) => !v)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#234B35] hover:text-[#829B45] transition-colors"
                        >
                          {showLivePreview ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              <span>Hide Message Preview</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span>Preview WhatsApp Text</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {WA_RECIPIENT_OPTIONS.map((opt) => {
                          const active = waRecipient === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setWaRecipient(opt.id)}
                              className={`relative p-3.5 rounded-xl border text-left transition-colors overflow-hidden ${
                                active
                                  ? 'text-[#F5F2E9] border-[#234B35] shadow-md'
                                  : 'bg-white text-[#152E20] border-[#234B35]/14 hover:border-[#234B35]/45'
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="contact-wa-recipient-pill"
                                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                  className="absolute inset-0 bg-[#152E20]"
                                />
                              )}
                              <p className="relative z-10 text-xs font-bold">{opt.title}</p>
                              <p
                                className={`relative z-10 text-[11px] mt-0.5 ${
                                  active ? 'text-[#D5A04B]' : 'text-[#82977A]'
                                }`}
                              >
                                {opt.sub}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      <AnimatePresence initial={false}>
                        {showLivePreview && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-2 p-3.5 rounded-xl bg-white border border-[#234B35]/12">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-[#82977A] mb-1.5">
                                Live Draft Preview
                              </p>
                              <pre className="whitespace-pre-wrap font-sans text-xs text-[#152E20]/80 leading-relaxed max-h-40 overflow-y-auto">
                                {liveDraftMessage}
                              </pre>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <AnimatePresence>
                      {formError && (
                        <motion.div
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700 font-medium flex items-center gap-2.5"
                          role="alert"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{formError}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                      <motion.button
                        type="submit"
                        whileTap={{ scale: 0.97 }}
                        className="uiverse-btn-whatsapp group w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-sm sm:text-base"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span>Submit &amp; Open WhatsApp</span>
                        <span className="relative inline-flex w-4 h-4 overflow-hidden items-center justify-center">
                          <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-5" />
                          <ArrowRight className="w-4 h-4 absolute -translate-x-5 transition-transform duration-300 group-hover:translate-x-0" />
                        </span>
                      </motion.button>

                      <p className="text-[11px] text-[#82977A] leading-snug max-w-xs">
                        {readinessStats.isRequiredReady
                          ? 'Ready to dispatch! Opens WhatsApp with your complete quote summary.'
                          : 'Enter your Name & Phone Number to enable instant WhatsApp dispatch.'}
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}