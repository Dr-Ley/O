"use client";

import { useEffect } from "react";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics";

export function TrackView({ event, payload }: { event: AnalyticsEvent; payload?: Record<string, unknown> }) {
  useEffect(() => {
    void trackEvent(event, payload);
  }, [event, payload]);
  return null;
}
