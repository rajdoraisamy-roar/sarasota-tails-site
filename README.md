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

The public site URL is `https://sarasotatails.com` (`src/data/site-origin.ts`). The domain is registered. GitHub Pages is staged in this repository (see `.github/workflows/deploy.yml` and `public/CNAME`) but is not enabled yet, and DNS has not been pointed at GitHub. Override with the `SITE_URL` environment variable when building for a temporary host.

## Connecting the Thursday newsletter

The form is already on every main page (`#community`). It stays disabled until you set values in `src/data/config.ts`:

```ts
newsletter: {
  provider: "kit",              // or buttondown | beehiiv | mailerlite | custom
  formUrl: "https://...",       // the provider's public form action
  emailFieldName: "email",      // Kit usually wants "email_address"
  hiddenFields: { /* public form IDs only — never a secret API key */ },
  redirectUrl: "",
}
```

Then update `/privacy` by rebuilding (the page already branches on whether the form is live).

Recommended provider, with reasons and costs, is in the project report. Do not create the account or paste a form URL until Raj approves.

## Analytics

Also in `src/data/config.ts`. Leave `provider: "none"` until a tool is approved. Hooks exist for:

- `plausible` — set `plausibleDomain` (and optionally `plausibleSrc` for a self-hosted or proxied script)
- `cloudflare` — set `cloudflareBeaconToken`
- `ga4` — set `ga4MeasurementId` (not recommended as a first choice)

No provider is signed up from this repo.

## Publishing

The site is set up for a custom domain at the root (`site: https://sarasotatails.com`, no `base` path). `public/CNAME` contains `sarasotatails.com`. The GitHub Actions workflow uses `withastro/action` and `actions/deploy-pages` and writes the build to `generated/`.

Do not enable GitHub Pages, change repository Pages settings, or edit DNS without explicit approval. The site is not live yet.

## Pages

- `/` home, with the lost-pet checklist on the page
- `/lost/` first sixty minutes
- `/found/` found-animal steps
- `/adopt/` five questions
- `/places/` beaches, parks, dining, heat
- `/about/` purpose, credits, verification policy
- `/privacy/` newsletter and analytics disclosure
