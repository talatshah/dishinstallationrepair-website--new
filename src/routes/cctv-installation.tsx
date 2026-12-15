import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionHead, PHONE, PHONE_TEL, localizedPath, useLang, whatsappUrl, type Lang } from "@/components/site";
import { pageHead, serviceFaqScripts } from "@/lib/seo";

export const Route = createFileRoute("/cctv-installation")({
  head: () => cctvHead("en"),
  component: CctvPage,
});

export function cctvHead(lang: Lang) {
  return pageHead(
    lang,
    "/cctv-installation",
    {
      title: "CCTV Camera Installation in Buraydah | Security Cameras",
      description:
        "CCTV camera installation in Buraydah for homes, villas and shops. Indoor and outdoor cameras, DVR/NVR setup, night vision and mobile viewing, with a written warranty. Call +966 56 812 2512.",
      keywords:
        "CCTV installation Buraydah, security camera installation Buraydah, CCTV technician Buraydah, DVR setup Buraydah",
    },
    {
      title: "تركيب كاميرات مراقبة بريدة | فني كاميرات مراقبة",
      description:
        "تركيب كاميرات مراقبة في بريدة للمنازل والفلل والمحلات. كاميرات داخلية وخارجية، ضبط DVR/NVR، رؤية ليلية ومشاهدة من الموبايل، مع ضمان مكتوب. اتصل +966 56 812 2512.",
      keywords:
        "تركيب كاميرات مراقبة بريدة, فني كاميرات بريدة, كاميرات مراقبة بريدة, تركيب كاميرات بريدة",
    },
    serviceFaqScripts({
      lang,
      path: "/cctv-installation",
      serviceName: lang === "ar" ? "تركيب كاميرات مراقبة في بريدة" : "CCTV camera installation in Buraydah",
      serviceType: lang === "ar" ? "تركيب كاميرات مراقبة" : "CCTV camera installation",
      description:
        lang === "ar"
          ? "تركيب كاميرات مراقبة داخلية وخارجية في بريدة مع ضبط DVR/NVR والرؤية الليلية والمشاهدة من الموبايل وضمان مكتوب."
          : "Indoor and outdoor CCTV camera installation in Buraydah with DVR/NVR setup, night vision, mobile viewing and a written warranty.",
      faqs: c[lang].faqs,
    }),
  );
}

const c = {
  en: {
    kicker: "CCTV cameras",
    h1: "CCTV camera installation in Buraydah",
    sub: "Keep an eye on your home, shop or warehouse from anywhere. CCTV cameras installed, connected and configured on your phone, with a written warranty.",
    intro:
      "Security starts with a camera you can actually trust. Our Buraydah team installs indoor and outdoor cameras with clean cabling, night vision and mobile viewing — so you can watch your property live from anywhere. We show you the system working before we leave, and back every installation with a written warranty.",
    incK: "What we install",
    incH: "A camera for every corner that matters.",
    inc: [
      { t: "Outdoor cameras", d: "Weatherproof cameras for entrances, driveways, yards and parking areas." },
      { t: "Indoor cameras", d: "Discreet cameras for shops, offices and home interiors." },
      { t: "DVR / NVR setup", d: "Recorder configured with the right storage, retention days and camera layout." },
      { t: "Mobile viewing", d: "Watch live and recorded footage on your phone, wherever you are." },
      { t: "Night vision cameras", d: "Clear recording day and night, with infrared for dark areas." },
      { t: "Cabling & tidy routing", d: "Concealed, organised cabling along walls and ceilings — no messy wires." },
    ],
    procK: "How it works",
    procH: "Four steps to full peace of mind.",
    steps: [
      { t: "Call or WhatsApp", d: "Tell us the property and the areas you want covered." },
      { t: "Free advice & quote", d: "We suggest the right camera count and give a clear price." },
      { t: "Same-day install", d: "Cameras mounted, wired and connected the same visit." },
      { t: "Training & warranty", d: "We set up viewing on your phone and hand you a written warranty." },
    ],
    areaK: "Areas we cover",
    areaH: "CCTV installation across all of Buraydah.",
    areas: ["At Taghirah", "Al Imarah", "Al Rayyan", "Al Nahdah", "Al Safra", "Al Iskan", "Al Fayziyah", "Al Khubaib", "Al Hilal", "Qassim region"],
    faqK: "FAQ",
    faqH: "Common questions",
    faqs: [
      { q: "Can I watch the cameras on my phone?", a: "Yes. We configure the mobile app for you, so live and recorded footage is always in your pocket." },
      { q: "How many cameras do I need?", a: "It depends on the property. We visit, look at the layout and recommend the right number — no overselling." },
      { q: "How long do recordings stay?", a: "We set the storage so recordings keep for the period you want, typically 2 to 4 weeks." },
      { q: "Do the cameras work at night?", a: "Yes, we install infrared night-vision cameras that record clearly even in full darkness." },
      { q: "When will I know the price?", a: "We confirm the price before installation begins, after checking how many cameras and how much cabling your property needs." },
    ],
    ctaH: "Protect your property today.",
    ctaP: "Call or WhatsApp us — we'll recommend the right setup and price it on the spot.",
    call: "Call now",
    whats: "WhatsApp",
    back: "All services",
    other: "Satellite dish installation",
  },
  ar: {
    kicker: "كاميرات المراقبة",
    h1: "تركيب كاميرات مراقبة بريدة",
    sub: "فني كاميرات مراقبة في بريدة — راقب منزلك أو محلك أو مستودعك من أي مكان. تركيب الكاميرات وتوصيلها وضبط المشاهدة على الموبايل، مع ضمان مكتوب.",
    intro:
      "الأمان يبدأ بكاميرا تثق بها فعلًا. فريقنا في بريدة متخصص في تركيب كاميرات مراقبة داخلية وخارجية للمنازل والفلل والمحلات، بتوصيلات مرتبة ورؤية ليلية ومشاهدة من الموبايل لتشاهد عقارك مباشرة من أي مكان. نؤكد السعر قبل بدء التركيب، ونظهر لك النظام يعمل قبل أن نغادر، وكل تركيب مغطى بضمان مكتوب.",
    incK: "ماذا نركب",
    incH: "كاميرا لكل زاوية تهمك.",
    inc: [
      { t: "كاميرات خارجية", d: "كاميرات مقاومة للطقس للمداخل والمواقف والساحات." },
      { t: "كاميرات داخلية", d: "كاميرات مناسبة للمحلات والمكاتب وداخل المنازل." },
      { t: "ضبط DVR / NVR", d: "ضبط جهاز التسجيل بالتخزين المناسب وعدد أيام الحفظ وتوزيع الكاميرات." },
      { t: "المشاهدة من الموبايل", d: "شاهد البث المباشر والتسجيلات من هاتفك أينما كنت." },
      { t: "كاميرات الرؤية الليلية", d: "تسجيل واضح ليلًا ونهارًا مع الأشعة تحت الحمراء للأماكن المظلمة." },
      { t: "الكابلات والتمديد", d: "تمديد كابلات مرتب ومخفي على الجدران والأسقف — بدون أسلاك مبعثرة." },
    ],
    procK: "كيف نعمل",
    procH: "أربع خطوات لراحة بال كاملة.",
    steps: [
      { t: "اتصل أو واتساب", d: "أخبرنا بنوع العقار والمناطق التي تريد تغطيتها." },
      { t: "استشارة وسعر", d: "نقترح عدد الكاميرات المناسب ونعطيك سعرًا واضحًا." },
      { t: "تركيب في نفس اليوم", d: "نثبت الكاميرات ونوصلها في نفس الزيارة." },
      { t: "شرح وضمان", d: "نضبط المشاهدة على موبايلك ونسلمك ضمانًا مكتوبًا." },
    ],
    areaK: "مناطق الخدمة",
    areaH: "تركيب كاميرات مراقبة في كل أحياء بريدة.",
    areas: ["التغيره", "العمارة", "الريان", "النهضة", "الصفراء", "الإسكان", "الفايزية", "الخبيب", "الهلال", "منطقة القصيم"],
    faqK: "الأسئلة الشائعة",
    faqH: "أسئلة متكررة",
    faqs: [
      { q: "هل يمكنني مشاهدة الكاميرات من الموبايل؟", a: "نعم. نضبط التطبيق لك، فيبقى البث المباشر والتسجيلات دائمًا في جيبك." },
      { q: "كم كاميرا أحتاج؟", a: "حسب العقار. نزور ونتفحص المكان ونقترح العدد المناسب — بدون مبالغة." },
      { q: "كم تبقى التسجيلات محفوظة؟", a: "نضبط التخزين بحيث تبقى التسجيلات للمدة التي تريدها، عادة من أسبوعين إلى 4 أسابيع." },
      { q: "هل تعمل الكاميرات ليلًا؟", a: "نعم، نركب كاميرات رؤية ليلية بالأشعة تحت الحمراء تسجل بوضوح حتى في الظلام الكامل." },
      { q: "متى أعرف سعر تركيب الكاميرات؟", a: "نؤكد السعر قبل بدء التركيب، بعد معرفة عدد الكاميرات وطول التمديدات التي يحتاجها عقارك." },
    ],
    ctaH: "تحتاج فني كاميرات مراقبة في بريدة؟",
    ctaP: "اتصل أو راسلنا على واتساب — نقترح النظام المناسب ونعطيك السعر فورًا.",
    call: "اتصل الآن",
    whats: "واتساب",
    back: "كل الخدمات",
    other: "تركيب وصيانة الدش",
  },
} as const;

export function CctvPage() {
  const { lang } = useLang();
  const t = c[lang];
  return (
    <main>
      <PageHero kicker={t.kicker} title={t.h1} sub={t.sub} />

      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{t.intro}</p>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <SectionHead kicker={t.incK} title={t.incH} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.inc.map((s, i) => (
            <div key={i} className="rounded-2xl bg-card p-6 ring-1 ring-border transition-transform duration-300 hover:-translate-y-1">
              <span className="font-display text-sm font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">{t.procK}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">{t.procH}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.map((s, i) => (
              <div key={i} className="rounded-2xl bg-primary-foreground/5 p-6 ring-1 ring-primary-foreground/10">
                <span className="font-display text-sm font-bold text-mint">{`0${i + 1}`}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-primary-foreground/60 text-pretty">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <SectionHead kicker={t.areaK} title={t.areaH} />
        <div className="mt-8 flex flex-wrap gap-2">
          {t.areas.map((a) => (
            <span key={a} className="rounded-full bg-card px-4 py-2 text-sm ring-1 ring-border">{a}</span>
          ))}
        </div>
      </section>

      <section className="bg-ink/5">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
          <SectionHead kicker={t.faqK} title={t.faqH} />
          <div className="mt-8 space-y-3">
            {t.faqs.map((f, i) => (
              <details key={i} className="group rounded-2xl bg-card p-5 ring-1 ring-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-semibold">
                  {f.q}
                  <span className="text-teal transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground text-pretty">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="rounded-2xl bg-ink px-6 py-12 text-center text-primary-foreground sm:px-12">
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">{t.ctaH}</h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/70">{t.ctaP}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={PHONE_TEL} className="inline-flex items-center gap-2 rounded-full bg-mint px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-primary-foreground">
              {t.call}
              <span dir="ltr" className="font-body">{PHONE}</span>
            </a>
            <a href={whatsappUrl(lang, "cctv")} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-primary-foreground/10 px-6 py-3 text-sm font-semibold ring-1 ring-primary-foreground/20 transition-colors hover:bg-primary-foreground/20">
              {t.whats}
            </a>
          </div>
          <div>
            <Link to={localizedPath("/services", lang) as never} className="mt-6 inline-block text-sm text-mint hover:underline">{t.back} →</Link>
            <Link to={localizedPath("/dish-installation", lang) as never} className="mt-6 ms-5 inline-block text-sm text-mint hover:underline">{t.other} →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
