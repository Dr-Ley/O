"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EnquiryConsentFields } from "@/components/forms/EnquiryConsentFields";
import { ResidencyToggle } from "@/components/forms/ResidencyToggle";
import { trackEvent } from "@/lib/analytics";
import { enquiryMeta } from "@/lib/enquiry";
import { sendEnquiry } from "@/lib/forms";
import { bookingEnquirySchema, type BookingEnquiryValues } from "@/lib/validations";

const STEP_1_FIELDS: Array<keyof BookingEnquiryValues> = [
  "dates",
  "travellers",
  "residency",
  "stayStyle",
  "message",
];

function formatQueryMonth(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return "";

  const monthYearMatch = /^(\d{4})-(\d{2})$/.exec(trimmed);
  if (monthYearMatch) {
    const year = Number(monthYearMatch[1]);
    const monthIndex = Number(monthYearMatch[2]) - 1;
    if (monthIndex >= 0 && monthIndex <= 11) {
      return new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(
        new Date(year, monthIndex, 1),
      );
    }
  }

  return trimmed
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function BookingEnquiryPanel({
  packageTitle,
  destination,
  propertyName,
  enquiryType = "Safari",
}: {
  packageTitle: string;
  destination?: string;
  propertyName?: string;
  enquiryType?: string;
}) {
  const [step, setStep] = useState<1 | 2>(1);
  const [done, setDone] = useState(false);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [prefilledDestination, setPrefilledDestination] = useState("");
  const [prefilledMonth, setPrefilledMonth] = useState("");

  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const didMountRef = useRef(false);
  const headingId = useId();

  const form = useForm<BookingEnquiryValues>({
    resolver: zodResolver(bookingEnquirySchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      country: "",
      dates: "",
      travellers: "2",
      nationality: "",
      residency: "international",
      stayStyle: "",
      message: "",
      privacyAccepted: false,
      marketingConsent: false,
      whatsappConsent: false,
      website: "",
    },
  });

  useEffect(() => {
    void trackEvent("enquiry_start", { packageTitle, destination, propertyName, enquiryType });
  }, [packageTitle, destination, propertyName, enquiryType]);

  // Prefill travel month & destination from URL query params without requiring useSearchParams/Suspense
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);

    const rawMonth = params.get("month") ?? params.get("dates") ?? "";
    const formattedMonth = formatQueryMonth(rawMonth);

    const rawDest = params.get("destination") ?? "";
    const formattedDest = rawDest
      ? rawDest.replace(/[-_]+/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
      : "";

    if (formattedMonth) {
      setPrefilledMonth(formattedMonth);
      if (!form.getValues("dates")) {
        form.setValue("dates", formattedMonth, { shouldDirty: false });
      }
    }

    if (formattedDest) {
      setPrefilledDestination(formattedDest);
      if (!form.getValues("message") && (!destination || !destination.toLowerCase().includes(formattedDest.toLowerCase()))) {
        form.setValue("message", `Interested in visiting ${formattedDest}.`, { shouldDirty: false });
      }
    }
  }, [destination, form]);

  // Move focus to the step heading when switching steps for screen readers & keyboard users
  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    stepHeadingRef.current?.focus();
  }, [step]);

  const effectiveDestination = prefilledDestination || destination || "";

  async function handleNextStep() {
    setError("");
    const isStepOneValid = await form.trigger(STEP_1_FIELDS);
    if (isStepOneValid) {
      setStep(2);
    }
  }

  function handlePreviousStep() {
    setError("");
    setStep(1);
  }

  if (done) {
    const values = form.getValues();
    return (
      <div
        className="rounded-2xl border border-sand bg-cream p-6 shadow-sm transition-all duration-300"
        data-testid="booking-confirmation"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-forest text-xs text-cream">
            ✓
          </span>
          <p className="text-sm font-bold text-forest">Request sent</p>
        </div>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-forest">Quotation request sent</h2>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
          Thank you, <span className="font-medium text-forest">{values.name}</span>. Your note about{" "}
          <span className="font-medium">{packageTitle}</span> has been sent to African Home Adventure
          Safaris.
          {reference ? ` Reference ${reference}.` : ""} We aim to respond within 2 hours.
        </p>
      </div>
    );
  }

  const progressWidth = step === 1 ? "50%" : "100%";

  return (
    <form
      id="enquiry"
      aria-labelledby={headingId}
      className="rounded-2xl border border-sand bg-white p-5 shadow-sm sm:p-6"
      onSubmit={form.handleSubmit(async (values) => {
        setError("");
        try {
          const kind = propertyName ? "accommodation" : "booking";
          const result = await sendEnquiry(kind, {
            ...values,
            ...enquiryMeta(),
            packageTitle,
            destination: effectiveDestination || undefined,
            propertyName,
            enquiryType,
          });
          setReference(result.reference ?? "");
          setDone(true);
        } catch (reason) {
          setError(reason instanceof Error ? reason.message : "The request could not be sent.");
        }
      })}
      noValidate
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold text-forest">Quotation request</p>
        <span className="text-xs font-medium text-[#7a6030]" aria-live="polite">
          Step {step} of 2
        </span>
      </div>

      <h2
        id={headingId}
        ref={stepHeadingRef}
        tabIndex={-1}
        className="mt-2 font-display text-3xl leading-tight text-forest outline-none"
      >
        {propertyName ? "Ask about this stay" : "Ask about this itinerary"}
      </h2>
      <p className="mt-1.5 text-sm text-charcoal/70">{packageTitle}</p>

      {/* Progress indicator */}
      <div
        className="mt-4"
        role="progressbar"
        aria-valuenow={step}
        aria-valuemin={1}
        aria-valuemax={2}
        aria-label={`Enquiry progress: step ${step} of 2`}
      >
        <div className="h-1 w-full overflow-hidden rounded-full bg-sand/70">
          <div
            className="h-full rounded-full bg-forest transition-all duration-300 ease-out motion-reduce:transition-none"
            style={{ width: progressWidth }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between text-[11px] tracking-[0.12em] uppercase">
          <button
            type="button"
            onClick={() => step === 2 && handlePreviousStep()}
            className={`transition-colors ${
              step === 1 ? "font-semibold text-forest" : "cursor-pointer text-[#7a6030] hover:text-forest"
            }`}
            aria-current={step === 1 ? "step" : undefined}
          >
            1. Safari details
          </button>
          <span
            className={step === 2 ? "font-semibold text-forest" : "text-charcoal/45"}
            aria-current={step === 2 ? "step" : undefined}
          >
            2. Contact details
          </span>
        </div>
      </div>

      {/* Prefill summary pill (if arrived with URL query params or destination context) */}
      {(prefilledDestination || prefilledMonth) && (
        <div className="mt-4 flex flex-wrap gap-1.5 rounded-xl border border-sand/80 bg-cream px-3 py-2 text-xs text-forest">
          <span className="font-medium text-[#7a6030]">Selected:</span>
          {prefilledDestination ? <span>{prefilledDestination}</span> : null}
          {prefilledDestination && prefilledMonth ? <span aria-hidden="true">·</span> : null}
          {prefilledMonth ? <span>{prefilledMonth}</span> : null}
        </div>
      )}

      {/* Step 1: Safari & travel details */}
      <div
        hidden={step !== 1}
        aria-hidden={step !== 1}
        className={`mt-5 space-y-3.5 transition-opacity duration-200 motion-reduce:transition-none ${
          step === 1 ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Approximate dates" error={form.formState.errors.dates?.message}>
            <input
              className="input input-bordered w-full border-sand bg-cream/40 text-sm focus:border-forest focus:outline-none"
              placeholder="September 2027"
              {...form.register("dates")}
            />
          </Field>
          <Field label="Travellers" error={form.formState.errors.travellers?.message}>
            <input
              className="input input-bordered w-full border-sand bg-cream/40 text-sm focus:border-forest focus:outline-none"
              placeholder="2"
              inputMode="numeric"
              {...form.register("travellers")}
            />
          </Field>
        </div>

        <Field label="Rate type">
          <ResidencyToggle
            value={form.watch("residency")}
            onChange={(residency) => form.setValue("residency", residency, { shouldDirty: true })}
          />
        </Field>

        <Field label="Preferred stay style">
          <input
            className="input input-bordered w-full border-sand bg-cream/40 text-sm focus:border-forest focus:outline-none"
            placeholder="Tented camp, lodge, or beach"
            {...form.register("stayStyle")}
          />
        </Field>

        <Field label="Notes & interests" error={form.formState.errors.message?.message}>
          <textarea
            className="textarea textarea-bordered w-full border-sand bg-cream/40 text-sm leading-relaxed focus:border-forest focus:outline-none"
            rows={3}
            placeholder="Parks, wildlife wishes, or special occasions..."
            {...form.register("message")}
          />
        </Field>

        <button
          type="button"
          onClick={handleNextStep}
          className="btn btn-primary mt-2 w-full rounded-full border-0 bg-forest text-cream transition-colors hover:bg-forest/90"
        >
          Continue to contact details
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {/* Step 2: Customer contact details */}
      <div
        hidden={step !== 2}
        aria-hidden={step !== 2}
        className={`mt-5 space-y-3.5 transition-opacity duration-200 motion-reduce:transition-none ${
          step === 2 ? "opacity-100" : "opacity-0"
        }`}
      >
        <Field label="Full name" error={form.formState.errors.name?.message}>
          <input
            autoComplete="name"
            className="input input-bordered w-full border-sand bg-cream/40 text-sm focus:border-forest focus:outline-none"
            {...form.register("name")}
          />
        </Field>

        <Field label="Email" error={form.formState.errors.email?.message}>
          <input
            type="email"
            autoComplete="email"
            className="input input-bordered w-full border-sand bg-cream/40 text-sm focus:border-forest focus:outline-none"
            {...form.register("email")}
          />
        </Field>

        <Field label="Phone or WhatsApp" error={form.formState.errors.phone?.message}>
          <input
            autoComplete="tel"
            className="input input-bordered w-full border-sand bg-cream/40 text-sm focus:border-forest focus:outline-none"
            {...form.register("phone")}
          />
        </Field>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Country of residence" error={form.formState.errors.country?.message}>
            <input
              autoComplete="country-name"
              className="input input-bordered w-full border-sand bg-cream/40 text-sm focus:border-forest focus:outline-none"
              {...form.register("country")}
            />
          </Field>
          <Field label="Nationality (optional)">
            <input
              className="input input-bordered w-full border-sand bg-cream/40 text-sm focus:border-forest focus:outline-none"
              {...form.register("nationality")}
            />
          </Field>
        </div>

        <EnquiryConsentFields
          register={form.register}
          privacyError={form.formState.errors.privacyAccepted?.message}
        />

        {error ? (
          <p className="rounded-lg border border-error/30 bg-error/5 px-3 py-2 text-xs text-error" role="alert">
            {error}
          </p>
        ) : null}

        <div className="flex flex-col-reverse gap-2.5 pt-1 sm:flex-row">
          <button
            type="button"
            onClick={handlePreviousStep}
            className="btn btn-outline rounded-full border-sand text-forest hover:border-forest hover:bg-cream sm:w-auto"
          >
            ← Back
          </button>
          <button
            type="submit"
            className="btn btn-primary flex-1 rounded-full border-0 bg-forest text-cream transition-colors hover:bg-forest/90"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting
              ? "Sending..."
              : propertyName
                ? "Enquire about this stay"
                : "Enquire about this safari"}
          </button>
        </div>
      </div>
    </form>
  );
}

export function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-xs font-medium tracking-wide text-charcoal/80">{label}</span>
      {children}
      {error ? (
        <span className="mt-1 block text-xs text-error" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}