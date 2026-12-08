import type { APIRoute } from "astro";
import { dances } from "../lib/dances";
import { absoluteUrl, danceUrl } from "../lib/format";

// Every indexable page, generated from the same data as the pages themselves.
// No <lastmod>: the content carries no real modification dates.
export const GET: APIRoute = () => {
  const paths = ["/", "/dances/", ...dances.map(d => danceUrl(d.slug))];
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    paths.map(p => `  <url><loc>${absoluteUrl(p)}</loc></url>`).join("\n") +
    `\n</urlset>\n`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
