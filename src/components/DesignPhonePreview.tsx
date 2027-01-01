import React from 'react';
import { InvitationDesign } from '../config/studio';
import { OgeeFrameSvg, OliveBranch, WaxSeal } from './BotanicalMarks';

interface DesignPhonePreviewProps {
  design: InvitationDesign;
  size?: 'featured' | 'compact';
  onClick?: () => void;
}

/** Realistic slim phone frame displaying a suite's invitation cover */
export const DesignPhonePreview: React.FC<DesignPhonePreviewProps> = ({
  design,
  size = 'featured',
  onClick,
}) => {
  const isFeatured = size === 'featured';
  const frameWidth = isFeatured ? 'w-[258px] sm:w-[274px]' : 'w-[228px] sm:w-[244px]';
  const aspectClass = isFeatured ? 'h-[504px] sm:h-[530px]' : 'h-[448px] sm:h-[472px]';

  const cardInner = (
    <div
      className={`relative mx-auto ${frameWidth} ${aspectClass} rounded-[40px] bg-[#1D1F1C] p-[9px] device-shadow transition-transform duration-300 group-hover:-translate-y-1`}
    >
      {/* Subtle titanium side edge sheen */}
      <div
        className="pointer-events-none absolute inset-[1px] rounded-[39px] border border-white/15"
        aria-hidden="true"
      />

      {/* Dynamic Island earpiece */}
      <div
        className="pointer-events-none absolute top-[17px] left-1/2 z-20 h-[19px] w-[78px] -translate-x-1/2 rounded-full bg-[#111310]"
        aria-hidden="true"
      />

      {/* Inner screen */}
      <div
        className="relative flex h-full w-full flex-col overflow-hidden rounded-[32px]"
        style={{ backgroundColor: design.palette.cardBg }}
      >
        {design.demoVideoUrl ? (
          <div className="relative h-full w-full bg-[#3F4B37]">
            <video
              key={design.demoVideoUrl}
              src={design.demoVideoUrl}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={`Demo video preview for ${design.name}`}
              className="h-full w-full object-cover object-top"
            />
          </div>
        ) : design.themeVariant === 'olive' ? (
          <div className="paper-linen relative flex h-full w-full flex-col items-center justify-between px-5 pt-11 pb-7 text-center">
            <OgeeFrameSvg
              className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)]"
              stroke="#C5A970"
              strokeOpacity={0.7}
              strokeWidth={1.35}
            />

            <div className="relative z-10 mt-6 flex flex-col items-center">
              <OliveBranch className="h-12 w-28" tone="#6A7658" />

              <p className="mt-4 max-w-[140px] text-[9px] leading-[1.45] tracking-[0.16em] text-[#5B6353] uppercase">
                {design.demo.coupleLine}
              </p>

              <div className="mt-3 font-serif text-[2.15rem] leading-[0.98] font-medium text-[#3F4A36] sm:text-[2.25rem]">
                <span className="block">{design.demo.partnerOne}</span>
                <span className="my-0.5 block font-serif text-[1.4rem] font-normal italic text-[#5B6353]">
                  &amp;
                </span>
                <span className="block">{design.demo.partnerTwo}</span>
              </div>

              <p className="mt-4 text-[11px] font-medium tracking-[0.04em] text-[#4E5647] tabular-nums">
                {design.demo.dateDisplay}
              </p>
            </div>

            <div className="relative z-10 mb-1 flex flex-col items-center gap-2">
              <WaxSeal size="sm" withTwine={false} />
              <span className="text-[11px] font-medium tracking-[0.03em] text-[#414B39]">
                Open Invitation
              </span>
            </div>
          </div>
        ) : null}

        {/* Rose Ribbon blush suite fallback */}
        {!design.demoVideoUrl && design.themeVariant === 'rose' && (
          <div className="paper-rose relative flex h-full w-full flex-col items-center justify-between px-6 pt-12 pb-8 text-center">
            <div className="pointer-events-none absolute inset-3 border border-[#D6B4B8]/80" />
            <div className="pointer-events-none absolute inset-[16px] border border-[#D6B4B8]/50" />

            <div className="relative z-10 mt-6 flex flex-col items-center">
              <span className="font-serif text-[11px] tracking-[0.22em] text-[#755B60] uppercase">
                E · M
              </span>
              <div className="my-5 h-px w-10 bg-[#D6B4B8]" />
              <p className="max-w-[150px] font-serif text-[13px] leading-[1.4] text-[#755B60] italic">
                {design.demo.coupleLine}
              </p>
              <div className="mt-6 font-serif text-[2.2rem] leading-[1.02] font-medium text-[#342326]">
                <span className="block">{design.demo.partnerOne}</span>
                <span className="my-1 block text-[1.15rem] font-normal italic text-[#755B60]">
                  and
                </span>
                <span className="block">{design.demo.partnerTwo}</span>
              </div>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-1.5">
              <p className="text-[10.5px] font-medium tracking-[0.14em] text-[#7E3544] uppercase tabular-nums">
                {design.demo.dateDisplay}
              </p>
              <p className="text-[10.5px] text-[#755B60]">{design.demo.venueCity}</p>
            </div>
          </div>
        )}

        {/* Golden Thread & The White Dove Save the Date fallback */}
        {!design.demoVideoUrl &&
          (design.themeVariant === 'gold' || design.themeVariant === 'dove') && (
          <div className="relative flex h-full w-full flex-col items-center justify-between bg-[#FDFBF6] px-6 pt-12 pb-8 text-center">
            <div className="flex flex-col items-center">
              <p className="text-[9px] tracking-[0.26em] text-[#636860] uppercase">
                Save the Date
              </p>
              <h4 className="mt-2 font-serif text-[1.95rem] leading-[1.05] font-medium text-[#1E221D]">
                {design.demo.partnerOne} &amp; {design.demo.partnerTwo}
              </h4>
            </div>

            {/* Clean framed portrait placeholder ready for couple photograph */}
            <div className="my-4 flex w-full flex-1 flex-col items-center justify-center border border-[#DDD7CB] bg-[#F1EFEA] px-4 py-6">
              <svg
                viewBox="0 0 64 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mb-2 h-8 w-10 text-[#9A9589]"
                aria-hidden="true"
              >
                <rect x="6" y="8" width="52" height="32" rx="1" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="22" cy="20" r="3.5" stroke="currentColor" strokeWidth="1.2" />
                <path
                  d="M12 36L24 25L33 33L42 23L52 36"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-[10px] tracking-[0.06em] text-[#636860]">
                Couple photo frame
              </span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <p className="text-[11px] font-medium tracking-[0.1em] text-[#2B3328] uppercase tabular-nums">
                {design.demo.dateDisplay}
              </p>
              <p className="text-[10.5px] text-[#636860]">{design.demo.venueCity}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`View details for ${design.name}`}
        className="group cursor-pointer rounded-[44px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B212E]"
      >
        {cardInner}
      </button>
    );
  }

  return cardInner;
};
