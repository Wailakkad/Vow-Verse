import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INVITATION_DESIGNS, InvitationDesign } from '../config/studio';
import { DesignPhonePreview } from './DesignPhonePreview';

gsap.registerPlugin(ScrollTrigger);

interface CollectionSectionProps {
  onOpenDemo: (design: InvitationDesign) => void;
  onSelectOrder: (design: InvitationDesign) => void;
  onSeeAllDesigns: () => void;
  onReplayEnvelope: () => void;
  envelopeRevealed: boolean;
}

/** Collection showcase leading with Olive Seal flanked by parted olive envelope wings */
export const CollectionSection: React.FC<CollectionSectionProps> = ({
  onOpenDemo,
  onSelectOrder,
  onSeeAllDesigns,
  onReplayEnvelope,
  envelopeRevealed,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const featured = INVITATION_DESIGNS[0];
  const secondary = INVITATION_DESIGNS.slice(1);

  useEffect(() => {
    if (!envelopeRevealed) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.featured-reveal', {
        opacity: 0,
        y: 20,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.secondary-suite-card', {
        opacity: 0,
        y: 24,
        duration: 0.68,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.secondary-suite-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [envelopeRevealed]);

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="paper-linen relative w-full overflow-x-clip"
    >
      {/* Parted botanical olive envelope wings echoing the opening transition on desktop & tablet */}
      <div
        className="pointer-events-none absolute top-0 left-0 hidden h-[760px] w-[36%] max-w-[440px] md:block"
        aria-hidden="true"
      >
        <div
          className="paper-olive h-full w-full"
          style={{
            clipPath: 'polygon(0 0, 8% 0, 100% 48%, 100% 54%, 8% 100%, 0 100%)',
            backgroundColor: '#414D39',
            borderRadius: '0 24px 24px 0',
          }}
        />
      </div>
      <div
        className="pointer-events-none absolute top-0 right-0 hidden h-[760px] w-[36%] max-w-[440px] md:block"
        aria-hidden="true"
      >
        <div
          className="paper-olive h-full w-full"
          style={{
            clipPath: 'polygon(92% 0, 100% 0, 100% 100%, 92% 100%, 0 54%, 0 48%)',
            backgroundColor: '#414D39',
            borderRadius: '24px 0 0 24px',
          }}
        />
      </div>

      {/* Minimal single-row studio header with quiet Replay action */}
      <header className="relative z-20 mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 pt-6 pb-4 sm:px-10">
        <a
          href="#collection"
          className="font-serif text-[15px] font-medium tracking-[0.22em] whitespace-nowrap text-[#2F3A28] uppercase shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B212E]"
        >
          Vow &amp; Verse
        </a>

        <nav className="hidden items-center gap-6 text-[13.5px] font-medium text-[#555C4E] md:flex">
          <a
            href="#collection"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#22291D]"
          >
            Collection
          </a>
          <a
            href="#guests"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#22291D]"
          >
            Guests
          </a>
          <a
            href="#how-it-works"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#22291D]"
          >
            Process
          </a>
          <a
            href="#pricing"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#22291D]"
          >
            Pricing
          </a>
          <a
            href="#questions"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#22291D]"
          >
            Questions
          </a>
        </nav>

        <button
          type="button"
          onClick={onReplayEnvelope}
          className="inline-flex min-h-[40px] cursor-pointer items-center text-[13px] font-medium whitespace-nowrap text-[#3F4B37] underline decoration-[#3F4B37]/40 underline-offset-4 transition-colors hover:text-[#6B212E] hover:decoration-[#6B212E] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B212E]"
        >
          Replay envelope
        </button>
      </header>

      {/* Featured suite: 01. The Collection — Olive Seal */}
      <div className="relative z-10 mx-auto flex max-w-[980px] flex-col items-center px-6 pt-10 pb-20 text-center sm:pt-14 sm:pb-28">
        <p className="featured-reveal text-[11.5px] font-medium tracking-[0.22em] text-[#5B6353] uppercase">
          {featured.kicker}
        </p>

        <h2
          className="featured-reveal mt-3 max-w-2xl font-serif text-[2.35rem] leading-[1.06] font-medium tracking-[-0.01em] text-[#3B4632] sm:text-[3.4rem]"
          style={{ textWrap: 'balance' }}
        >
          {featured.name}
        </h2>

        <p
          className="featured-reveal mt-4 max-w-md text-[15px] leading-[1.6] text-[#454D3E]"
          style={{ textWrap: 'balance' }}
        >
          {featured.description}
        </p>

        {/* Handset centerpiece with offset editorial Featuring caption */}
        <div className="featured-reveal relative mt-10 flex w-full flex-col items-center justify-center sm:mt-12">
          <DesignPhonePreview
            design={featured}
            size="featured"
            onClick={() => onOpenDemo(featured)}
          />

          <div className="mt-6 text-center md:absolute md:right-[calc(50%-328px)] md:bottom-8 md:mt-0 md:max-w-[168px] md:text-left">
            <p className="text-[12.5px] font-semibold tracking-[0.01em] text-[#2B3325]">
              Featuring
            </p>
            <p className="mt-1 text-[12.5px] leading-[1.5] text-[#555C4E]">
              {featured.featuring.join(' ')}
            </p>
          </div>
        </div>

        {/* Primary oxblood order button */}
        <div className="featured-reveal mt-9 flex flex-col items-center sm:mt-10">
          <button
            type="button"
            onClick={() => onOpenDemo(featured)}
            className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-[5px] bg-[#6B212E] px-8 py-2.5 text-[14.5px] font-medium whitespace-nowrap text-[#F6F4EF] shadow-[0_8px_20px_rgba(74,19,29,0.22)] transition-all duration-200 hover:bg-[#571824] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B212E] active:scale-[0.98] tabular-nums"
          >
            Order this design · {featured.priceLabel}
          </button>
        </div>
      </div>

      {/* Hairline divider separating featured showcase from complementary suites */}
      <div className="mx-auto max-w-[1120px] border-t border-[#DDD7CB]" />

      {/* Additional suites in the collection */}
      <div
        id="more-designs"
        className="secondary-suite-grid mx-auto max-w-[1120px] px-6 py-20 sm:px-10 sm:py-24"
      >
        <div className="mb-14 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11.5px] font-medium tracking-[0.2em] text-[#5B6353] uppercase">
              More From The Studio
            </p>
            <h3 className="mt-2 font-serif text-[2.15rem] leading-[1.1] font-medium text-[#2F3A28] sm:text-[2.6rem]">
              Five companion suites.
            </h3>
          </div>
          <button
            type="button"
            onClick={onSeeAllDesigns}
            className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] border border-[#3F4B37] px-5 py-2 text-[13.5px] font-medium whitespace-nowrap text-[#2F3A28] transition-colors duration-200 hover:bg-[#3F4B37] hover:text-[#F6F4EF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B212E]"
          >
            See all designs
          </button>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {secondary.map((design) => (
            <article
              key={design.id}
              className="secondary-suite-card flex h-full flex-col items-center text-center"
            >
              <DesignPhonePreview
                design={design}
                size="compact"
                onClick={() => onOpenDemo(design)}
              />

              <p className="mt-8 text-[11px] font-medium tracking-[0.2em] text-[#5B6353] uppercase">
                {design.kicker}
              </p>

              <h4
                className="mt-2 max-w-sm font-serif text-[1.8rem] leading-[1.12] font-medium text-[#2F3A28] sm:text-[1.95rem]"
                style={{ textWrap: 'balance' }}
              >
                {design.name}
              </h4>

              <p
                className="mt-3 max-w-sm text-[14.5px] leading-[1.6] text-[#555C4E]"
                style={{ textWrap: 'balance' }}
              >
                {design.description}
              </p>

              <p className="mt-3 text-[12.5px] text-[#6B7063]">
                {design.featuring.join(' ')}
              </p>

              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => onOpenDemo(design)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[5px] bg-[#6B212E] px-7 py-2 text-[14px] font-medium whitespace-nowrap text-[#F6F4EF] transition-colors duration-200 hover:bg-[#571824] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B212E]"
                >
                  Order this design
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
