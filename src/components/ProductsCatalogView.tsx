import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  getPackageById,
  INVITATION_DESIGNS,
  InvitationDesign,
  PackageId,
  STUDIO_COPY,
  STUDIO_PACKAGES,
} from '../config/studio';
import { DesignPhonePreview } from './DesignPhonePreview';

export type CatalogFilter = 'all' | PackageId;

interface ProductsCatalogViewProps {
  isOpen: boolean;
  activeFilter: CatalogFilter;
  onFilterChange: (filter: CatalogFilter) => void;
  onClose: () => void;
  onSelectDesign: (design: InvitationDesign, packageId: PackageId) => void;
}

/** Full-screen All Designs / Products page with package filtering */
export const ProductsCatalogView: React.FC<ProductsCatalogViewProps> = ({
  isOpen,
  activeFilter,
  onFilterChange,
  onClose,
  onSelectDesign,
}) => {
  const backBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    backBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const selectedPackage = activeFilter === 'all' ? null : getPackageById(activeFilter);

  const catalogOrder = new Map<string, number>([
    ['the-white-dove', 0],
    ['blooming-heart', 1],
    ['the-garden-door', 2],
    ['olive-seal', 3],
    ['rose-ribbon', 4],
    ['golden-thread', 5],
  ]);

  const displayedDesigns = (
    activeFilter === 'all'
      ? [...INVITATION_DESIGNS]
      : INVITATION_DESIGNS.filter((design) => design.availablePackages.includes(activeFilter))
  ).sort(
    (a, b) =>
      (catalogOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER) -
      (catalogOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalog-view-title"
      className="paper-linen fixed inset-0 z-40 flex flex-col overflow-y-auto text-[#22291D]"
    >
      {/* Top navigation bar */}
      <header className="sticky top-0 z-30 border-b border-[#DDD7CB] bg-[#F6F4EF]/95 px-6 py-4 backdrop-blur-sm sm:px-10">
        <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-6">
          <button
            ref={backBtnRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-[13.5px] font-medium whitespace-nowrap text-[#2F3A28] transition-colors hover:text-[#6B212E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B212E]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </button>

          <span className="font-serif text-[14px] font-medium tracking-[0.22em] whitespace-nowrap text-[#2F3A28] uppercase">
            {STUDIO_COPY.brandName}
          </span>
        </div>
      </header>

      <div className="mx-auto w-full max-w-[1180px] flex-1 px-6 py-12 sm:px-10 sm:py-16">
        {/* Heading reacting to selected package offer */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#DDD7CB] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11.5px] font-medium tracking-[0.22em] text-[#5B6353] uppercase">
              {selectedPackage ? `${selectedPackage.name} Offer` : 'The Full Collection'}
            </p>
            <h1
              id="catalog-view-title"
              className="mt-2.5 font-serif text-[2.6rem] leading-[1.04] font-medium text-[#2F3A28] sm:text-[3.5rem]"
              style={{ textWrap: 'balance' }}
            >
              {selectedPackage
                ? `${selectedPackage.name} designs · ${selectedPackage.priceLabel}`
                : 'All wedding invitation designs.'}
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-[1.6] text-[#555C4E]">
              {selectedPackage
                ? `${selectedPackage.summary} Every suite below can be crafted with your ${selectedPackage.name} package.`
                : 'Choose a design below to view its full details, demo video, and send your request.'}
            </p>
          </div>

          {/* Interactive offer filter segmented controls */}
          <div
            role="group"
            aria-label="Filter designs by package"
            className="flex flex-wrap items-center gap-1.5 rounded-[7px] border border-[#DDD7CB] bg-[#EFECE4] p-1"
          >
            <button
              type="button"
              onClick={() => onFilterChange('all')}
              aria-pressed={activeFilter === 'all'}
              className={`min-h-[38px] cursor-pointer rounded-[5px] px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B212E] ${
                activeFilter === 'all'
                  ? 'bg-[#FBF9F4] text-[#22291D] shadow-sm'
                  : 'text-[#555C4E] hover:text-[#22291D]'
              }`}
            >
              All
            </button>
            {STUDIO_PACKAGES.map((pkg) => {
              const active = activeFilter === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => onFilterChange(pkg.id)}
                  aria-pressed={active}
                  className={`min-h-[38px] cursor-pointer rounded-[5px] px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B212E] ${
                    active
                      ? 'bg-[#FBF9F4] text-[#22291D] shadow-sm'
                      : 'text-[#555C4E] hover:text-[#22291D]'
                  }`}
                >
                  {pkg.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Products grid */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {displayedDesigns.map((design) => {
            const targetPkgId: PackageId =
              activeFilter === 'all' ? design.defaultPackageId : activeFilter;
            const targetPkg = getPackageById(targetPkgId);
            const isRecommendedMatch =
              activeFilter !== 'all' &&
              activeFilter !== 'bespoke' &&
              design.defaultPackageId === activeFilter;

            return (
              <article
                key={design.id}
                className="flex h-full flex-col items-center text-center"
              >
                <DesignPhonePreview
                  design={design}
                  size="compact"
                  onClick={() => onSelectDesign(design, targetPkgId)}
                />

                <p className="mt-7 text-[11px] font-medium tracking-[0.2em] text-[#5B6353] uppercase">
                  {isRecommendedMatch ? `Made for ${targetPkg.name}` : design.kicker}
                </p>

                <h2
                  className="mt-2 max-w-xs font-serif text-[1.72rem] leading-[1.12] font-medium text-[#2F3A28]"
                  style={{ textWrap: 'balance' }}
                >
                  {design.name}
                </h2>

                <p
                  className="mt-2.5 max-w-xs text-[14px] leading-[1.6] text-[#555C4E]"
                  style={{ textWrap: 'balance' }}
                >
                  {design.description}
                </p>

                <p className="mt-3 text-[13px] font-medium text-[#3F4B37] tabular-nums">
                  {targetPkg.name} ·{' '}
                  {design.availablePackages.length === 1 ? design.priceLabel : targetPkg.priceLabel}
                </p>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectDesign(design, targetPkgId)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[5px] bg-[#6B212E] px-6 py-2 text-[14px] font-medium whitespace-nowrap text-[#F6F4EF] transition-colors duration-200 hover:bg-[#571824] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B212E]"
                  >
                    <span>Order this design</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Quiet delivery & refund terms at bottom */}
        <div className="mt-16 border-t border-[#DDD7CB] pt-8 text-center text-[13px] text-[#555C4E]">
          <span>{STUDIO_COPY.deliveryNote}</span>
          <span className="mx-2 text-[#BFB7A7]" aria-hidden="true">
            ·
          </span>
          <span>{STUDIO_COPY.refundNote}</span>
        </div>
      </div>
    </div>
  );
};
