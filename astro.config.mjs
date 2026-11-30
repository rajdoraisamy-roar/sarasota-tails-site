import { defineConfig } from "astro/config";
import { siteUrl } from "./src/data/site-origin";

// Static marketing/resource site for the custom domain https://sarasotatails.com
// at the site root (no repo-name base path). Output goes to "generated/"
// (not dist/build/out) so it survives box refreshes that wipe those folder names.
// Public origin lives in src/data/site-origin.ts (override with SITE_URL).
// Used for canonical, OG, and sitemap.
export default defineConfig({
  site: siteUrl,
  trailingSlash: "always",
  outDir: "generated",
  compressHTML: true,
  build: {
    format: "directory",
    inlineStylesheets: "auto",
  },
});
