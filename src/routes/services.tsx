import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHero, PHONE_TEL, localizedPath, useLang, type Lang } from "@/components/site";

export const Route = createFileRoute("/services")({
  head: () => servicesHead("ar"),
  component: ServicesPage,
});

export function servicesHead(lang: Lang) {
  return pageHead(
    lang,
    "/services",
    { title: "Dish, Receiver & CCTV Services in Buraydah", description: "Satellite dish installation, dish repair, signal alignment, receiver programming and CCTV camera installation across Buraydah. Same-day visits daily 8am-10pm, price confirmed before work. Call +966 56 812 2512.", keywords: "dish services Buraydah, satellite dish repair Buraydah, CCTV installation Buraydah" },
    { title: "خدمات الدش والستلايت وكاميرات المراقبة في بريدة", description: "تركيب الدش والستلايت وصيانة الدش وضبط إشارة الدش وبرمجة الرسيفر وتركيب كاميرات مراقبة في بريدة. زيارة في نفس اليوم والسعر مؤكد قبل العمل. اتصل +966 56 812 2512.", keywords: "فني دش بريدة, تركيب دش بريدة, صيانة دش, تركيب كاميرات مراقبة بريدة" },
  );
}

const c = {
  en: {
    k: "Services",
    h: "Dish, receiver and CCTV services in Buraydah",
    s: "Satellite dish installation, dish repair, signal alignment, receiver programming and CCTV camera installation — handled by local technicians in Buraydah.",
    cta: "Book this service",
    items: [
      { to: "/dish-installation", img: "/images/dish-installation-buraydah.svg", alt: "Dish technician installing a satellite dish in Buraydah", t: "New Dish Installation", d: "Supply and mount new dishes on roofs, walls or balconies. Clean cable routing and signal locked to the strongest satellite." },
      { t: "Dish Repair", d: "Broken arms, rusted mounts, loose connectors and faulty LNBs repaired or replaced on site." },
      { t: "Dish Alignment & Tuning", d: "Precise re-alignment after wind, storms or relocation for a flicker-free picture." },
      { t: "Receiver & TV Setup", d: "Receivers, decoders and channel lists configured, including favourites and language settings." },
      { t: "Multi-TV / Central Systems", d: "One dish feeding several TVs in villas, buildings and shops using multiswitches." },
      { t: "Signal Troubleshooting", d: "No signal or weak signal? We diagnose cables, LNB and alignment and restore it fast." },
      { t: "Dish Relocation", d: "Moving house or roof work? We dismantle, move and re-install your dish." },
      { t: "Maintenance Plans", d: "Regular checks for buildings and businesses to keep signal strong year round." },
      { to: "/cctv-installation", img: "/images/cctv-camera-installation-buraydah.svg", alt: "CCTV camera installation in Buraydah", t: "CCTV Camera Installation", d: "Security camera installation and setup for homes, villas and shops, with viewing configured on your phone." },
    ],
  },
  ar: {
    k: "الخدمات",
    h: "خدمات الدش والستلايت وكاميرات المراقبة في بريدة",
    s: "تركيب الدش والستلايت وصيانة الدش وضبط إشارة الدش وبرمجة الرسيفر وتركيب كاميرات مراقبة — بأيدي فنيين محليين في بريدة.",
    cta: "احجز الخدمة",
    items: [
      { to: "/dish-installation", img: "/images/dish-installation-buraydah.svg", alt: "فني دش يركب دش في بريدة", t: "تركيب دش جديد", d: "توريد وتركيب الدش على الأسطح أو الجدران مع توصيل مرتب وضبط إشارة الدش على أقوى قمر." },
      { t: "صيانة الدش", d: "إصلاح أو تبديل أذرع الدش المكسورة والقواعد الصدئة والوصلات والمحولات التالفة." },
      { t: "ضبط إشارة الدش", d: "إعادة ضبط دقيقة لإشارة الدش بعد الرياح أو النقل لصورة ثابتة بدون تقطع." },
      { t: "برمجة الرسيفر", d: "برمجة الرسيفر وضبط قوائم القنوات والمفضلة وإعدادات التلفاز." },
      { t: "أنظمة مركزية لعدة شاشات", d: "دش واحد لعدة شاشات في الفلل والعمائر والمحلات." },
      { t: "إصلاح ضعف إشارة الدش", d: "لا توجد إشارة أو ضعيفة؟ نفحص الكابلات والمحول واتجاه الدش ونعيد الإشارة بسرعة." },
      { t: "نقل الدش", d: "ننقل الدش ونعيد تركيبه وضبط إشارته عند الانتقال أو أعمال السطح." },
      { t: "عقود صيانة دش", d: "فحوصات دورية للعمائر والشركات لإشارة دش قوية طوال العام." },
      { to: "/cctv-installation", img: "/images/cctv-camera-installation-buraydah.svg", alt: "تركيب كاميرات مراقبة بريدة", t: "تركيب كاميرات المراقبة", d: "تركيب وتشغيل كاميرات المراقبة للمنازل والفلل والمحلات مع مشاهدتها على الموبايل." },
    ],
  },
} as const;

export function ServicesPage() {
  const { lang } = useLang();
  const t = c[lang];
  return (
    <main>
      <PageHero kicker={t.k} title={t.h} sub={t.s} />
      <section className="mx-auto grid max-w-7xl gap-4 px-5 py-16 sm:grid-cols-2 sm:px-8">
        {t.items.map((s, i) => (
          <div key={i} className="rounded-2xl bg-card p-6 ring-1 ring-border">
            {"img" in s ? (
              <Link to={localizedPath(s.to, lang) as never}>
                <img src={s.img} alt={s.alt} width={1400} height={933} loading="lazy" className="mb-4 h-auto w-full rounded-xl object-cover ring-1 ring-border" />
              </Link>
            ) : null}
            <span className="font-display text-sm font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="mt-3 font-display text-xl font-semibold">{s.t}</h2>
            <p className="mt-2 text-sm text-muted-foreground text-pretty">{s.d}</p>
            {"to" in s ? (
              <Link to={localizedPath(s.to, lang) as never} className="mt-4 inline-flex text-sm font-semibold text-teal hover:underline">{t.cta} →</Link>
            ) : (
              <a href={PHONE_TEL} className="mt-4 inline-flex text-sm font-semibold text-teal hover:underline">{t.cta} →</a>
            )}
          </div>
        ))}
      </section>
    </main>
  );
}
