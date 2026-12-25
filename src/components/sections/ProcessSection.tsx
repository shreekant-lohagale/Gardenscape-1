'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CheckCircle2 } from 'lucide-react';
import { SafeImage } from '@/components/ui/SafeImage';
import { PROCESS_STEPS } from '@/data/content';

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!progressBarRef.current) return;
    const pct = ((activeStep + 1) / PROCESS_STEPS.length) * 100;
    gsap.to(progressBarRef.current, { width: `${pct}%`, duration: 0.5, ease: 'power2.out' });
  }, [activeStep]);

  return (
    <section id="process" className="py-16 sm:py-24 bg-[#FAF8F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#6F873D] mb-2">
              How We Deliver
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1A3A27]">
              Consult → Design → Execute → Maintain
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#82977A] font-medium">
            Select any stage to preview deliverables
          </p>
        </div>

        {/* Animated Progress Bar */}
        <div className="h-1.5 w-full bg-[#82977A]/20 rounded-full overflow-hidden mb-6">
          <div
            ref={progressBarRef}
            className="h-full bg-gradient-to-r from-[#1A3A27] via-[#6F873D] to-[#D5A04B] rounded-full"
            style={{ width: '25%' }}
          />
        </div>

        {/* 4 Clickable Step Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`text-left p-4 sm:p-5 rounded-2xl border transition-all ${
                  isActive
                    ? 'bg-[#1A3A27] text-[#F5F2E9] border-[#1A3A27] shadow-lg'
                    : 'bg-white text-[#1A3A27] border-[#82977A]/30 hover:border-[#1A3A27]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold tracking-[0.2em] ${
                      isActive ? 'text-[#D5A04B]' : 'text-[#6F873D]'
                    }`}
                  >
                    {step.num}
                  </span>
                  <span
                    className={`text-[10px] font-semibold uppercase ${
                      isActive ? 'text-[#F5F2E9]/70' : 'text-[#82977A]'
                    }`}
                  >
                    {step.timeline}
                  </span>
                </div>
                <span className="font-serif text-2xl font-semibold block mt-1.5">{step.title}</span>
              </button>
            );
          })}
        </div>

        {/* Synchronized Arched Photo + Deliverable Checklist Panel */}
        <div className="bg-white rounded-3xl border border-[#82977A]/25 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-xs h-72 sm:h-80 rounded-t-[10rem] rounded-b-2xl overflow-hidden border border-[#D5A04B]/40 shadow-md">
              <SafeImage
                src={PROCESS_STEPS[activeStep].image}
                alt={PROCESS_STEPS[activeStep].headline}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-[#1A3A27]/10 text-[#1A3A27] text-xs font-bold">
                Stage {PROCESS_STEPS[activeStep].num} • {PROCESS_STEPS[activeStep].partner}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#D5A04B]/15 text-[#C86E2D] text-xs font-bold">
                {PROCESS_STEPS[activeStep].timeline}
              </span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A3A27]">
              {PROCESS_STEPS[activeStep].headline}
            </h3>
            <p className="text-sm sm:text-base text-[#1A2820]/75 leading-relaxed">
              {PROCESS_STEPS[activeStep].description}
            </p>
            <div className="space-y-2.5 pt-2">
              {PROCESS_STEPS[activeStep].deliverables.map((d) => (
                <div key={d} className="flex items-center gap-2.5 text-sm font-medium text-[#1A3A27]">
                  <CheckCircle2 className="w-4 h-4 text-[#6F873D] shrink-0" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
