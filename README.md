# Sarasota Tails

A static, market-configurable site for local pet owners, published as **Sarasota Tails**. The first market covers Sarasota and Manatee County, Florida — including Venice, Bradenton, and the rest of the two counties — under a town-anchored name. Other markets in this family should be `[Town] Tails` (set `brandTown`, `brandSuffix`, `brand`, and `handle` in the market file). Built in Astro so a second town is a configuration change, not a rebuild.

Raj does not need to edit this in a CMS. Content lives in TypeScript market files and is deployed as a static build.

## Quick start

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes to generated/
npm run preview  # serve the built site
```

The publish folder is `generated/`, not `dist/`, so it is not wiped by box refreshes that clear `dist`, `build`, or `out`.

## How markets work

1. Copy `src/data/markets/sarasota-manatee.ts` to `src/data/markets/<market-id>.ts`.
2. Register it in the map in `src/data/market.ts`.
3. Set `activeMarketId` in `src/data/config.ts`.
4. Rebuild.

Name the new property `[Town] Tails`, keep coverage copy in that market file, and leave place names, phone numbers, hours, legal claims, and animal stories out until they are verified. Use the directory placeholders.

The public site URL is `https://sarasotatails.com` (`src/data/site-origin.ts`), served by GitHub Pages from this repository (see `.github/workflows/deploy.yml` and `public/CNAME`). Override with the `SITE_URL` environment variable when building for a temporary host.

## Connecting the Thursday newsletter

The Thursday email signup is live. A native HTML form on every main page (`#community`) POSTs `email_address` to the Kit form "Sarasota Tails - Thursday email" (ID 10285281). The official embed has no hidden fields, and the site does not load Kit's `ck.5.js`. Values are in `src/data/config.ts`:

```ts
newsletter: {
  provider: "kit",
  formUrl: "https://app.kit.com/forms/10285281/subscriptions",
  emailFieldName: "email_address",
  hiddenFields: {},
  redirectUrl: "",
}
```

`/privacy` names Kit and explains how to unsubscribe. To pause signup, set `provider` back to `"none"` or clear `formUrl`, then rebuild.

## Analytics

Also in `src/data/config.ts`. Leave `provider: "none"` until a tool is approved. Hooks exist for:

- `plausible` — set `plausibleDomain` (and optionally `plausibleSrc` for a self-hosted or proxied script)
- `cloudflare` — set `cloudflareBeaconToken`
- `ga4` — set `ga4MeasurementId` (not recommended as a first choice)

No provider is signed up from this repo.

## Publishing

The site is set up for a custom domain at the root (`site: https://sarasotatails.com`, no `base` path). `public/CNAME` contains `sarasotatails.com`. The GitHub Actions workflow uses `withastro/action` and `actions/deploy-pages` and writes the build to `generated/`.

The site is live at https://sarasotatails.com. Do not change repository Pages settings, the custom domain, or DNS without explicit approval.

## Pages

- `/` home, with the lost-pet checklist on the page
- `/lost/` first sixty minutes
- `/found/` found-animal steps
- `/adopt/` five questions
- `/places/` beaches, parks, dining, heat
- `/dog-friendly-map/` verified dog parks and dog-beach info for Sarasota and Manatee County
- `/podcast/` Episode 1 on Spotify, with an AI-voice disclosure
- `/shop/` handy pet gear for local life, with plain Chewy links
- `/about/` purpose, credits, verification policy
- `/privacy/` newsletter and analytics disclosure
