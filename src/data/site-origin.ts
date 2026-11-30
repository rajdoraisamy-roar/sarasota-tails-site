/**
 * Public origin for canonical tags, Open Graph, and the sitemap.
 * No trailing slash.
 *
 * The launch domain is sarasotatails.com. It is registered; DNS has not
 * been pointed at GitHub Pages yet. To point this build at a temporary
 * host (GitHub Pages project URL, a preview, localhost), set SITE_URL
 * when building:
 *
 *   SITE_URL=https://rajdoraisamy-roar.github.io/sarasota-tails-site npm run build
 *   SITE_URL=http://127.0.0.1:4321 npm run preview
 *
 * Or change DEFAULT_SITE_URL below — that is the one field to edit.
 */
export const DEFAULT_SITE_URL = "https://sarasotatails.com";

export const siteUrl =
  (typeof process !== "undefined" && process.env.SITE_URL) || DEFAULT_SITE_URL;
