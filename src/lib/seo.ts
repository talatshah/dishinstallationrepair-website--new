import type { Lang } from "@/components/site";

const BASE = "https://dishinstallationrepair.online";

export type PageMeta = { title: string; description: string; keywords?: string; image?: string };

/**
 * Head tags for the clean Arabic URL: Arabic title/description, canonical
 * on the clean path (no /ar or /en prefix) and og:locale ar_SA. Arabic is
 * the only indexed language; English is a client-side toggle on the same
 * URL, so there are no per-language hreflang alternates.
 */
export function pageHead(
  lang: Lang,
  path: string,
  en: PageMeta,
  ar: PageMeta,
  scripts?: { type: string; children: string }[],
) {
  void lang;
  void en;
  const m = ar;
  const url = path === "/" ? `${BASE}/` : `${BASE}${path}`;
  return {
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "ar", href: url },
      { rel: "alternate", hrefLang: "x-default", href: url },
    ],
    meta: [
      { title: m.title },
      { name: "description", content: m.description },
      ...(m.keywords ? [{ name: "keywords", content: m.keywords }] : []),
      { property: "og:title", content: m.title },
      { property: "og:description", content: m.description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ar_SA" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(m.image
        ? [
            { property: "og:image", content: m.image.startsWith("http") ? m.image : `${BASE}${m.image}` },
            { name: "twitter:image", content: m.image.startsWith("http") ? m.image : `${BASE}${m.image}` },
          ]
        : []),
      { property: "og:url", content: url },
    ],
    ...(scripts ? { scripts } : {}),
  };
}

/** Service + FAQPage structured data matching the visible FAQ text. */
export function serviceFaqScripts(opts: {
  lang: Lang;
  path: string;
  serviceName: string;
  serviceType: string;
  description: string;
  image?: string;
  faqs: readonly { q: string; a: string }[];
}) {
  void opts.lang;
  const url = opts.path === "/" ? `${BASE}/` : `${BASE}${opts.path}`;
  return [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        name: opts.serviceName,
        serviceType: opts.serviceType,
        description: opts.description,
        url,
        ...(opts.image ? { image: opts.image.startsWith("http") ? opts.image : `${BASE}${opts.image}` } : {}),
        inLanguage: "ar-SA",
        areaServed: { "@type": "City", name: "Buraydah" },
        provider: {
          "@type": "LocalBusiness",
          name: "Buraydah Satellite Dish Installation Services",
          telephone: "+966568122512",
          url: BASE,
          ...(opts.image ? { image: opts.image.startsWith("http") ? opts.image : `${BASE}${opts.image}` } : {}),
          address: {
            "@type": "PostalAddress",
            streetAddress: "7279 Al Imarah, At Taghirah",
            addressLocality: "Buraydah",
            postalCode: "52361",
            addressCountry: "SA",
          },
          openingHours: "Mo-Su 08:00-22:00",
        },
      }),
    },
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: "ar-SA",
        mainEntity: opts.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    },
  ];
}
