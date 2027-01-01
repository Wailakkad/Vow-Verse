import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import {
  DesignId,
  getDesignById,
  INVITATION_DESIGNS,
  PackageId,
  STUDIO_COPY,
  STUDIO_PACKAGES,
} from '../config/studio';
import { orderRequestSchema, OrderSuccessResponse } from '../config/validation';

interface OrderRequestFormProps {
  selectedPackageId: PackageId;
  selectedDesignId: DesignId;
  onPackageChange: (id: PackageId) => void;
  onDesignChange: (id: DesignId) => void;
  idPrefix?: string;
  compact?: boolean;
}

interface FormFields {
  name: string;
  whatsapp: string;
  email: string;
  weddingDate: string;
  message: string;
  website: string; // hidden honeypot
}

const EMPTY_FIELDS: FormFields = {
  name: '',
  whatsapp: '',
  email: '',
  weddingDate: '',
  message: '',
  website: '',
};

/** Reusable validated order request form backed by POST /api/orders and SQLite */
export const OrderRequestForm: React.FC<OrderRequestFormProps> = ({
  selectedPackageId,
  selectedDesignId,
  onPackageChange,
  onDesignChange,
  idPrefix = 'order',
  compact = false,
}) => {
  const [fields, setFields] = useState<FormFields>(EMPTY_FIELDS);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<OrderSuccessResponse | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const submittingRef = useRef(false);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (confirmation) {
      successHeadingRef.current?.focus();
    }
  }, [confirmation]);

  const updateField = (key: keyof FormFields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (formError) setFormError(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current) return;

    setFormError(null);
    setFieldErrors({});

    const candidate = {
      ...fields,
      packageId: selectedPackageId,
      designId: selectedDesignId,
    };

    const localCheck = orderRequestSchema.safeParse(candidate);
    if (!localCheck.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of localCheck.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setFormError('Please check the highlighted fields before sending your request.');
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(candidate),
      });

      let data: Partial<OrderSuccessResponse> & {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      } = {};
      try {
        data = await response.json();
      } catch {
        // Non-JSON response means save status cannot be confirmed
      }

      if (!response.ok || data.ok !== true || !data.requestNumber || data.status !== 'New') {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFormError(
          data.error ||
            'We could not save your request right now. Please try again in a moment.',
        );
        return;
      }

      setConfirmation(data as OrderSuccessResponse);
      setFields(EMPTY_FIELDS);
      setCopiedSummary(false);
    } catch {
      setFormError(
        'Connection interrupted before your request could be saved. Please check your connection and try again.',
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.whatsappMessage);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const inputBase =
    'mt-1.5 w-full min-h-[46px] rounded-[5px] border bg-[#FBF9F4] px-3.5 py-2.5 text-[15px] text-[#22291D] placeholder:text-[#8A877B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[#6B212E]';

  if (confirmation) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`rounded-[8px] border border-[#3F4B37]/30 bg-[#FBF9F4] text-center ${
          compact ? 'p-6 sm:p-7' : 'p-7 sm:p-10'
        }`}
      >
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#3F4B37] text-[#F6F4EF]">
          <Check className="h-5 w-5" aria-hidden="true" />
        </div>

        <h3
          ref={successHeadingRef}
          tabIndex={-1}
          className="mt-5 font-serif text-[2.1rem] leading-[1.1] font-medium text-[#2F3A28] focus:outline-none"
        >
          Request received.
        </h3>

        <p className="mt-3 text-[14.5px] leading-[1.6] text-[#555C4E]">
          Saved with status <span className="font-medium text-[#22291D]">{confirmation.status}</span>{' '}
          for <span className="font-medium text-[#22291D]">{confirmation.designName}</span> (
          {confirmation.packageName}).
        </p>

        <div className="mx-auto mt-6 inline-block border-y border-[#DDD7CB] px-6 py-3">
          <p className="text-[11px] tracking-[0.2em] text-[#5B6353] uppercase">Request Number</p>
          <p className="mt-1 font-mono text-[1.2rem] font-medium tracking-[0.04em] text-[#22291D] tabular-nums">
            {confirmation.requestNumber}
          </p>
        </div>

        <div className="mt-7 flex flex-col items-center gap-3">
          {confirmation.whatsappUrl ? (
            <a
              href={confirmation.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full max-w-xs items-center justify-center gap-2 rounded-[5px] bg-[#6B212E] px-6 py-2.5 text-[14.5px] font-medium whitespace-nowrap text-[#F6F4EF] transition-colors hover:bg-[#571824] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B212E]"
            >
              <span>Continue on WhatsApp</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <div className="w-full rounded-[6px] border border-[#DDD7CB] bg-[#F3F0E8] p-4 text-left text-[13px] leading-[1.55] text-[#454D3E]">
              <p className="font-medium text-[#22291D]">WhatsApp number not configured yet</p>
              <p className="mt-1">
                Add <span className="font-mono text-[12px]">WHATSAPP_NUMBER</span> to your{' '}
                <span className="font-mono text-[12px]">.env</span> file to enable the direct
                button. Your prefilled message is ready to copy below:
              </p>
              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-[4px] bg-[#FBF9F4] p-3 font-sans text-[12.5px] text-[#22291D]">
                {confirmation.whatsappMessage}
              </pre>
              <button
                type="button"
                onClick={handleCopySummary}
                className="mt-3 inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-[4px] border border-[#CCC5B6] bg-[#FBF9F4] px-3.5 py-1.5 text-[12.5px] font-medium text-[#22291D] transition-colors hover:bg-[#EFECE4]"
              >
                {copiedSummary ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#3F4B37]" aria-hidden="true" />
                    <span>Copied message</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy WhatsApp message</span>
                  </>
                )}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="mt-2 inline-flex min-h-[40px] cursor-pointer items-center text-[13px] font-medium text-[#3F4B37] underline decoration-[#3F4B37]/40 underline-offset-4 transition-colors hover:text-[#6B212E]"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`space-y-5 rounded-[8px] border border-[#DDD7CB] bg-[#FBF9F4] ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-9'
      }`}
    >
      {formError && (
        <div
          role="alert"
          className="rounded-[5px] border border-[#6B212E]/35 bg-[#6B212E]/6 px-4 py-3 text-[13.5px] leading-[1.5] text-[#5C1925]"
        >
          {formError}
        </div>
      )}

      {/* Honeypot anti-spam field — invisible to human users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Leave this field empty</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={fields.website}
          onChange={(e) => updateField('website', e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-[13.5px] font-medium text-[#22291D]"
          >
            Your name <span className="text-[#6B212E]">*</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Clara Martin"
            value={fields.name}
            onChange={(e) => updateField('name', e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? `${idPrefix}-name-error` : undefined}
            className={`${inputBase} ${fieldErrors.name ? 'border-[#6B212E]' : 'border-[#CCC5B6]'}`}
          />
          {fieldErrors.name && (
            <p id={`${idPrefix}-name-error`} className="mt-1 text-[12.5px] text-[#6B212E]">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-whatsapp`}
            className="block text-[13.5px] font-medium text-[#22291D]"
          >
            WhatsApp with country code <span className="text-[#6B212E]">*</span>
          </label>
          <input
            id={`${idPrefix}-whatsapp`}
            name="whatsapp"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+33 6 12 34 56 78"
            value={fields.whatsapp}
            onChange={(e) => updateField('whatsapp', e.target.value)}
            aria-invalid={Boolean(fieldErrors.whatsapp)}
            aria-describedby={fieldErrors.whatsapp ? `${idPrefix}-whatsapp-error` : undefined}
            className={`${inputBase} tabular-nums ${
              fieldErrors.whatsapp ? 'border-[#6B212E]' : 'border-[#CCC5B6]'
            }`}
          />
          {fieldErrors.whatsapp && (
            <p id={`${idPrefix}-whatsapp-error`} className="mt-1 text-[12.5px] text-[#6B212E]">
              {fieldErrors.whatsapp}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-[13.5px] font-medium text-[#22291D]"
          >
            Email <span className="font-normal text-[#636860]">(optional)</span>
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="clara@domain.com"
            value={fields.email}
            onChange={(e) => updateField('email', e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? `${idPrefix}-email-error` : undefined}
            className={`${inputBase} ${
              fieldErrors.email ? 'border-[#6B212E]' : 'border-[#CCC5B6]'
            }`}
          />
          {fieldErrors.email && (
            <p id={`${idPrefix}-email-error`} className="mt-1 text-[12.5px] text-[#6B212E]">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-date`}
            className="block text-[13.5px] font-medium text-[#22291D]"
          >
            Wedding date <span className="text-[#6B212E]">*</span>
          </label>
          <input
            id={`${idPrefix}-date`}
            name="weddingDate"
            type="date"
            required
            value={fields.weddingDate}
            onChange={(e) => updateField('weddingDate', e.target.value)}
            aria-invalid={Boolean(fieldErrors.weddingDate)}
            aria-describedby={fieldErrors.weddingDate ? `${idPrefix}-date-error` : undefined}
            className={`${inputBase} tabular-nums ${
              fieldErrors.weddingDate ? 'border-[#6B212E]' : 'border-[#CCC5B6]'
            }`}
          />
          {fieldErrors.weddingDate && (
            <p id={`${idPrefix}-date-error`} className="mt-1 text-[12.5px] text-[#6B212E]">
              {fieldErrors.weddingDate}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${idPrefix}-package`}
            className="block text-[13.5px] font-medium text-[#22291D]"
          >
            Package <span className="text-[#6B212E]">*</span>
          </label>
              <select
                id={`${idPrefix}-package`}
                name="packageId"
                value={selectedPackageId}
                onChange={(e) => onPackageChange(e.target.value as PackageId)}
                aria-invalid={Boolean(fieldErrors.packageId)}
                className={`${inputBase} ${
                  fieldErrors.packageId ? 'border-[#6B212E]' : 'border-[#CCC5B6]'
                }`}
              >
                {STUDIO_PACKAGES.filter((pkg) =>
                  getDesignById(selectedDesignId).availablePackages.includes(pkg.id),
                ).map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name} ({pkg.priceLabel})
                  </option>
                ))}
              </select>
          {fieldErrors.packageId && (
            <p className="mt-1 text-[12.5px] text-[#6B212E]">{fieldErrors.packageId}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-design`}
            className="block text-[13.5px] font-medium text-[#22291D]"
          >
            Design <span className="text-[#6B212E]">*</span>
          </label>
          <select
            id={`${idPrefix}-design`}
            name="designId"
            value={selectedDesignId}
            onChange={(e) => {
              const nextDesignId = e.target.value as DesignId;
              const nextDesign = getDesignById(nextDesignId);
              onDesignChange(nextDesignId);
              if (!nextDesign.availablePackages.includes(selectedPackageId)) {
                onPackageChange(nextDesign.defaultPackageId);
              }
            }}
            aria-invalid={Boolean(fieldErrors.designId)}
            className={`${inputBase} ${
              fieldErrors.designId ? 'border-[#6B212E]' : 'border-[#CCC5B6]'
            }`}
          >
            {INVITATION_DESIGNS.map((design) => (
              <option key={design.id} value={design.id}>
                {design.name}
              </option>
            ))}
          </select>
          {fieldErrors.designId && (
            <p className="mt-1 text-[12.5px] text-[#6B212E]">{fieldErrors.designId}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-message`}
          className="block text-[13.5px] font-medium text-[#22291D]"
        >
          Message <span className="font-normal text-[#636860]">(optional)</span>
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          rows={compact ? 2 : 3}
          maxLength={1200}
          placeholder="Share your venue city, preferred language, or any questions."
          value={fields.message}
          onChange={(e) => updateField('message', e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? `${idPrefix}-message-error` : undefined}
          className={`${inputBase} ${compact ? 'min-h-[82px]' : 'min-h-[100px]'} resize-y ${
            fieldErrors.message ? 'border-[#6B212E]' : 'border-[#CCC5B6]'
          }`}
        />
        {fieldErrors.message && (
          <p id={`${idPrefix}-message-error`} className="mt-1 text-[12.5px] text-[#6B212E]">
            {fieldErrors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[5px] bg-[#6B212E] px-6 py-3 text-[15px] font-medium whitespace-nowrap text-[#F6F4EF] transition-colors duration-200 hover:bg-[#571824] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B212E] disabled:cursor-not-allowed disabled:opacity-65"
      >
        <span>{isSubmitting ? 'Saving your request…' : 'Send request'}</span>
        {!isSubmitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
      </button>

      <p className="text-center text-[12.5px] leading-[1.55] text-[#636860]">
        {STUDIO_COPY.deliveryNote} {STUDIO_COPY.refundNote}
      </p>
    </form>
  );
};
