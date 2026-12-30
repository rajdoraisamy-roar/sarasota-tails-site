import type { APIRoute } from "astro";
import { siteConfig } from "../data/config";
import { topics } from "../data/picker";

const paths = ["/", "/lost/", "/found/", "/adopt/", "/places/", "/stories/", "/podcast/", "/shop/", "/dog-friendly-map/", "/about/", "/help/", "/privacy/", ...topics.map((t) => `/topics/${t.slug}/`)];

export const GET: APIRoute = ({ site }) => {
  const origin = (siteConfig.siteUrl || site?.origin || "").replace(/\/$/, "") || "";
  const url = (p: string) => (origin ? `${origin}${p}` : p);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${url(p)}</loc></url>`).join("\n")}
</urlset>
`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
