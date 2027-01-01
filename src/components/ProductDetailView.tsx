import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  MapPin,
  Pause,
  Play,
} from 'lucide-react';
import {
  DesignId,
  getPackageById,
  InvitationDesign,
  PackageId,
  STUDIO_COPY,
  STUDIO_PACKAGES,
} from '../config/studio';
import { OgeeFrameSvg, OliveBranch, WaxSeal } from './BotanicalMarks';
import { OrderRequestForm } from './OrderRequestForm';

interface ProductDetailViewProps {
  design: InvitationDesign | null;
  onClose: () => void;
  onDesignChange: (designId: DesignId) => void;
  initialPackageId: PackageId;
  onPackageChange: (packageId: PackageId) => void;
  openOrderInitially?: boolean;
}

const DEMO_SCENES = [
  { id: 0, label: 'Cover' },
  { id: 1, label: 'Details' },
  { id: 2, label: 'Schedule' },
  { id: 3, label: 'RSVP' },
] as const;

/** Automated demo video walkthrough preview inside a realistic slim phone frame */
const DemoVideoPlayer: React.FC<{
  design: InvitationDesign;
}> = ({ design }) => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    setSceneIndex(0);
  }, [design.id]);

  useEffect(() => {
    if (design.demoVideoUrl || !isPlaying) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % DEMO_SCENES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [design.demoVideoUrl, isPlaying]);

  return (
    <div className="flex flex-col items-center">
      {/* Slim phone frame hosting real MP4 video or smooth animated walkthrough */}
      <div className="relative mx-auto w-[274px] sm:w-[292px] h-[542px] sm:h-[572px] rounded-[42px] bg-[#1D1F1C] p-[9px] device-shadow">
        <div
          className="pointer-events-none absolute inset-[1px] rounded-[41px] border border-white/15"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-[17px] left-1/2 z-20 h-[19px] w-[80px] -translate-x-1/2 rounded-full bg-[#111310]"
          aria-hidden="true"
        />

        <div
          className="relative flex h-full w-full flex-col overflow-hidden rounded-[34px]"
          style={{ backgroundColor: design.palette.cardBg }}
        >
          {design.demoVideoUrl ? (
            <video
              key={design.demoVideoUrl}
              src={design.demoVideoUrl}
              controls
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
              aria-label={`Demo video for ${design.name}`}
            />
          ) : (
            <>
              {/* Scene 0: Sealed cover */}
              <div
                aria-hidden={sceneIndex !== 0}
                className={`absolute inset-0 flex flex-col items-center justify-between px-6 pt-12 pb-16 text-center transition-all duration-700 ease-out ${
                  sceneIndex === 0
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none -translate-y-4 opacity-0'
                }`}
                style={{ backgroundColor: design.palette.cardBg }}
              >
                {design.themeVariant === 'olive' && (
                  <OgeeFrameSvg
                    className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)]"
                    stroke="#C5A970"
                    strokeOpacity={0.68}
                    strokeWidth={1.3}
                  />
                )}
                {design.themeVariant === 'rose' && (
                  <>
                    <div className="pointer-events-none absolute inset-3 border border-[#D6B4B8]/80" />
                    <div className="pointer-events-none absolute inset-[16px] border border-[#D6B4B8]/50" />
                  </>
                )}

                <div className="relative z-10 mt-8 flex flex-col items-center">
                  {design.themeVariant === 'olive' && (
                    <OliveBranch className="mb-4 h-12 w-28" tone="#6A7658" />
                  )}
                  <p
                    className="max-w-[165px] text-[9.5px] leading-[1.45] tracking-[0.18em] uppercase"
                    style={{ color: design.palette.mutedInk }}
                  >
                    {design.demo.coupleLine}
                  </p>
                  <div
                    className="mt-5 font-serif text-[2.35rem] leading-[1] font-medium"
                    style={{ color: design.palette.ink }}
                  >
                    <span className="block">{design.demo.partnerOne}</span>
                    <span className="my-1 block text-[1.45rem] font-normal italic"> &amp; </span>
                    <span className="block">{design.demo.partnerTwo}</span>
                  </div>
                  <p
                    className="mt-5 text-[11.5px] font-medium tabular-nums"
                    style={{ color: design.palette.mutedInk }}
                  >
                    {design.demo.dateDisplay}
                  </p>
                </div>

                <div className="relative z-10 flex flex-col items-center gap-2">
                  {design.themeVariant === 'olive' ? (
                    <WaxSeal size="sm" withTwine={false} />
                  ) : (
                    <span
                      className="text-[11px] font-medium underline underline-offset-4"
                      style={{ color: design.palette.accent }}
                    >
                      Open Invitation
                    </span>
                  )}
                </div>
              </div>

              {/* Scene 1: Welcome note & countdown */}
              <div
                aria-hidden={sceneIndex !== 1}
                className={`absolute inset-0 flex flex-col items-center justify-center px-6 pt-12 pb-16 text-center transition-all duration-700 ease-out ${
                  sceneIndex === 1
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-4 opacity-0'
                }`}
                style={{ backgroundColor: design.palette.cardBg }}
              >
                <p
                  className="text-[9.5px] tracking-[0.2em] uppercase"
                  style={{ color: design.palette.mutedInk }}
                >
                  {design.demo.venueCity}
                </p>
                <h4
                  className="mt-2 font-serif text-[2rem] leading-[1.06] font-medium"
                  style={{ color: design.palette.ink }}
                >
                  {design.demo.partnerOne} &amp; {design.demo.partnerTwo}
                </h4>
                <p
                  className="mt-4 text-[12.5px] leading-[1.65]"
                  style={{ color: design.palette.ink }}
                >
                  {design.demo.openingNote}
                </p>
                <div className="mt-6 w-full border-y border-[#DDD7CB] py-4">
                  <p className="text-[9.5px] tracking-[0.18em] text-[#5B6353] uppercase">
                    Save the date
                  </p>
                  <p
                    className="mt-1 font-serif text-[1.45rem] font-medium tabular-nums"
                    style={{ color: design.palette.accent }}
                  >
                    {design.demo.dateDisplay}
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-1.5 text-[11.5px] text-[#555C4E]">
                  <Calendar className="h-3.5 w-3.5 text-[#6B212E]" aria-hidden="true" />
                  <span>One-tap calendar save</span>
                </div>
              </div>

              {/* Scene 2: Venue & Schedule */}
              <div
                aria-hidden={sceneIndex !== 2}
                className={`absolute inset-0 flex flex-col justify-center px-6 pt-12 pb-16 text-left transition-all duration-700 ease-out ${
                  sceneIndex === 2
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-4 opacity-0'
                }`}
                style={{ backgroundColor: design.palette.cardBg }}
              >
                <div className="text-center">
                  <p className="text-[9.5px] tracking-[0.2em] text-[#5B6353] uppercase">
                    Order of the Day
                  </p>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#22291D]">
                    <MapPin className="h-3.5 w-3.5 text-[#6B212E]" aria-hidden="true" />
                    <span>{design.demo.venueName}</span>
                  </div>
                </div>
                <div className="mt-6 divide-y divide-[#E2DCD0] border-y border-[#E2DCD0]">
                  {design.demo.schedule.map((item) => (
                    <div key={item.time} className="flex items-baseline gap-3 py-3">
                      <span className="w-11 shrink-0 text-[11.5px] font-medium text-[#6B212E] tabular-nums">
                        {item.time}
                      </span>
                      <div>
                        <p className="text-[12.5px] font-medium text-[#22291D]">{item.title}</p>
                        <p className="text-[11px] text-[#555C4E]">{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-center text-[11px] text-[#636860]">
                  {design.demo.venueAddress}
                </p>
              </div>

              {/* Scene 3: RSVP Card */}
              <div
                aria-hidden={sceneIndex !== 3}
                className={`absolute inset-0 flex flex-col items-center justify-center px-6 pt-12 pb-16 text-center transition-all duration-700 ease-out ${
                  sceneIndex === 3
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-4 opacity-0'
                }`}
                style={{ backgroundColor: design.palette.cardBg }}
              >
                <p className="text-[9.5px] tracking-[0.22em] text-[#5B6353] uppercase">RSVP</p>
                <h4
                  className="mt-2 font-serif text-[2rem] leading-[1.1] font-medium"
                  style={{ color: design.palette.ink }}
                >
                  Will you join us?
                </h4>
                <p className="mt-3 text-[12px] leading-[1.55] text-[#555C4E]">
                  Responses arrive directly in your private couple dashboard.
                </p>
                <div className="mt-6 w-full space-y-2.5 text-left">
                  <div className="rounded-[4px] border border-[#CCC5B6] bg-white/80 px-3 py-2 text-[11.5px] text-[#5B6353]">
                    Full name
                  </div>
                  <div className="rounded-[4px] border border-[#CCC5B6] bg-white/80 px-3 py-2 text-[11.5px] text-[#5B6353]">
                    Number of guests
                  </div>
                  <div
                    className="mt-3 rounded-[4px] px-4 py-2.5 text-center text-[12px] font-medium text-[#F6F4EF]"
                    style={{ backgroundColor: design.palette.accent }}
                  >
                    Confirm Attendance
                  </div>
                </div>
              </div>

              {/* Integrated subtle player control bar inside bottom bezel */}
              <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between gap-2 border-t border-[#DDD7CB]/80 bg-[#FBF9F4]/92 px-3.5 py-2.5 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause demo walkthrough' : 'Play demo walkthrough'}
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-[#2F3A28] transition-colors hover:bg-[#EAE5D8] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6B212E]"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>

                <div className="flex flex-1 items-center gap-1.5">
                  {DEMO_SCENES.map((scene) => (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => setSceneIndex(scene.id)}
                      aria-label={`Jump to ${scene.label} preview`}
                      className="group flex flex-1 cursor-pointer flex-col items-center gap-1 py-1 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#6B212E]"
                    >
                      <span
                        className={`h-[3px] w-full rounded-full transition-colors ${
                          scene.id === sceneIndex ? 'bg-[#6B212E]' : 'bg-[#CCC5B6] group-hover:bg-[#9C9688]'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <span className="w-10 shrink-0 text-right text-[10.5px] font-medium text-[#555C4E] tabular-nums">
                  0{sceneIndex + 1}/04
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Subtle caption below the video demo */}
      <p className="mt-5 text-[12.5px] text-[#636860]">
        {design.demoVideoUrl ? 'Demo walkthrough video' : `Walkthrough preview · ${DEMO_SCENES[sceneIndex].label}`}
      </p>
    </div>
  );
};

/** Full-screen editorial Product Details Page for a selected design */
export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  design,
  onClose,
  onDesignChange,
  initialPackageId,
  onPackageChange,
  openOrderInitially = false,
}) => {
  const [showOrderForm, setShowOrderForm] = useState(openOrderInitially);
  const [selectedPkgId, setSelectedPkgId] = useState<PackageId>(initialPackageId);
  const [formDesignId, setFormDesignId] = useState<DesignId>(design?.id ?? 'olive-seal');
  const backBtnRef = useRef<HTMLButtonElement>(null);
  const formHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!design) return;
    setSelectedPkgId(initialPackageId);
    setFormDesignId(design.id);
    setShowOrderForm(openOrderInitially);
    backBtnRef.current?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [design?.id]);

  useEffect(() => {
    if (!design) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [design]);

  useEffect(() => {
    if (showOrderForm) {
      formHeadingRef.current?.focus();
    }
  }, [showOrderForm]);

  if (!design) return null;

  const activePackage = getPackageById(selectedPkgId);

  const handlePackageSelect = (id: PackageId) => {
    setSelectedPkgId(id);
    onPackageChange(id);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      className="paper-linen fixed inset-0 z-50 flex flex-col overflow-y-auto text-[#22291D]"
    >
      {/* Clean single-row top navigation bar */}
      <header className="sticky top-0 z-30 border-b border-[#DDD7CB] bg-[#F6F4EF]/95 px-6 py-4 backdrop-blur-sm sm:px-10">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-6">
          <button
            ref={backBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-[13.5px] font-medium whitespace-nowrap text-[#2F3A28] transition-colors hover:text-[#6B212E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B212E]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to collection</span>
          </button>

          <span className="font-serif text-[14px] font-medium tracking-[0.22em] whitespace-nowrap text-[#2F3A28] uppercase">
            {STUDIO_COPY.brandName}
          </span>
        </div>
      </header>

      {/* Main 2-column Product Page Layout: Left = Description / Form, Right = Demo Video & Link */}
      <div className="mx-auto grid w-full max-w-[1180px] flex-1 grid-cols-1 items-start gap-12 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:gap-16">
        {/* LEFT COLUMN: Product details & details list, or Order form after clicking Order */}
        <div className="order-2 lg:order-1 lg:col-span-7">
          {!showOrderForm ? (
            <div>
              <p className="text-[11.5px] font-medium tracking-[0.22em] text-[#5B6353] uppercase">
                {design.kicker}
              </p>

              <h1
                id="product-detail-title"
                className="mt-3 font-serif text-[2.85rem] leading-[1.03] font-medium tracking-[-0.01em] text-[#2F3A28] sm:text-[3.85rem]"
                style={{ textWrap: 'balance' }}
              >
                {design.name}
              </h1>

              <div className="mt-5 max-w-xl space-y-4 text-[15.5px] leading-[1.68] text-[#454D3E]">
                {design.fullDescription.split('\n\n').map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Package selector — restricted to offers available for this design */}
              <div className="mt-9">
                <p className="text-[12px] font-medium tracking-[0.14em] text-[#5B6353] uppercase">
                  {design.availablePackages.length === 1 ? 'Included Offer' : 'Choose Package'}
                </p>
                {design.availablePackages.length === 1 ? (
                  <div className="mt-3 inline-flex items-baseline gap-3 rounded-[6px] border border-[#6B212E] bg-[#FBF9F4] px-5 py-3.5">
                    <span className="text-[14px] font-medium text-[#22291D]">
                      {activePackage.name} only
                    </span>
                    <span className="font-serif text-[1.55rem] leading-none font-medium text-[#6B212E] tabular-nums">
                      {design.priceLabel}
                    </span>
                  </div>
                ) : (
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {STUDIO_PACKAGES.filter((pkg) =>
                      design.availablePackages.includes(pkg.id),
                    ).map((pkg) => {
                      const active = pkg.id === selectedPkgId;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => handlePackageSelect(pkg.id)}
                          aria-pressed={active}
                          className={`flex cursor-pointer flex-col items-start rounded-[6px] border px-4 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B212E] ${
                            active
                              ? 'border-[#6B212E] bg-[#FBF9F4]'
                              : 'border-[#DDD7CB] bg-transparent hover:border-[#B6AE9C]'
                          }`}
                        >
                          <span className="text-[13.5px] font-medium text-[#22291D]">
                            {pkg.name}
                          </span>
                          <span className="mt-1 font-serif text-[1.45rem] leading-none font-medium text-[#6B212E] tabular-nums">
                            {pkg.priceLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Included features & design specifics */}
              <div className="mt-9 border-t border-[#DDD7CB] pt-7">
                <p className="text-[12px] font-medium tracking-[0.14em] text-[#5B6353] uppercase">
                  {design.includedItems ? "What's included" : `Included with ${activePackage.name}`}
                </p>
                {design.includedItems ? (
                  <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                    {design.includedItems.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#2B3325]"
                      >
                        <Check
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#3F4B37]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                    {activePackage.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#2B3325]"
                      >
                        <Check
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#3F4B37]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                    <li className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#2B3325]">
                      <Check
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-[#3F4B37]"
                        aria-hidden="true"
                      />
                      <span>{activePackage.revisionCopy}</span>
                    </li>
                    {activePackage.hostingCopy && (
                      <li className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#2B3325]">
                        <Check
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#3F4B37]"
                          aria-hidden="true"
                        />
                        <span>{activePackage.hostingCopy}</span>
                      </li>
                    )}
                  </ul>
                )}
              </div>

              {/* Design highlights */}
              <div className="mt-7 border-t border-[#DDD7CB] pt-7">
                <p className="text-[12px] font-medium tracking-[0.14em] text-[#5B6353] uppercase">
                  Suite Details
                </p>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[#555C4E]">
                  {design.featuring.join(' ')} Sample sections include{' '}
                  {design.demo.extras.join(', ')}.
                </p>
              </div>

              {/* Primary Order button */}
              <div className="mt-9 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
                <button
                  type="button"
                  onClick={() => setShowOrderForm(true)}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[5px] bg-[#6B212E] px-8 py-3 text-[15px] font-medium whitespace-nowrap text-[#F6F4EF] shadow-[0_8px_20px_rgba(74,19,29,0.2)] transition-colors hover:bg-[#571824] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B212E] sm:w-auto"
                >
                  <span>
                    Order this design ·{' '}
                    {design.availablePackages.length === 1
                      ? design.priceLabel
                      : activePackage.priceLabel}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-1 text-[13px] leading-[1.55] text-[#5B6353]">
                <p>{STUDIO_COPY.deliveryNote}</p>
                <p>{STUDIO_COPY.refundNote}</p>
              </div>
            </div>
          ) : (
            <div>
              <button
                type="button"
                onClick={() => setShowOrderForm(false)}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[#3F4B37] underline decoration-[#3F4B37]/40 underline-offset-4 transition-colors hover:text-[#6B212E]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to {design.name} details</span>
              </button>

              <h2
                ref={formHeadingRef}
                tabIndex={-1}
                className="mt-4 font-serif text-[2.35rem] leading-[1.08] font-medium text-[#2F3A28] focus:outline-none sm:text-[2.85rem]"
              >
                Enter your order details.
              </h2>
              <p className="mt-2.5 max-w-lg text-[14.5px] leading-[1.6] text-[#555C4E]">
                Requesting <span className="font-medium text-[#22291D]">{design.name}</span> with{' '}
                <span className="font-medium text-[#22291D]">
                  {activePackage.name} (
                  {design.availablePackages.length === 1
                    ? design.priceLabel
                    : activePackage.priceLabel}
                  )
                </span>
                . No payment is taken here—we confirm on WhatsApp first.
              </p>

              <div className="mt-7">
                <OrderRequestForm
                  idPrefix="product-order"
                  compact
                  selectedPackageId={selectedPkgId}
                  selectedDesignId={formDesignId}
                  onPackageChange={handlePackageSelect}
                  onDesignChange={(nextId) => {
                    setFormDesignId(nextId);
                    onDesignChange(nextId);
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Demo video player */}
        <aside className="order-1 lg:sticky lg:top-24 lg:order-2 lg:col-span-5">
          <DemoVideoPlayer design={design} />
        </aside>
      </div>
    </div>
  );
};
