import type { AnalyticsProvider, NewsletterProvider } from "./types";
import { siteUrl } from "./site-origin";

/**
 * Site-wide switches. Market-specific copy lives in src/data/markets/.
 * Do not put secrets here. Newsletter form URLs and analytics IDs are public
 * embed values, not API keys.
 */
export const siteConfig = {
  /** Change this (and add a file under markets/) to stand up a new city. */
  activeMarketId: "sarasota-manatee",

  /**
   * Public origin, no trailing slash. Default is https://sarasotatails.com.
   * Override with the SITE_URL env var, or edit DEFAULT_SITE_URL in site-origin.ts.
   */
  siteUrl,

  newsletter: {
    provider: "kit" as NewsletterProvider,
    /**
     * POST action for the signup form. Empty = form is rendered but not live.
     * Live Kit form: "Sarasota Tails - Thursday email" (ID 10285281).
     * The official embed posts only email_address; no hidden fields.
     */
    formUrl: "https://app.kit.com/forms/10285281/subscriptions",
    /** Kit uses "email_address"; most others use "email". */
    emailFieldName: "email_address",
    /**
     * Extra hidden inputs required by the provider (form IDs, tags, list IDs).
     * Never put a secret API key here — it would ship to every visitor.
     */
    hiddenFields: {} as Record<string, string>,
    redirectUrl: "",
    /**
     * true once Kit's incentive email on form 10285281 delivers the lost-pet
     * checklist PDF. Until then the Lost/Found box offers a direct download and
     * a plain newsletter signup, so nothing on the page over-promises.
     */
    checklistByEmail: true,
  },

  /**
   * Google Search Console HTML-tag verification. Paste only the content value
   * of the meta tag (not the whole tag), then rebuild. Empty = no tag.
   */
  googleSiteVerification: "XcJIqMX0DGy1aerVSK0Z4f6IxP8xZAdqF6HTRlEQyKE",

  analytics: {
    provider: "cloudflare" as AnalyticsProvider,
    /** Plausible: the domain you registered, e.g. "sarasotatails.com" */
    plausibleDomain: "",
    plausibleSrc: "https://plausible.io/js/script.js",
    /** Cloudflare Web Analytics beacon token from the CF dashboard. */
    cloudflareBeaconToken: "064e42239bd94100b7bd01bfba1150a0",
    /** GA4 measurement ID, e.g. "G-XXXXXXXX". Prefer not to use this. */
    ga4MeasurementId: "",
  },
};
