import { createFileRoute } from "@tanstack/react-router";

const BASE = "https://dishinstallationrepair.online";
const PATHS = ["/", "/services", "/dish-installation", "/cctv-installation", "/about", "/contact", "/privacy", "/terms", "/cookies", "/disclaimer", "/refund-policy"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const urls = PATHS.flatMap((p) => {
          const en = p === "/" ? `${BASE}/en/` : `${BASE}${p}`;
          const ar = p === "/" ? `${BASE}/ar/` : `${BASE}/ar${p}`;
          const alternates =
            `<xhtml:link rel="alternate" hreflang="en" href="${en}"/>` +
            `<xhtml:link rel="alternate" hreflang="ar" href="${ar}"/>` +
            `<xhtml:link rel="alternate" hreflang="x-default" href="${ar}"/>`;
          return [
            `  <url><loc>${en}</loc>${alternates}</url>`,
            `  <url><loc>${ar}</loc>${alternates}</url>`,
          ];
        }).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
