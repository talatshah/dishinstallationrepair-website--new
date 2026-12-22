import { createFileRoute } from "@tanstack/react-router";

const BASE = "https://dishinstallationrepair.online";
const PATHS = ["/", "/services", "/dish-installation", "/cctv-installation", "/about", "/contact", "/privacy", "/terms", "/cookies", "/disclaimer", "/refund-policy", "/guides/dish-signal-problems", "/guides/receiver-programming", "/guides/choosing-cctv-cameras"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const urls = PATHS.map((p) => {
          const url = p === "/" ? `${BASE}/` : `${BASE}${p}`;
          return `  <url><loc>${url}</loc></url>`;
        }).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
