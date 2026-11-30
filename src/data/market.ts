import { siteConfig } from "./config";
import type { Market } from "./types";
import sarasotaManatee from "./markets/sarasota-manatee";

const markets: Record<string, Market> = {
  "sarasota-manatee": sarasotaManatee,
};

const loaded = markets[siteConfig.activeMarketId];
if (!loaded) {
  throw new Error(
    `No market config for "${siteConfig.activeMarketId}". Add src/data/markets/${siteConfig.activeMarketId}.ts and register it in market.ts.`,
  );
}

export const market: Market = loaded;
