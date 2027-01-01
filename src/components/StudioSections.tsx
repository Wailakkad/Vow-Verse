import React, { useState } from 'react';
import { Calendar, Check, ExternalLink, Image, MailOpen, MapPin, Minus, Plus } from 'lucide-react';
import {
  PackageId,
  STUDIO_COPY,
  STUDIO_PACKAGES,
  StudioPackage,
} from '../config/studio';
import { BrandCrest } from './BotanicalMarks';

const GUEST_EXPERIENCE_ITEMS = [
  {
    index: '01',
    icon: MailOpen,
    title: 'An opening guests remember',
    description:
      'Your invitation arrives inside a digital envelope sealed with your monogram, opening cleanly on phones and desktops with optional music.',
  },
  {
    index: '02',
    icon: Calendar,
    title: 'Date, countdown & calendar add',
    description:
      'Guests see the date clearly at a glance, watch the days approach, and save the event straight to their calendar in one tap.',
  },
  {
    index: '03',
    icon: MapPin,
    title: 'Venue map & schedule',
    description:
      'Ceremony times, reception details, directions, and up to three extra sections such as dress code, stays, or weekend notes.',
  },
  {
    index: '04',
    icon: Image,
    title: 'Photos & private RSVP dashboard',
    description:
      'Share engagement photographs and collect guest responses in one calm form backed by your own private dashboard.',
  },
];

export const WhatGuestsSeeSection: React.FC = () => (
  <section
    id="guests"
    className="paper-linen border-t border-[#DDD7CB] px-6 py-20 sm:px-10 sm:py-28"
  >
    <div className="mx-auto max-w-[1120px]">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-[11.5px] font-medium tracking-[0.2em] text-[#5B6353] uppercase">
            What Guests See
          </p>
          <h2
            className="mt-3 font-serif text-[2.45rem] leading-[1.06] font-medium text-[#2F3A28] sm:text-[3.1rem]"
            style={{ textWrap: 'balance' }}
          >
            Everything they need, inside one link.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-[1.65] text-[#555C4E]">
            No app downloads, no attachments lost in group chats, and no guessing where to be. You
            send a single link on WhatsApp, text, or email and guests open a calm, mobile-ready
            invitation.
          </p>
        </div>

        <div className="divide-y divide-[#DDD7CB] border-y border-[#DDD7CB] lg:col-span-7">
          {GUEST_EXPERIENCE_ITEMS.map(({ index, icon: Icon, title, description }) => (
            <div key={index} className="flex items-start gap-5 py-6 sm:gap-6 sm:py-7">
              <span className="mt-0.5 shrink-0 font-serif text-[1.15rem] text-[#6B212E] tabular-nums">
                {index}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0 text-[#5B6353]" aria-hidden="true" />
                  <h3 className="font-serif text-[1.45rem] leading-[1.2] font-medium text-[#22291D]">
                    {title}
                  </h3>
                </div>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#555C4E]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const HowItWorksSection: React.FC = () => (
  <section
    id="how-it-works"
    className="paper-olive px-6 py-20 text-[#F6F4EF] sm:px-10 sm:py-28"
  >
    <div className="mx-auto max-w-[1120px]">
      <div className="max-w-xl">
        <p className="text-[11.5px] font-medium tracking-[0.2em] text-[#D9C59C] uppercase">
          How It Works
        </p>
        <h2
          className="mt-3 font-serif text-[2.45rem] leading-[1.06] font-medium text-[#F6F4EF] sm:text-[3.15rem]"
          style={{ textWrap: 'balance' }}
        >
          Three calm steps from request to link.
        </h2>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-10 border-t border-white/15 pt-12 md:grid-cols-3 md:gap-12">
        {STUDIO_COPY.steps.map((step, idx) => (
          <div key={step} className="flex flex-col">
            <span className="font-serif text-[2.1rem] leading-none text-[#D9C59C] tabular-nums">
              0{idx + 1}
            </span>
            <p className="mt-4 max-w-xs font-serif text-[1.45rem] leading-[1.3] font-normal text-[#F6F4EF]">
              {step}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 text-[14px] leading-[1.6] text-[#E4DFD2] sm:grid-cols-2">
        <p>
          <span className="font-medium text-[#F6F4EF]">Delivery: </span>
          {STUDIO_COPY.deliveryNote}
        </p>
        <p>
          <span className="font-medium text-[#F6F4EF]">Refunds: </span>
          {STUDIO_COPY.refundNote}
        </p>
      </div>
    </div>
  </section>
);

interface PricingSectionProps {
  onSelectPackage: (packageId: PackageId) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPackage }) => (
  <section id="pricing" className="paper-linen px-6 py-20 sm:px-10 sm:py-28">
    <div className="mx-auto max-w-[1120px]">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11.5px] font-medium tracking-[0.2em] text-[#5B6353] uppercase">
          Pricing
        </p>
        <h2
          className="mt-3 font-serif text-[2.5rem] leading-[1.06] font-medium text-[#2F3A28] sm:text-[3.25rem]"
          style={{ textWrap: 'balance' }}
        >
          Simple studio packages.
        </h2>
        <p className="mt-4 text-[15px] leading-[1.6] text-[#555C4E]">
          Done for you from start to finish. No hidden subscriptions or software to learn.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
        {STUDIO_PACKAGES.map((pkg: StudioPackage) => {
          const isSignature = pkg.id === 'signature';
          return (
            <article
              key={pkg.id}
              className={`flex h-full flex-col justify-between rounded-[8px] border p-7 sm:p-8 ${
                isSignature
                  ? 'border-[#6B212E] bg-[#FBF9F4]'
                  : 'border-[#DDD7CB] bg-[#F6F4EF]'
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-[1.95rem] leading-none font-medium text-[#22291D]">
                    {pkg.name}
                  </h3>
                  <span className="shrink-0 font-serif text-[1.75rem] leading-none font-medium text-[#6B212E] tabular-nums">
                    {pkg.priceLabel}
                  </span>
                </div>

                <p className="mt-4 text-[14px] leading-[1.6] text-[#555C4E]">{pkg.summary}</p>

                <div className="my-6 border-t border-[#E2DCD0]" />

                <ul className="space-y-3">
                  {pkg.features.map((feature) => (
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
                    <span>{pkg.revisionCopy}</span>
                  </li>
                  {pkg.hostingCopy && (
                    <li className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#2B3325]">
                      <Check
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-[#3F4B37]"
                        aria-hidden="true"
                      />
                      <span>{pkg.hostingCopy}</span>
                    </li>
                  )}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(pkg.id)}
                className={`mt-8 inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-[5px] px-6 py-2.5 text-[14px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B212E] ${
                  isSignature
                    ? 'bg-[#6B212E] text-[#F6F4EF] hover:bg-[#571824]'
                    : 'border border-[#3F4B37] text-[#2F3A28] hover:bg-[#3F4B37] hover:text-[#F6F4EF]'
                }`}
              >
                Request {pkg.name}
              </button>
            </article>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-center justify-center gap-2 text-center text-[13.5px] text-[#555C4E] sm:flex-row sm:gap-6">
        <span>{STUDIO_COPY.deliveryNote}</span>
        <span className="hidden text-[#BFB7A7] sm:inline" aria-hidden="true">
          ·
        </span>
        <span>{STUDIO_COPY.refundNote}</span>
      </div>
    </div>
  </section>
);

export const QuestionsSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="questions"
      className="border-t border-[#DDD7CB] bg-[#EFECE4] px-6 py-20 sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-[780px]">
        <div className="text-center">
          <p className="text-[11.5px] font-medium tracking-[0.2em] text-[#5B6353] uppercase">
            Questions
          </p>
          <h2 className="mt-3 font-serif text-[2.35rem] leading-[1.08] font-medium text-[#2F3A28] sm:text-[2.9rem]">
            Practical details before you send a request.
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[#D6CFC0] border-y border-[#D6CFC0]">
          {STUDIO_COPY.faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;
            return (
              <div key={item.question}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#6B212E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B212E]"
                >
                  <span className="font-serif text-[1.35rem] leading-[1.3] font-medium text-[#22291D]">
                    {item.question}
                  </span>
                  <span className="shrink-0 text-[#5B6353]" aria-hidden="true">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-6 text-[14.5px] leading-[1.65] text-[#4E5547]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface StudioFooterProps {
  instagramUrl: string | null;
}

export const StudioFooter: React.FC<StudioFooterProps> = ({ instagramUrl }) => (
  <footer className="border-t border-[#3F4B37]/25 bg-[#293223] px-6 py-14 text-[#E6E2D6] sm:px-10">
    <div className="mx-auto flex max-w-[1120px] flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
      <div className="flex flex-col items-center md:items-start">
        <div className="flex items-center gap-2.5">
          <BrandCrest className="h-6 w-8" />
          <span className="font-serif text-[14px] tracking-[0.24em] text-[#F6F4EF] uppercase">
            {STUDIO_COPY.brandName}
          </span>
        </div>
        <p className="mt-2.5 text-[13px] text-[#C8C3B4]">
          {STUDIO_COPY.subline}
        </p>
      </div>

      <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-[#D8D3C5]">
        <a href="#collection" className="whitespace-nowrap transition-colors hover:text-[#F6F4EF]">
          Collection
        </a>
        <a href="#guests" className="whitespace-nowrap transition-colors hover:text-[#F6F4EF]">
          What guests see
        </a>
        <a
          href="#how-it-works"
          className="whitespace-nowrap transition-colors hover:text-[#F6F4EF]"
        >
          How it works
        </a>
        <a href="#pricing" className="whitespace-nowrap transition-colors hover:text-[#F6F4EF]">
          Pricing
        </a>
        <a href="#questions" className="whitespace-nowrap transition-colors hover:text-[#F6F4EF]">
          Questions
        </a>
        {instagramUrl && (
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-[#F6F4EF]"
          >
            <span>Instagram</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
      </nav>
    </div>

    <div className="mx-auto mt-10 flex max-w-[1120px] flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-[12px] text-[#B8B3A4] sm:flex-row">
      <p>© {new Date().getFullYear()} {STUDIO_COPY.brandName}</p>
      <p>{STUDIO_COPY.refundNote}</p>
    </div>
  </footer>
);
