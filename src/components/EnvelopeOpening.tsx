import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { STUDIO_COPY } from '../config/studio';
import { BrandCrest, WaxSeal } from './BotanicalMarks';

interface EnvelopeOpeningProps {
  onOpenComplete: () => void;
  onSkip: () => void;
  isOpening: boolean;
  onStartOpen: () => void;
}

/** Tactile full-viewport botanical olive envelope matching the Vow & Verse mockup */
export const EnvelopeOpening: React.FC<EnvelopeOpeningProps> = ({
  onOpenComplete,
  onSkip,
  isOpening,
  onStartOpen,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const topFlapRef = useRef<HTMLDivElement>(null);
  const leftFlapRef = useRef<HTMLDivElement>(null);
  const rightFlapRef = useRef<HTMLDivElement>(null);
  const bottomFlapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isOpening) {
      // Gentle entrance settle on initial load
      if (prefersReduced) return;
      const ctx = gsap.context(() => {
        gsap.from([copyRef.current, sealRef.current, ctaRef.current], {
          opacity: 0,
          y: 14,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }, containerRef);
      return () => ctx.revert();
    }

    if (prefersReduced) {
      onOpenComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: onOpenComplete,
      });

      // Step 1: Break & fade the wax seal with slight upward lift
      tl.to(
        sealRef.current,
        {
          scale: 0.88,
          opacity: 0,
          y: -10,
          duration: 0.36,
          ease: 'power2.in',
        },
        0,
      )
        .to(
          [copyRef.current, ctaRef.current, archRef.current],
          {
            opacity: 0,
            y: -16,
            duration: 0.42,
            ease: 'power2.inOut',
          },
          0.08,
        )
        // Step 2: Lift top flap upward
        .to(
          topFlapRef.current,
          {
            yPercent: -68,
            opacity: 0,
            duration: 0.78,
            ease: 'power3.inOut',
          },
          0.22,
        )
        // Step 3: Part left and right olive wings outward to reveal linen collection
        .to(
          leftFlapRef.current,
          {
            xPercent: -92,
            opacity: 0.85,
            duration: 0.82,
            ease: 'power3.inOut',
          },
          0.28,
        )
        .to(
          rightFlapRef.current,
          {
            xPercent: 92,
            opacity: 0.85,
            duration: 0.82,
            ease: 'power3.inOut',
          },
          0.28,
        )
        .to(
          bottomFlapRef.current,
          {
            yPercent: 48,
            opacity: 0,
            duration: 0.72,
            ease: 'power3.inOut',
          },
          0.32,
        )
        .to(
          containerRef.current,
          {
            opacity: 0,
            duration: 0.35,
            ease: 'power2.out',
          },
          0.88,
        );
    }, containerRef);

    return () => ctx.revert();
  }, [isOpening, onOpenComplete]);

  return (
    <section
      ref={containerRef}
      aria-label="Envelope opening"
      className="fixed inset-0 z-40 flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#2F3A28]"
    >
      {/* Olive inner paper backing */}
      <div className="paper-olive pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Left diagonal envelope wing */}
      <div
        ref={leftFlapRef}
        className="pointer-events-none absolute inset-0 z-10"
        aria-hidden="true"
      >
        <div
          className="paper-olive h-full w-full"
          style={{
            clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
            backgroundColor: '#3E4A36',
            boxShadow: 'inset -18px 0 36px rgba(20, 26, 16, 0.25)',
          }}
        />
        {/* Crisp light-catching fold crease */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <line
            x1="0"
            y1="100"
            x2="50"
            y2="50"
            stroke="rgba(220, 214, 195, 0.14)"
            strokeWidth="0.22"
          />
          <line
            x1="0"
            y1="0"
            x2="50"
            y2="50"
            stroke="rgba(18, 24, 15, 0.35)"
            strokeWidth="0.25"
          />
        </svg>
      </div>

      {/* Right diagonal envelope wing */}
      <div
        ref={rightFlapRef}
        className="pointer-events-none absolute inset-0 z-10"
        aria-hidden="true"
      >
        <div
          className="paper-olive h-full w-full"
          style={{
            clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
            backgroundColor: '#3D4935',
            boxShadow: 'inset 18px 0 36px rgba(20, 26, 16, 0.26)',
          }}
        />
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <line
            x1="100"
            y1="100"
            x2="50"
            y2="50"
            stroke="rgba(220, 214, 195, 0.12)"
            strokeWidth="0.22"
          />
          <line
            x1="100"
            y1="0"
            x2="50"
            y2="50"
            stroke="rgba(18, 24, 15, 0.35)"
            strokeWidth="0.25"
          />
        </svg>
      </div>

      {/* Bottom envelope pocket flap */}
      <div
        ref={bottomFlapRef}
        className="pointer-events-none absolute inset-0 z-[15]"
        aria-hidden="true"
      >
        <div
          className="paper-olive h-full w-full"
          style={{
            clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
            backgroundColor: '#394531',
          }}
        />
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <polyline
            points="0,100 50,48 100,100"
            fill="none"
            stroke="rgba(232, 224, 204, 0.15)"
            strokeWidth="0.22"
          />
        </svg>
      </div>

      {/* Top triangular envelope flap with realistic soft shadow */}
      <div
        ref={topFlapRef}
        className="envelope-shadow-flap pointer-events-none absolute inset-0 z-20"
        aria-hidden="true"
      >
        <div
          className="paper-olive h-full w-full"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 14%, 50% 60%, 0 14%)',
            backgroundColor: '#46533D',
          }}
        />
      </div>

      {/* Blind-embossed double ogee arch frame matching the tactile stationery */}
      <svg
        ref={archRef}
        viewBox="0 0 800 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 z-[22] h-full w-full"
        aria-hidden="true"
      >
        {/* Soft debossed outer groove */}
        <path
          d="M400 94C424 132 496 156 544 198C572 222 586 246 586 286V860H214V286C214 246 228 222 256 198C304 156 376 132 400 94Z"
          stroke="rgba(22, 29, 18, 0.42)"
          strokeWidth="2.4"
        />
        {/* Crisp highlight catch edge */}
        <path
          d="M400 95.6C424 133.6 496 157.6 544 199.6C572 223.6 586 247.6 586 287.6V860H214V287.6C214 247.6 228 223.6 256 199.6C304 157.6 376 133.6 400 95.6Z"
          stroke="rgba(226, 221, 204, 0.14)"
          strokeWidth="1.2"
        />
        {/* Inner parallel arch */}
        <path
          d="M400 112C422 146 488 168 532 206C558 228 570 250 570 288V860H230V288C230 250 242 228 268 206C312 168 378 146 400 112Z"
          stroke="rgba(22, 29, 18, 0.34)"
          strokeWidth="1.6"
        />
        <path
          d="M400 113.4C422 147.4 488 169.4 532 207.4C558 229.4 570 251.4 570 289.4V860H230V289.4C230 251.4 242 229.4 268 207.4C312 169.4 378 147.4 400 113.4Z"
          stroke="rgba(226, 221, 204, 0.11)"
          strokeWidth="1"
        />
      </svg>

      {/* Main foreground editorial lockup, wax seal trigger, and CTAs */}
      <div className="relative z-30 flex w-full max-w-xl flex-col items-center px-6 py-10 text-center">
        {/* Top brand crest & wordmark */}
        <div ref={copyRef} className="flex flex-col items-center">
          <BrandCrest className="mb-2 h-9 w-12 sm:h-10 sm:w-14" />
          <p className="font-serif text-[13px] tracking-[0.28em] text-[#EAE4D6] uppercase sm:text-sm">
            {STUDIO_COPY.brandName}
          </p>

          <h1
            className="mt-10 font-serif text-[2.65rem] leading-[1.03] font-medium tracking-[-0.015em] text-[#F6F4EF] sm:mt-12 sm:text-[3.75rem]"
            style={{ textWrap: 'balance' }}
          >
            {STUDIO_COPY.headline}
          </h1>

          <p
            className="mt-4 max-w-md font-serif text-[1.125rem] leading-[1.45] text-[#E6E2D6] italic sm:text-[1.25rem]"
            style={{ textWrap: 'balance' }}
          >
            {STUDIO_COPY.subline}
          </p>
        </div>

        {/* Interactive wax seal sitting over the flap seam */}
        <button
          ref={sealRef}
          type="button"
          onClick={onStartOpen}
          disabled={isOpening}
          aria-label="Break the wax seal to open the sample invitation"
          className="group relative mt-9 cursor-pointer rounded-full p-2 transition-transform duration-200 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9C59C] active:scale-[0.98] disabled:cursor-default sm:mt-11"
        >
          <WaxSeal size="lg" withTwine />
        </button>

        {/* Primary ivory CTA and quiet underlined Skip link */}
        <div ref={ctaRef} className="mt-7 flex flex-col items-center gap-4 sm:mt-8">
          <button
            type="button"
            onClick={onStartOpen}
            disabled={isOpening}
            className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2.5 rounded-[5px] bg-[#F6F4EF] px-7 py-2.5 text-[14.5px] font-medium whitespace-nowrap text-[#5C1925] shadow-[0_8px_20px_rgba(20,26,16,0.28)] transition-all duration-200 hover:bg-white hover:shadow-[0_10px_24px_rgba(20,26,16,0.34)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6F4EF] active:scale-[0.98] disabled:opacity-70"
          >
            <span>{STUDIO_COPY.primaryCta}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onSkip}
            className="inline-flex min-h-[40px] cursor-pointer items-center text-[13px] font-normal whitespace-nowrap text-[#D9D5C9] underline decoration-[#D9D5C9]/55 underline-offset-[5px] transition-colors duration-200 hover:text-[#F6F4EF] hover:decoration-[#F6F4EF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D9C59C]"
          >
            {STUDIO_COPY.skipCta}
          </button>
        </div>
      </div>
    </section>
  );
};
