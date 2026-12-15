import type { Lang } from "@/components/site";

const BASE = "https://dishinstallationrepair.online";

export type PageMeta = { title: string; description: string; keywords?: string; image?: string };

/**
 * Per-language head tags: pure-language title/description, canonical for the
 * current URL, hreflang alternates for the EN/AR pair and og:locale.
 * `path` is the English path ("/" for home); the Arabic twin lives under /ar.
 */
export function pageHead(
  lang: Lang,
  path: string,
  en: PageMeta,
  ar: PageMeta,
  scripts?: { type: string; children: string }[],
) {
  const m = lang === "ar" ? ar : en;
  const enUrl = path === "/" ? `${BASE}/en/` : `${BASE}${path}`;
  const arUrl = path === "/" ? `${BASE}/ar/` : `${BASE}/ar${path}`;
  const url = lang === "ar" ? arUrl : enUrl;
  return {
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "en", href: enUrl },
      { rel: "alternate", hrefLang: "ar", href: arUrl },
      { rel: "alternate", hrefLang: "x-default", href: arUrl },
    ],
    meta: [
      { title: m.title },
      { name: "description", content: m.description },
      ...(m.keywords ? [{ name: "keywords", content: m.keywords }] : []),
      { property: "og:title", content: m.title },
      { property: "og:description", content: m.description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: lang === "ar" ? "ar_SA" : "en_SA" },
      { property: "og:locale:alternate", content: lang === "ar" ? "en_SA" : "ar_SA" },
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
  const url =
    opts.lang === "ar" ? `${BASE}/ar${opts.path}` : `${BASE}${opts.path}`;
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
        inLanguage: opts.lang === "ar" ? "ar-SA" : "en-SA",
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
        inLanguage: opts.lang === "ar" ? "ar-SA" : "en-SA",
        mainEntity: opts.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    },
  ];
}
