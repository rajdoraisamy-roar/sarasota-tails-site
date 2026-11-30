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
   * Public origin, no trailing slash. Default is the chosen launch domain.
   * Override with the SITE_URL env var, or edit DEFAULT_SITE_URL in site-origin.ts.
   * The domain is registered; DNS is not pointed at hosting yet.
   */
  siteUrl,

  newsletter: {
    provider: "none" as NewsletterProvider,
    /**
     * POST action for the signup form. Empty = form is rendered but not live.
     * Examples (replace placeholders, then set provider):
     * - Buttondown: https://buttondown.com/api/emails/embed-subscribe/USERNAME
     * - Kit:        https://app.kit.com/forms/FORM_ID/subscriptions
     * - MailerLite: the form action from the embed code
     * - beehiiv:    prefer their embed; or a custom proxy once one exists
     * - custom:     any HTTPS form action that accepts an email field
     */
    formUrl: "",
    /** Kit uses "email_address"; most others use "email". */
    emailFieldName: "email",
    /**
     * Extra hidden inputs required by the provider (form IDs, tags, list IDs).
     * Never put a secret API key here — it would ship to every visitor.
     */
    hiddenFields: {} as Record<string, string>,
    redirectUrl: "",
  },

  analytics: {
    provider: "none" as AnalyticsProvider,
    /** Plausible: the domain you registered, e.g. "sarasotatails.com" */
    plausibleDomain: "",
    plausibleSrc: "https://plausible.io/js/script.js",
    /** Cloudflare Web Analytics beacon token from the CF dashboard. */
    cloudflareBeaconToken: "",
    /** GA4 measurement ID, e.g. "G-XXXXXXXX". Prefer not to use this. */
    ga4MeasurementId: "",
  },
};
