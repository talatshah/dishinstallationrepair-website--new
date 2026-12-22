import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { Link } from "@tanstack/react-router";
import { ADDRESS_AR, ADDRESS_EN, AreasSection, Breadcrumbs, EMAIL, MAP_EMBED, PageHero, PHONE, PHONE_TEL, useLang, whatsappUrl, type Lang } from "@/components/site";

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
  en: { k: "Contact", h: "Contact our dish and CCTV team", s: "Buraydah Satellite — need satellite dish or receiver installation and repair, or CCTV cameras in Buraydah? Call or WhatsApp us, or send a photo of the problem and get guidance before the visit.", phone: "Phone", email: "Email", addr: "Address", hours: "Hours", hoursV: "Daily, 8am – 10pm", call: "Call now", wa: "WhatsApp", map: "Our location on Google Maps" },
  ar: { k: "اتصل بنا", h: "تواصل معنا لخدمات الدش وكاميرات المراقبة", s: "Buraydah Satellite — تحتاج فني دش وكاميرات مراقبة في بريدة؟ اتصل أو راسلنا على واتساب، أو أرسل صورة المشكلة واحصل على المشورة والحل المناسب قبل الزيارة.", phone: "الهاتف", email: "البريد الإلكتروني", addr: "العنوان", hours: "أوقات العمل", hoursV: "يوميًا، 8 صباحًا – 10 مساءً", call: "اتصل الآن", wa: "واتساب", map: "موقعنا على خرائط جوجل" },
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
      <Breadcrumbs lang={lang} items={[{ to: "/", label: lang === "ar" ? "الرئيسية" : "Home" }, { label: t.k }]} />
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
      <section className="mx-auto max-w-7xl px-5 pb-4 sm:px-8">
        <div className="flex flex-wrap gap-3">
          <Link to={"/dish-installation" as never} className="rounded-full bg-card px-5 py-2.5 text-sm font-semibold ring-1 ring-border hover:text-teal">{lang === "ar" ? "تركيب وصيانة الدش في بريدة" : "Dish installation & repair in Buraydah"} →</Link>
          <Link to={"/cctv-installation" as never} className="rounded-full bg-card px-5 py-2.5 text-sm font-semibold ring-1 ring-border hover:text-teal">{lang === "ar" ? "تركيب كاميرات مراقبة في بريدة" : "CCTV installation in Buraydah"} →</Link>
          <Link to={"/services" as never} className="rounded-full bg-card px-5 py-2.5 text-sm font-semibold ring-1 ring-border hover:text-teal">{lang === "ar" ? "كل الخدمات" : "All services"} →</Link>
        </div>
      </section>
      <AreasSection lang={lang} kicker={lang === "ar" ? "مناطق الخدمة" : "Service areas"} title={lang === "ar" ? "أحياء بريدة التي نخدمها" : "Buraydah neighbourhoods we serve"} intro={lang === "ar" ? "نخدم المنازل والفلل والمحلات والمستودعات في أحياء بريدة وضواحيها يوميًا من 8 صباحًا حتى 10 مساءً. اذكر اسم حيك عند الاتصال على +966 56 812 2512 أو مراسلتنا على واتساب." : "We serve homes, villas, shops and warehouses across Buraydah neighbourhoods and suburbs daily 8am-10pm. Tell us your district when you call +966 56 812 2512 or message us on WhatsApp."} />
    </main>
  );
}
