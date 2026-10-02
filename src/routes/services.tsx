import { createFileRoute } from "@tanstack/react-router";
import { PageHero, PHONE_TEL, useLang } from "@/components/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://dishinstallationrepair.online/services" }],
    meta: [
      { title: "Satellite Dish & Receiver Installation, CCTV Cameras in Buraydah" },
      { name: "description", content: "Dish and receiver installation, CCTV camera installation, repair, alignment and maintenance across Buraydah. Call +966 56 812 2512." },
      { name: "keywords", content: "فني تركيب دش ورسيفر بريدة, تركيب كاميرات المراقبة بريدة, dish installation Buraydah, CCTV installation Buraydah" },
      { property: "og:title", content: "Satellite Dish Services in Buraydah" },
      { property: "og:description", content: "Installation, repair, alignment and receiver setup with a written warranty." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://dishinstallationrepair.online/services" },
    ],
  }),
  component: ServicesPage,
});

const c = {
  en: {
    k: "Services",
    h: "Satellite dish services in Buraydah",
    s: "Everything you need for a strong, stable TV signal — handled by local certified technicians.",
    cta: "Book this service",
    items: [
      { t: "New Dish Installation", d: "Supply and mount new dishes on roofs, walls or balconies. Clean cable routing and signal locked to the strongest satellite." },
      { t: "Dish Repair", d: "Broken arms, rusted mounts, loose connectors and faulty LNBs repaired or replaced on site." },
      { t: "Dish Alignment & Tuning", d: "Precise re-alignment after wind, storms or relocation for a flicker-free picture." },
      { t: "Receiver & TV Setup", d: "Receivers, decoders and channel lists configured, including favourites and language settings." },
      { t: "Multi-TV / Central Systems", d: "One dish feeding several TVs in villas, buildings and shops using multiswitches." },
      { t: "Signal Troubleshooting", d: "No signal or weak signal? We diagnose cables, LNB and alignment and restore it fast." },
      { t: "Dish Relocation", d: "Moving house or roof work? We dismantle, move and re-install your dish." },
      { t: "Maintenance Plans", d: "Regular checks for buildings and businesses to keep signal strong year round." },
      { t: "CCTV Camera Installation", d: "Security camera installation and setup for homes, villas and shops, with viewing configured on your phone." },
    ],
  },
  ar: {
    k: "الخدمات",
    h: "خدمات الأنتنات في بريدة",
    s: "كل ما تحتاجه لإشارة تلفاز قوية وثابتة — بأيدي فنيين محليين معتمدين.",
    cta: "احجز الخدمة",
    items: [
      { t: "تثبيت أنتن جديد", d: "توريد وتثبيت الأنتنات على الأسطح أو الجدران مع توصيل مرتب وضبط على أقوى إشارة." },
      { t: "إصلاح الأنتن", d: "إصلاح أو تبديل الأذرع المكسورة والقواعد الصدئة والوصلات والمحولات التالفة." },
      { t: "معايرة وضبط الأنتن", d: "إعادة معايرة دقيقة بعد الرياح أو النقل لصورة بدون تقطع." },
      { t: "تجهيز الرسيفر والتلفاز", d: "برمجة الرسيفر وأجهزة التشفير وقوائم القنوات والمفضلة." },
      { t: "أنظمة مركزية لعدة شاشات", d: "أنتن واحد لعدة شاشات في الفلل والعمائر والمحلات." },
      { t: "تشخيص الإشارة", d: "لا توجد إشارة أو ضعيفة؟ نفحص الكابلات والمحول والاتجاه ونعيدها بسرعة." },
      { t: "نقل الأنتن", d: "ننقل الأنتن ونعيد تثبيته عند الانتقال أو أعمال السطح." },
      { t: "عقود صيانة", d: "فحوصات دورية للعمائر والشركات لإشارة قوية طوال العام." },
      { t: "تركيب كاميرات المراقبة", d: "تركيب وتشغيل كاميرات المراقبة للمنازل والفلل والمحلات مع مشاهدتها على الموبايل." },
    ],
  },
} as const;

function ServicesPage() {
  const { lang } = useLang();
  const t = c[lang];
  return (
    <main>
      <PageHero kicker={t.k} title={t.h} sub={t.s} />
      <section className="mx-auto grid max-w-7xl gap-4 px-5 py-16 sm:grid-cols-2 sm:px-8">
        {t.items.map((s, i) => (
          <div key={i} className="rounded-2xl bg-card p-6 ring-1 ring-border">
            <span className="font-display text-sm font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="mt-3 font-display text-xl font-semibold">{s.t}</h2>
            <p className="mt-2 text-sm text-muted-foreground text-pretty">{s.d}</p>
            <a href={PHONE_TEL} className="mt-4 inline-flex text-sm font-semibold text-teal hover:underline">{t.cta} →</a>
          </div>
        ))}
      </section>
    </main>
  );
}
