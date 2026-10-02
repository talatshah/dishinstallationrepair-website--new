import { createFileRoute } from "@tanstack/react-router";
import { ADDRESS_AR, ADDRESS_EN, EMAIL, MAP_EMBED, PageHero, PHONE, PHONE_TEL, WHATSAPP, useLang } from "@/components/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://dishinstallationrepair.online/contact" }],
    meta: [
      { title: "Contact Us | Buraydah Satellite Dish Services | +966 56 812 2512" },
      { name: "description", content: "Call or WhatsApp +966 56 812 2512. Visit us at 7279 Al Imarah, At Taghirah, Buraydah 52361. Open daily 8am–10pm." },
      { property: "og:title", content: "Contact Buraydah Satellite Dish Installation Services" },
      { property: "og:description", content: "Call or WhatsApp +966 56 812 2512 — open daily 8am to 10pm in Buraydah." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://dishinstallationrepair.online/contact" },
    ],
  }),
  component: ContactPage,
});

const c = {
  en: { k: "Contact", h: "Get in touch", s: "Call or WhatsApp us — we usually reply within minutes.", phone: "Phone", email: "Email", addr: "Address", hours: "Hours", hoursV: "Daily, 8am – 10pm", call: "Call now", wa: "WhatsApp", map: "Our location on Google Maps" },
  ar: { k: "اتصل بنا", h: "تواصل معنا", s: "اتصل أو راسلنا على واتساب — نرد عادة خلال دقائق.", phone: "الهاتف", email: "البريد الإلكتروني", addr: "العنوان", hours: "أوقات العمل", hoursV: "يوميًا، 8 صباحًا – 10 مساءً", call: "اتصل الآن", wa: "واتساب", map: "موقعنا على خرائط جوجل" },
} as const;

function ContactPage() {
  const { lang } = useLang();
  const t = c[lang];
  const rows = [
    { l: t.phone, v: PHONE, ltr: true },
    { l: t.email, v: EMAIL, ltr: true },
    { l: t.addr, v: lang === "ar" ? ADDRESS_AR : ADDRESS_EN, ltr: false },
    { l: t.hours, v: t.hoursV, ltr: false },
  ];
  return (
    <main>
      <PageHero kicker={t.k} title={t.h} sub={t.s} />
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-16 sm:px-8 lg:grid-cols-2">
        <div className="rounded-2xl bg-card p-8 ring-1 ring-border">
          <dl className="space-y-6">
            {rows.map((r) => (
              <div key={r.l}>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">{r.l}</dt>
                <dd dir={r.ltr ? "ltr" : undefined} className="mt-1 text-lg">{r.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={PHONE_TEL} className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-ink2">{t.call}</a>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="rounded-full bg-mint px-6 py-3 text-sm font-semibold text-ink hover:bg-primary-foreground">{t.wa}</a>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl bg-card p-3 ring-1 ring-border">
          <iframe src={MAP_EMBED} title={t.map} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="aspect-[4/3] h-full w-full rounded-xl border-0" />
        </div>
      </section>
    </main>
  );
}
