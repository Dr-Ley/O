export const PRIVACY_VERSION = "2026-12-31";

export function enquiryMeta() {
  if (typeof window === "undefined") {
    return { sourceUrl: "", utm: {}, privacyVersion: PRIVACY_VERSION };
  }
  const params = new URLSearchParams(window.location.search);
  const utm = {
    source: params.get("utm_source") ?? "",
    medium: params.get("utm_medium") ?? "",
    campaign: params.get("utm_campaign") ?? "",
    content: params.get("utm_content") ?? "",
    term: params.get("utm_term") ?? "",
  };
  return {
    sourceUrl: window.location.href,
    utm,
    privacyVersion: PRIVACY_VERSION,
    idempotencyKey: crypto.randomUUID(),
  };
}

export function hasPassportFields(fields: Record<string, unknown>) {
  return Object.keys(fields).some((key) => /passport/i.test(key));
}
