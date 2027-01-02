export const ANALYTICS_EVENTS = [
  "destination_view",
  "safari_view",
  "accommodation_view",
  "enquiry_start",
  "enquiry_submit",
  "whatsapp_click",
  "quotation_sent",
  "booking_confirmed",
] as const;

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[number];

export async function trackEvent(event: AnalyticsEvent, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  try {
    await fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, path: window.location.pathname, payload }),
      keepalive: true,
    });
  } catch {
    // Analytics must never block the enquiry path.
  }
}
