import type { APIRoute } from "astro";
import { siteConfig } from "../data/config";

export const GET: APIRoute = () => {
  const origin = siteConfig.siteUrl.replace(/\/$/, "");
  const sitemap = origin ? `${origin}/sitemap.xml` : "/sitemap.xml";
  const body = `User-agent: *\nAllow: /\nDisallow: /preview/\nSitemap: ${sitemap}\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
