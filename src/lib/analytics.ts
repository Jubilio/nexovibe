// Google Analytics 4 is optional. It loads only when NEXT_PUBLIC_GA_MEASUREMENT_ID is a valid
// GA4 ID and the visitor accepts measurement in the consent banner.
const rawId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
export const gaMeasurementId = /^G-[A-Z0-9]{4,}$/.test(rawId) ? rawId : "";
export const consentStorageKey = "nexovibe-consent";
export const consentOpenEvent = "nexovibe:consent-open";
type Gtag = (...args: unknown[]) => void;
let enabled = false;

// Initialise the queue synchronously so events can precede the network script.
export function setMeasurementConsent(granted: boolean) {
  enabled = granted && Boolean(gaMeasurementId);
  if (!enabled) return;
  const host = window as Window & { gtag?: Gtag; dataLayer?: unknown[] };
  if (host.gtag) return;
  const queue = host.dataLayer ??= [];
  host.gtag = function () {
    // GA expects the arguments object for queued commands.
    // eslint-disable-next-line prefer-rest-params
    queue.push(arguments);
  };
  host.gtag("js", new Date());
  host.gtag("config", gaMeasurementId);
}

export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (!enabled) return;
  (window as Window & { gtag?: Gtag }).gtag?.("event", name, params);
}
