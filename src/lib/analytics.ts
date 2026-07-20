// Placeholder analytics hooks. Wire real GA4 / Google Ads IDs later.
type EventName = "generate_lead" | "whatsapp_click" | "phone_click";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(event: EventName, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
  if (typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
  // eslint-disable-next-line no-console
  console.debug("[analytics]", event, params);
}

// Fire the Google Ads conversion tag. Replace with real snippet at launch.
export function fireAdsConversion() {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    // window.gtag("event", "conversion", { send_to: "AW-XXXXXXXX/YYYYYYYY" });
  }
  // eslint-disable-next-line no-console
  console.debug("[ads] conversion fired (placeholder)");
}
