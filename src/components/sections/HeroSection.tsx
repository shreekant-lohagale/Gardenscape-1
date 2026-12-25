import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { CONTACT } from '@/data/contact';
import { HERO_IMAGES } from '@/data/content';

export function HeroSection() {
  return (
    <section className="hero-section relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Typography & Trust Bar */}
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-stagger inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1A3A27]/8 border border-[#1A3A27]/15 text-[11px] font-bold tracking-[0.2em] uppercase text-[#1A3A27]">
              <span className="w-2 h-2 rounded-full bg-[#D5A04B]" />
              <span>Est. Landscape Architecture &amp; Agritech</span>
            </div>

            <h1 className="hero-stagger font-serif text-5xl sm:text-6xl lg:text-[4.25rem] font-semibold text-[#1A3A27] leading-[1.03] tracking-tight">
              Designing <span className="italic font-medium text-[#6F873D]">Living</span> Architecture, From Blueprint to{' '}
              <span className="italic font-medium text-[#C86E2D]">Bloom.</span>
            </h1>

            <p className="hero-stagger text-base sm:text-lg text-[#1A2820]/75 max-w-xl leading-relaxed">
              Where Nature Meets Innovation. Turnkey landscape execution, curated retail &amp; wholesale plants, architectural planters, and organic growing media—crafted in collaboration with{' '}
              <strong className="text-[#162C3B]">MPLA Architect</strong>.
            </p>

            <div className="hero-stagger flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#1A3A27] text-[#F5F2E9] text-sm sm:text-base font-semibold hover:bg-[#234B35] transition-colors shadow-md"
              >
                <span>Explore Store &amp; Services</span>
                <ArrowRight className="w-4 h-4 text-[#D5A04B]" />
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#FAF8F2] border border-[#1A3A27]/25 text-[#1A3A27] text-sm sm:text-base font-semibold hover:border-[#1A3A27] transition-colors"
              >
                <span>Start a Project</span>
              </a>
            </div>

            {/* Crisp Trust Bar with GSAP Count-Up Metrics */}
            <div className="hero-stagger pt-7 mt-4 border-t border-[#82977A]/30 grid grid-cols-3 gap-4 sm:gap-6">
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-bold text-[#1A3A27]">
                  <span className="gs-counter" data-target="10" data-suffix="+">10+</span>
                </p>
                <p className="text-xs sm:text-sm text-[#1A2820]/70 mt-0.5">Core Solutions</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-bold text-[#1A3A27]">
                  <span className="gs-counter" data-target="100" data-suffix="%">100%</span>
                </p>
                <p className="text-xs sm:text-sm text-[#1A2820]/70 mt-0.5">End-to-End Delivery</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#162C3B] leading-tight">
                  MPLA
                </p>
                <p className="text-xs sm:text-sm text-[#1A2820]/70 mt-0.5">Architect Partner</p>
              </div>
            </div>
          </div>

          {/* Right Column: Tall Arched Botanical Window Frame (Mirroring Logo Silhouette) */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="hero-arch-frame relative w-full max-w-md">
              {/* Delicate Outer Gold Hairline Arch */}
              <div className="p-2.5 rounded-t-[14rem] rounded-b-3xl border border-[#D5A04B]/60 bg-[#FAF8F2] shadow-2xl">
                <div className="relative h-[430px] sm:h-[490px] rounded-t-[13.2rem] rounded-b-2xl overflow-hidden bg-[#1A3A27]">
                  <SafeImage
                    src={HERO_IMAGES.mainArch}
                    alt="Sunlit luxury architectural garden courtyard"
                    className="hero-parallax-img w-full h-[112%] -mt-[6%] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A3A27]/65 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-[#F5F2E9]">
                    <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#D5A04B]">
                      Signature Courtyard
                    </p>
                    <p className="font-serif text-2xl font-semibold">
                      Living Architecture, Built to Flourish
                    </p>
                  </div>
                </div>
              </div>

              {/* Overlapping Glassmorphic Card 1: MPLA × Gardenscape Badge */}
              <div className="hero-float hidden sm:flex items-center gap-3 absolute -left-8 top-24 bg-[#FAF8F2]/92 backdrop-blur-md border border-[#1A3A27]/15 rounded-2xl p-3 shadow-xl">
                <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                  <SafeImage
                    src={HERO_IMAGES.floatingDetail}
                    alt="Architectural terrace greenery"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pr-2">
                  <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#6F873D]">
                    Official Collab
                  </p>
                  <p className="text-xs font-bold text-[#162C3B]">MPLA × Gardenscape</p>
                </div>
              </div>

              {/* Overlapping Glassmorphic Card 2: Quick Contact Email Pill */}
              <div className="hero-float absolute -bottom-5 right-2 sm:-right-4 bg-[#1A3A27]/95 backdrop-blur-md text-[#F5F2E9] border border-[#D5A04B]/40 rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#D5A04B]/20 text-[#D5A04B] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#D5A04B] font-bold">
                    Direct Desk
                  </p>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="text-xs font-semibold hover:underline"
                  >
                    {CONTACT.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
