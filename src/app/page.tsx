'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Original Laptop / Desktop Sections (100% Unchanged)
import { HeroSection } from '@/components/sections/HeroSection';
import { MarqueeStrip } from '@/components/sections/MarqueeStrip';
import { SpacesBentoSection } from '@/components/sections/SpacesBentoSection';
import { BlueprintToBloomSection } from '@/components/sections/BlueprintToBloomSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { InteractiveToolsBanner } from '@/components/sections/InteractiveToolsBanner';
import { CatalogSection } from '@/components/sections/CatalogSection';
import { ContactHubSection } from '@/components/sections/ContactHubSection';

// Compact Mobile-Only Sections (< 1024px)
import { CompactHeroSection } from '@/components/home/CompactHeroSection';
import { VisualProofSection } from '@/components/home/VisualProofSection';
import { StudioEngineSection } from '@/components/home/StudioEngineSection';

export default function HomePage() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!rootRef.current) return;

    const mm = gsap.matchMedia();

    // Run original GSAP choreography ONLY on laptop / desktop (1024px+)
    mm.add(
      '(min-width: 1024px)',
      () => {
        // Hero Stagger Entrance
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.fromTo(
          '.hero-stagger',
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 }
        ).fromTo(
          '.hero-arch-frame',
          { y: 30, scale: 0.96, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.85 },
          '-=0.55'
        );

        // Subtle Floating Motion on Hero Glass Cards
        gsap.to('.hero-float', {
          y: -7,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: 0.4,
        });

        // Subtle Parallax on Hero Arch Photo
        gsap.to('.hero-parallax-img', {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // Count-Up Numbers
        gsap.utils.toArray<HTMLElement>('.gs-counter').forEach((el) => {
          const target = Number(el.getAttribute('data-target') || 0);
          const suffix = el.getAttribute('data-suffix') || '';
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val)}${suffix}`;
            },
          });
        });

        // Bento Grid Stagger Reveal
        gsap.fromTo(
          '.bento-card',
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.bento-grid', start: 'top 88%', once: true },
          }
        );

        // Collaboration Split Reveal
        gsap.fromTo(
          '.collab-reveal',
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: { trigger: '.collab-section', start: 'top 88%', once: true },
          }
        );

        ScrollTrigger.refresh();
      },
      rootRef
    );

    return () => mm.revert();
  }, []);

  return (
    <main ref={rootRef} id="top">
      {/* HERO: Compact on Mobile, Original on Laptop */}
      <div className="lg:hidden">
        <CompactHeroSection />
      </div>
      <div className="hidden lg:block">
        <HeroSection />
      </div>

      {/* SHARED MARQUEE */}
      <MarqueeStrip />

      {/* BODY: Short Swipeable Chapters on Mobile */}
      <div className="lg:hidden">
        <VisualProofSection />
        <StudioEngineSection />
      </div>

      {/* BODY: Full Original Editorial Flow on Laptop */}
      <div className="hidden lg:block">
        <SpacesBentoSection />
        <BlueprintToBloomSection />
        <ProcessSection />
        <InteractiveToolsBanner />
        <CatalogSection />
      </div>

      {/* SHARED CONTACT HUB (Keeps #contact unique for both views) */}
      <ContactHubSection />
    </main>
  );
}