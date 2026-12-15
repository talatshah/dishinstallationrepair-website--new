import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHead, PHONE, PHONE_TEL, localizedPath, useLang, whatsappUrl, type Lang } from "@/components/site";
import { pageHead, serviceFaqScripts } from "@/lib/seo";

export const Route = createFileRoute("/cctv-installation")({
  head: () => cctvHead("ar"),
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
      image: "/images/cctv-camera-installation-buraydah.svg",
    },
    {
      title: "تركيب كاميرات مراقبة بريدة | فني كاميرات مراقبة",
      description:
        "تركيب كاميرات مراقبة في بريدة للمنازل والفلل والمحلات. كاميرات داخلية وخارجية، ضبط DVR/NVR، رؤية ليلية ومشاهدة من الموبايل، مع ضمان مكتوب. اتصل +966 56 812 2512.",
      keywords:
        "تركيب كاميرات مراقبة بريدة, فني كاميرات بريدة, كاميرات مراقبة بريدة, تركيب كاميرات بريدة",
      image: "/images/cctv-camera-installation-buraydah.svg",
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
      image: "/images/cctv-camera-installation-buraydah.svg",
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
      { q: "Do you install CCTV cameras for shops and warehouses in Buraydah?", a: "Yes. We install camera systems for homes, villas, shops, offices and warehouses across Buraydah, with DVR/NVR setup and mobile viewing." },
      { q: "Can you repair my existing CCTV cameras?", a: "Yes. Our CCTV maintenance service covers cameras that stop recording, dark or blurry pictures, cabling faults and mobile app problems." },
      { q: "Are night-vision cameras included?", a: "We install infrared night-vision cameras that record clearly in darkness, for entrances, yards and parking areas." },
      { q: "What hours do you work?", a: "We work every day from 8am to 10pm, and same-day installation is available across most of Buraydah." },
    ],
    img1Alt: "CCTV technician installing a security camera on a villa wall in Buraydah",
    img1Cap: "CCTV camera installation in Buraydah — outdoor cameras mounted and wired neatly.",
    img2Alt: "Watching CCTV camera feeds on a smartphone after installation in Buraydah",
    img2Cap: "Mobile viewing — watch your Buraydah home or shop cameras live from your phone.",
    detailK: "CCTV services in detail",
    detailH: "Security camera installation for homes, shops and warehouses in Buraydah.",
    detail: [
      "Looking for CCTV camera installation in Buraydah? Our CCTV technician installs indoor and outdoor security cameras for homes and villas, shops, offices and warehouses across Buraydah. We help you choose the right number of cameras, mount them where they cover entrances, yards, parking and stock areas, and route the cabling neatly along walls and ceilings.",
      "Every system includes DVR/NVR setup with the storage you need, night-vision cameras for clear recording after dark, and mobile viewing so you can watch live and recorded footage from your phone anywhere. We confirm the price before installation begins, show you the system working, set up the app on your phone, and cover the work with a written warranty. CCTV maintenance in Buraydah is also available if a camera stops recording or the picture goes dark.",
    ],
    useK: "Where we install",
    useH: "Camera systems for every property type.",
    uses: [
      { t: "Homes & villas", d: "Outdoor cameras for entrances, driveways and yards, with mobile viewing so you can check your home from anywhere." },
      { t: "Shops & offices", d: "Indoor and outdoor cameras covering the till, entrance and stock areas, recording day and night." },
      { t: "Warehouses & yards", d: "Wide-coverage cameras for gates, loading areas and parking, with storage set for the retention period you want." },
    ],
    maintK: "Maintenance & support",
    maintH: "CCTV maintenance in Buraydah, same team, same day.",
    maint: [
      { t: "Camera not recording", d: "We check the camera, cabling, power and recorder, then repair or replace the faulty part and test recording again." },
      { t: "Dark or blurry picture", d: "Night-vision faults, dirty lenses and wrong angles fixed on site so footage stays clear day and night." },
      { t: "Mobile app problems", d: "If you cannot watch cameras on your phone, we reconnect the system and set up mobile viewing again." },
      { t: "Adding more cameras", d: "Extend an existing system with extra cameras and more storage, priced clearly before we start." },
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
      { q: "هل تركبون كاميرات مراقبة للمحلات والمستودعات في بريدة؟", a: "نعم. نركب أنظمة كاميرات للمنازل والفلل والمحلات والمكاتب والمستودعات في كل أحياء بريدة، مع ضبط DVR/NVR والمشاهدة من الجوال." },
      { q: "هل تصلحون كاميرات المراقبة الموجودة عندي؟", a: "نعم. صيانة كاميرات مراقبة لدينا تشمل الكاميرات التي توقفت عن التسجيل، والصورة المظلمة أو غير الواضحة، وأعطال الكابلات، ومشاكل تطبيق الجوال." },
      { q: "هل الكاميرات فيها رؤية ليلية؟", a: "نركب كاميرات رؤية ليلية بالأشعة تحت الحمراء تسجل بوضوح في الظلام، للمداخل والساحات والمواقف." },
      { q: "ما هي أوقات عملكم؟", a: "نعمل كل يوم من 8 صباحًا حتى 10 مساءً، والتركيب في نفس اليوم متاح في معظم أحياء بريدة." },
    ],
    img1Alt: "فني كاميرات مراقبة يركب كاميرا على جدار فيلا في بريدة",
    img1Cap: "تركيب كاميرات مراقبة بريدة — كاميرات خارجية مثبتة وموصلة بتمديد مرتب.",
    img2Alt: "مشاهدة كاميرات المراقبة من الجوال بعد التركيب في بريدة",
    img2Cap: "مشاهدة الكاميرات من الجوال — راقب منزلك أو محلك في بريدة مباشرة من هاتفك.",
    detailK: "خدمات الكاميرات بالتفصيل",
    detailH: "تركيب كاميرات مراقبة للمنازل والمحلات والمستودعات في بريدة.",
    detail: [
      "تبحث عن تركيب كاميرات مراقبة بريدة أو فني كاميرات بريدة يركب لك النظام كاملًا؟ نركب كاميرات مراقبة داخلية وخارجية للمنازل والفلل والمحلات والمكاتب والمستودعات في كل أحياء بريدة. نساعدك في اختيار عدد الكاميرات المناسب، ونثبتها بحيث تغطي المداخل والساحات والمواقف وأماكن البضاعة، مع تمديد مرتب للكابلات على الجدران والأسقف.",
      "كل نظام يشمل ضبط DVR/NVR بالتخزين المناسب، وكاميرات رؤية ليلية لتسجيل واضح بعد الظلام، ومشاهدة الكاميرات من الجوال لمتابعة البث المباشر والتسجيلات من أي مكان. نؤكد السعر قبل بدء التركيب، ونظهر لك النظام يعمل، ونضبط التطبيق على موبايلك، والعمل مغطى بضمان مكتوب. كما تتوفر صيانة كاميرات مراقبة في بريدة إذا توقفت كاميرا عن التسجيل أو أصبحت الصورة مظلمة.",
    ],
    useK: "أين نركب",
    useH: "أنظمة كاميرات لكل نوع عقار.",
    uses: [
      { t: "المنازل والفلل", d: "كاميرات خارجية للمداخل والمواقف والساحات، مع مشاهدة من الجوال لتطمئن على منزلك من أي مكان." },
      { t: "المحلات والمكاتب", d: "كاميرات داخلية وخارجية تغطي الكاشير والمدخل وأماكن البضاعة، بتسجيل ليلًا ونهارًا." },
      { t: "المستودعات والساحات", d: "كاميرات بتغطية واسعة للبوابات ومناطق التحميل والمواقف، مع تخزين مضبوط لمدة الحفظ التي تريدها." },
    ],
    maintK: "الصيانة والدعم",
    maintH: "صيانة كاميرات مراقبة في بريدة، نفس الفريق وفي نفس اليوم.",
    maint: [
      { t: "كاميرا لا تسجل", d: "نفحص الكاميرا والكابلات والكهرباء وجهاز التسجيل، ثم نصلح أو نستبدل القطعة التالفة ونختبر التسجيل من جديد." },
      { t: "صورة مظلمة أو غير واضحة", d: "نصلح أعطال الرؤية الليلية وننظف العدسات ونضبط الزوايا في الموقع لتبقى الصورة واضحة ليلًا ونهارًا." },
      { t: "مشاكل تطبيق الجوال", d: "إذا لم تستطع مشاهدة الكاميرات من الجوال، نعيد توصيل النظام ونضبط المشاهدة من جديد." },
      { t: "إضافة كاميرات جديدة", d: "نوسع النظام الحالي بكاميرات إضافية وتخزين أكبر، بسعر واضح قبل أن نبدأ." },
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
      <section className="relative isolate overflow-hidden bg-ink text-primary-foreground">
        <div className="absolute inset-0 -z-10">
          <img src="/images/cctv-camera-installation-buraydah.svg" alt={lang === "ar" ? "تركيب كاميرات مراقبة في بريدة" : "CCTV camera installation in Buraydah"} width={1920} height={1080} fetchPriority="high" className="h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/85 to-ink/45" />
        </div>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1.5 text-xs font-semibold text-mint ring-1 ring-primary-foreground/20">
              <span className="size-1.5 rounded-full bg-mint" />
              {lang === "ar" ? "خدمة داخل بريدة · زيارة في نفس اليوم" : "Buraydah service · Same-day visits"}
            </span>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-mint">{t.kicker}</p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">{t.h1}</h1>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-primary-foreground/75 text-pretty sm:text-lg">{t.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={PHONE_TEL} className="inline-flex items-center gap-2 rounded-full bg-mint px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-primary-foreground">
                {t.call} <span dir="ltr" className="font-body">{PHONE}</span>
              </a>
              <a href={whatsappUrl(lang, "cctv")} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-primary-foreground/10 px-6 py-3 text-sm font-semibold text-primary-foreground ring-1 ring-primary-foreground/25 transition-colors hover:bg-primary-foreground/20">
                {t.whats}
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-ink2 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 py-6 sm:grid-cols-3 sm:px-8">
          <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-lg bg-mint/15 font-display font-bold text-mint ring-1 ring-mint/30">01</span><div><p className="text-sm font-semibold">{lang === "ar" ? "زيارة في نفس اليوم" : "Same-day visits"}</p><p className="text-xs text-primary-foreground/55">{lang === "ar" ? "في معظم أحياء بريدة" : "Across most of Buraydah"}</p></div></div>
          <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-lg bg-mint/15 font-display font-bold text-mint ring-1 ring-mint/30">02</span><div><p className="text-sm font-semibold">{lang === "ar" ? "سعر واضح قبل العمل" : "Clear price first"}</p><p className="text-xs text-primary-foreground/55">{lang === "ar" ? "بدون مبالغ خفية" : "No hidden extras"}</p></div></div>
          <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-lg bg-mint/15 font-display font-bold text-mint ring-1 ring-mint/30">03</span><div><p className="text-sm font-semibold">{lang === "ar" ? "ضمان مكتوب" : "Written warranty"}</p><p className="text-xs text-primary-foreground/55">{lang === "ar" ? "على التركيب والصيانة" : "On installation and repairs"}</p></div></div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{t.intro}</p>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <figure>
          <img src="/images/cctv-camera-installation-buraydah.svg" alt={t.img1Alt} width={1400} height={933} loading="eager" className="h-auto w-full rounded-2xl object-cover ring-1 ring-border" />
          <figcaption className="mt-3 text-center text-sm text-muted-foreground">{t.img1Cap}</figcaption>
        </figure>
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

      <section className="mx-auto max-w-3xl px-5 pb-16 sm:px-8">
        <SectionHead kicker={t.detailK} title={t.detailH} />
        {t.detail.map((d, i) => (
          <p key={i} className="mt-5 text-base leading-relaxed text-muted-foreground text-pretty">{d}</p>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <figure>
          <img src="/images/cctv-mobile-monitoring-buraydah.svg" alt={t.img2Alt} width={1400} height={933} loading="lazy" className="h-auto w-full rounded-2xl object-cover ring-1 ring-border" />
          <figcaption className="mt-3 text-center text-sm text-muted-foreground">{t.img2Cap}</figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <SectionHead kicker={t.useK} title={t.useH} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.uses.map((s, i) => (
            <div key={i} className="rounded-2xl bg-card p-6 ring-1 ring-border transition-transform duration-300 hover:-translate-y-1">
              <span className="font-display text-sm font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <SectionHead kicker={t.maintK} title={t.maintH} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.maint.map((s, i) => (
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
