import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { Link } from "@tanstack/react-router";
import { AreasSection, Breadcrumbs, GuidesSection, PageHero, PHONE, PHONE_TEL, useLang, whatsappUrl, type Lang } from "@/components/site";

export const Route = createFileRoute("/about")({
  head: () => aboutHead("ar"),
  component: AboutPage,
});

export function aboutHead(lang: Lang) {
  return pageHead(
    lang,
    "/about",
    { title: "About Buraydah Satellite | Dish & CCTV Technician in Buraydah", description: "Buraydah Satellite is a local Buraydah team for satellite dish installation, dish repair, signal alignment, receiver programming and CCTV cameras, based at 7279 Al Imarah, At Taghirah, Buraydah 52361. Open daily 8am-10pm." },
    { title: "من نحن | Buraydah Satellite — فني دش وكاميرات مراقبة في بريدة", description: "Buraydah Satellite فريق محلي في بريدة لتركيب وصيانة الدش والستلايت ووزن الصحن وبرمجة الرسيفر وتركيب وصيانة كاميرات مراقبة، مقرنا 7279 حي العمارة، التغيره، بريدة 52361. يوميًا 8 صباحًا – 10 مساءً." },
  );
}

const c = {
  en: {
    k: "About us",
    h: "Your local dish and CCTV installation team",
    s: "Based in At Taghirah, Buraydah — serving homes and businesses across the city.",
    story: "Buraydah Satellite is a local service team in Buraydah providing two core services: satellite dish and receiver installation and repair, plus CCTV security camera installation. We help homes, villas and businesses get reliable TV reception and practical property security.",
    story2: "We keep it simple — the work is agreed before we start, installation is neat, and everything is tested with you before we leave. Whether you need a new satellite dish, receiver programming, dish repair, or CCTV cameras connected for viewing on your phone, we treat every job with the same care. Send a photo of the problem on WhatsApp and get guidance and the right solution before the visit.",
    procH: "How we work",
    proc: [
      { t: "Photo guidance first", d: "Send a photo of the problem on WhatsApp and get guidance and the right solution before the visit." },
      { t: "Measure, then repair", d: "We measure dish signal or test the camera system before replacing any part." },
      { t: "Neat installation", d: "Secure mounts, tidy protected cabling, and camera angles set for entrances and blind spots." },
      { t: "Tested handover", d: "Channels tested with you, cameras connected to your phone, default password changed with you." },
    ],
    areaIntro: "Based at 7279 Al Imarah, At Taghirah, Buraydah 52361, we serve homes, villas, shops and warehouses across Buraydah neighbourhoods and suburbs, daily 8am-10pm.",
    valH: "What we stand for",
    vals: [
      { t: "Clear agreement", d: "The work is agreed before we start. No surprises." },
      { t: "Quality work", d: "Proper mounts, sealed connectors, tidy cables." },
      { t: "Fast response", d: "Same-day visits across Buraydah." },
      { t: "Open daily", d: "8am-10pm, every day of the week." },
    ],
  },
  ar: {
    k: "من نحن",
    h: "خدمات تركيب الدش وكاميرات المراقبة في بريدة",
    s: "مقرنا في التغيره، بريدة — نخدم المنازل والشركات في كل المدينة.",
    story: "Buraydah Satellite فريق محلي في بريدة متخصص في تركيب وصيانة الدش والستلايت ووزن الصحن وضبط إشارة الدش وبرمجة الرسيفر وتنزيل القنوات وتركيب وصيانة كاميرات مراقبة للمنازل والفلل والمحلات والمستودعات. هدفنا إشارة تلفاز ثابتة ونظام مراقبة يعتمد عليه لكل منزل ومحل، ونعرف أسطح ومباني وطقس بريدة — من رياح تحرك الصحن إلى غبار يتراكم على رأس الدش وكيبل يتشقق من الشمس.",
    story2: "نبقي الأمور بسيطة — نتفق على العمل قبل أن نبدأ، ونركب بترتيب ونظافة، ونفحص كل شيء معك قبل المغادرة. سواء دش واحد لمنزل أو تمديد دش لعدة غرف أو كاميرات مراقبة لمحل أو مستودع، نعامل كل عمل بنفس الاهتمام. أرسل صورة المشكلة على الواتساب واحصل على المشورة والحل المناسب قبل الزيارة.",
    procH: "كيف نعمل",
    proc: [
      { t: "مشورة بالصورة أولًا", d: "أرسل صورة المشكلة على الواتساب واحصل على المشورة والحل المناسب قبل الزيارة." },
      { t: "قياس ثم إصلاح", d: "نقيس إشارة الدش أو نفحص نظام الكاميرات قبل استبدال أي قطعة." },
      { t: "تركيب مرتب", d: "تثبيت قوي وتمديد كابلات مرتب ومحمي وزوايا كاميرات مضبوطة على المداخل والنقاط العمياء." },
      { t: "تسليم مفحوص", d: "نختبر القنوات معك ونربط الكاميرات بجوالك ونغير كلمة المرور الافتراضية معك." },
    ],
    areaIntro: "مقرنا 7279 حي العمارة، التغيره، بريدة 52361، ونخدم المنازل والفلل والمحلات والمستودعات في أحياء بريدة وضواحيها، يوميًا من 8 صباحًا حتى 10 مساءً.",
    valH: "قيمنا",
    vals: [
      { t: "اتفاق واضح", d: "نتفق على العمل قبل أن نبدأ. بدون مفاجآت." },
      { t: "جودة العمل", d: "قواعد متينة ووصلات محكمة وكابلات مرتبة." },
      { t: "استجابة سريعة", d: "زيارات في نفس اليوم في بريدة." },
      { t: "مفتوح يوميًا", d: "من 8 صباحًا حتى 10 مساءً كل يوم." },
    ],
  },
} as const;

export function AboutPage() {
  const { lang } = useLang();
  const t = c[lang];
  return (
    <main>
      <PageHero kicker={t.k} title={t.h} sub={t.s} />
      <Breadcrumbs lang={lang} items={[{ to: "/", label: lang === "ar" ? "الرئيسية" : "Home" }, { label: t.k }]} />
      <section className="mx-auto max-w-3xl space-y-5 px-5 py-16 text-lg leading-relaxed text-foreground/80 sm:px-8">
        <p>{t.story}</p>
        <p>{t.story2}</p>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight">{t.procH}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.proc.map((v, i) => (
            <div key={i} className="rounded-2xl bg-card p-6 ring-1 ring-border">
              <span className="font-display text-sm font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={PHONE_TEL} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-primary-foreground">{lang === "ar" ? "اتصل الآن" : "Call now"} <span dir="ltr">{PHONE}</span></a>
          <a href={whatsappUrl(lang)} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-mint px-6 py-3 text-sm font-semibold text-ink">{lang === "ar" ? "واتساب" : "WhatsApp"}</a>
          <Link to={"/services" as never} className="inline-flex items-center rounded-full bg-card px-6 py-3 text-sm font-semibold ring-1 ring-border">{lang === "ar" ? "خدمات فني دش وكاميرات مراقبة في بريدة" : "Dish and CCTV services in Buraydah"} →</Link>
        </div>
      </section>
      <AreasSection lang={lang} kicker={lang === "ar" ? "مناطق الخدمة" : "Service areas"} title={lang === "ar" ? "أحياء بريدة التي نخدمها" : "Buraydah neighbourhoods we serve"} intro={t.areaIntro} />
      <GuidesSection lang={lang} />
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight">{t.valH}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.vals.map((v, i) => (
            <div key={i} className="rounded-2xl bg-card p-6 ring-1 ring-border">
              <h3 className="font-display text-lg font-semibold">{v.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
