import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ADDRESS_AR, ADDRESS_EN, EMAIL, MAP_EMBED, PageHero, PHONE, PHONE_TEL, useLang, whatsappUrl, type Lang } from "@/components/site";

export const Route = createFileRoute("/contact")({
  head: () => contactHead("ar"),
  component: ContactPage,
});

export function contactHead(lang: Lang) {
  return pageHead(
    lang,
    "/contact",
    { title: "Contact Us | Buraydah Dish Technician | +966 56 812 2512", description: "Call or WhatsApp +966 56 812 2512 for dish installation, dish repair and CCTV cameras in Buraydah. 7279 Al Imarah, At Taghirah, Buraydah 52361. Open daily 8am-10pm." },
    { title: "اتصل بنا | فني دش بريدة | +966 56 812 2512", description: "اتصل أو راسلنا واتساب على +966 56 812 2512 لتركيب وصيانة الدش وكاميرات المراقبة في بريدة. 7279 حي العمارة، التغيره، بريدة 52361. مفتوح يوميًا من 8 صباحًا حتى 10 مساءً." },
  );
}

const c = {
  en: { k: "Contact", h: "Contact our dish and CCTV team", s: "Need satellite dish or receiver installation and repair, or CCTV cameras? Call or WhatsApp us — we usually reply within minutes.", phone: "Phone", email: "Email", addr: "Address", hours: "Hours", hoursV: "Daily, 8am – 10pm", call: "Call now", wa: "WhatsApp", map: "Our location on Google Maps" },
  ar: { k: "اتصل بنا", h: "تواصل معنا لخدمات الدش وكاميرات المراقبة", s: "تحتاج تركيب أو صيانة دش ورسيفر، أو تركيب كاميرات مراقبة؟ اتصل أو راسلنا على واتساب — نرد عادة خلال دقائق.", phone: "الهاتف", email: "البريد الإلكتروني", addr: "العنوان", hours: "أوقات العمل", hoursV: "يوميًا، 8 صباحًا – 10 مساءً", call: "اتصل الآن", wa: "واتساب", map: "موقعنا على خرائط جوجل" },
} as const;

export function ContactPage() {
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
            <a href={whatsappUrl(lang)} target="_blank" rel="noreferrer" className="rounded-full bg-mint px-6 py-3 text-sm font-semibold text-ink hover:bg-primary-foreground">{t.wa}</a>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl bg-card p-3 ring-1 ring-border">
          <iframe src={MAP_EMBED} title={t.map} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="aspect-[4/3] h-full w-full rounded-xl border-0" />
        </div>
      </section>
    </main>
  );
}
