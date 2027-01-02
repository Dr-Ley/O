"use client";

import Link from "next/link";
import type { FieldValues, Path, UseFormRegister } from "react-hook-form";

export function EnquiryConsentFields<T extends FieldValues>({
  register,
  privacyError,
  marketingError,
  showMarketing = true,
}: {
  register: UseFormRegister<T>;
  privacyError?: string;
  marketingError?: string;
  showMarketing?: boolean;
}) {
  return (
    <div className="space-y-3 text-sm">
      <label className="flex items-start gap-2">
        <input type="checkbox" className="mt-1" {...register("privacyAccepted" as Path<T>)} />
        <span>
          I have read the <Link href="/privacy" className="text-forest underline">privacy notice</Link> and agree that African Home Adventure Safaris may use these details to reply to this enquiry.
        </span>
      </label>
      {privacyError ? <p className="text-xs text-error">{privacyError}</p> : null}
      {showMarketing ? (
        <label className="flex items-start gap-2">
          <input type="checkbox" className="mt-1" {...register("marketingConsent" as Path<T>)} />
          <span>Send me occasional safari notes. This is separate from the enquiry reply.</span>
        </label>
      ) : null}
      {marketingError ? <p className="text-xs text-error">{marketingError}</p> : null}
      <label className="flex items-start gap-2">
        <input type="checkbox" className="mt-1" {...register("whatsappConsent" as Path<T>)} />
        <span>You may reply on WhatsApp using the number I entered.</span>
      </label>
      <label className="sr-only" aria-hidden="true">
        Company website
        <input tabIndex={-1} autoComplete="off" {...register("website" as Path<T>)} />
      </label>
    </div>
  );
}
