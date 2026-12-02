import { items } from "../lib/work.mjs";

/* Generated at build time: the homepage plus one URL per case study. */
const SITE = "https://www.chaznahas.com";

export function GET() {
  const urls = ["/", ...items.map(w => `/work/${w.id}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
