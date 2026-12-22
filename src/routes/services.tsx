import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, AreasSection, Breadcrumbs, GuidesSection, PHONE, PHONE_TEL, localizedPath, useLang, whatsappUrl, type Lang, ADDRESS_EN, ADDRESS_AR } from "@/components/site";
import { pageHead, serviceFaqScripts } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () => servicesHead("ar"),
  component: ServicesPage,
});

const faqs = {
  en: [
    { q: "What services do you provide in Buraydah?", a: "We provide satellite dish installation and repair, signal alignment, receiver programming, and CCTV camera installation for homes, villas and shops in Buraydah." },
    { q: "Can I book a dish or CCTV visit on the same day?", a: "Same-day visits are available in most parts of Buraydah, subject to technician availability. Call or WhatsApp to confirm a suitable time." },
    { q: "Can dish and CCTV work be done in one visit?", a: "Yes. Buraydah Satellite provides dish, receiver and CCTV camera services with the same local team in Buraydah, so both jobs can usually be completed in a single visit." },
    { q: "Can you set up CCTV viewing on my phone?", a: "Yes. Where the camera system and internet connection support it, we can configure mobile viewing and show you how to use it." },
    { q: "Which areas do you serve?", a: "We serve customers in Buraydah, including homes, villas, apartments and shops. Contact us to confirm availability for your district or nearby location." },
  ],
  ar: [
    { q: "ما الخدمات التي تقدمونها في بريدة؟", a: "نقدم تركيب وصيانة الدش والستلايت وضبط الإشارة وبرمجة الرسيفر وتركيب كاميرات المراقبة للمنازل والفلل والمحلات في بريدة." },
    { q: "هل يمكن حجز زيارة في نفس اليوم؟", a: "تتوفر الزيارة في نفس اليوم في معظم أحياء بريدة حسب توفر الفني. اتصل أو راسلنا على واتساب لتأكيد الموعد المناسب." },
    { q: "هل يمكن عمل الدش والكاميرات في زيارة واحدة؟", a: "نعم. Buraydah Satellite يقدم خدمات فني دش وكاميرات مراقبة في بريدة من نفس الفريق المحلي، فيمكن إنجاز العملين غالبًا في زيارة واحدة." },
    { q: "هل يمكن مشاهدة كاميرات المراقبة من الجوال؟", a: "نعم، إذا كان نظام الكاميرات واتصال الإنترنت يدعمان ذلك، يمكننا ضبط المشاهدة من الجوال وشرح طريقة الاستخدام." },
    { q: "ما المناطق التي تخدمونها؟", a: "نخدم العملاء في بريدة للمنازل والفلل والشقق والمحلات. تواصل معنا لتأكيد توفر الخدمة في حيك أو منطقتك القريبة." },
  ],
};

export function servicesHead(lang: Lang) {
  return pageHead(
    lang,
    "/services",
    {
      title: "Dish & CCTV Installation Services in Buraydah | Buraydah Satellite",
      description: "Looking for a dish technician or CCTV installer in Buraydah? Explore satellite dish installation, dish repair, receiver setup and security camera services. Call or WhatsApp +966 56 812 2512.",
      keywords: "dish installation Buraydah, dish repair Buraydah, dish technician Buraydah, receiver programming Buraydah, CCTV installation Buraydah, CCTV technician Buraydah",
      image: "/images/buraydah-satellite-wordmark.svg",
    },
    {
      title: "خدمات فني دش وكاميرات مراقبة في بريدة | Buraydah Satellite",
      description: "تحتاج فني دش وكاميرات مراقبة في بريدة؟ نقدم تركيب دش وستلايت ووزن الصحن وبرمجة الرسيفر وتنزيل القنوات وتركيب وصيانة كاميرات مراقبة للمنازل والفلل والمحلات والمستودعات. اتصل أو واتساب +966 56 812 2512.",
      keywords: "فني دش وكاميرات مراقبة بريدة, تركيب دش بريدة, تركيب ستلايت بريدة, وزن الصحن, برمجة رسيفر بريدة, تركيب كاميرات مراقبة بريدة, فني كاميرات مراقبة بريدة",
      image: "/images/buraydah-satellite-wordmark.svg",
    },
    serviceFaqScripts({
      lang,
      path: "/services",
      serviceName: lang === "ar" ? "خدمات تركيب الدش وكاميرات المراقبة في بريدة" : "Dish and CCTV installation services in Buraydah",
      serviceType: lang === "ar" ? "تركيب وصيانة الدش وكاميرات المراقبة" : "Satellite dish installation, repair and CCTV camera installation",
      description: lang === "ar"
        ? "تركيب وصيانة الدش والرسيفر وكاميرات المراقبة للمنازل والفلل والمحلات في بريدة."
        : "Satellite dish installation and repair, receiver setup and CCTV camera installation for homes, villas and shops in Buraydah.",
      image: "/images/buraydah-satellite-wordmark.svg",
      faqs: faqs[lang],
      breadcrumb: [{ name: "الرئيسية", path: "/" }, { name: "الخدمات", path: "/services" }],
    }),
  );
}

const content = {
  en: {
    kicker: "Local installation team · Buraydah",
    h: "Dish & CCTV installation services in Buraydah",
    sub: "Buraydah Satellite — one local contact for satellite dish installation, receiver programming, dish repair and CCTV camera systems for your home, villa, shop or warehouse in Buraydah, in a single visit.",
    call: "Call now",
    whats: "WhatsApp",
    servicesK: "What we do",
    servicesH: "Practical installation and repair services",
    services: [
      { to: "/dish-installation", img: "/images/dish-installation-buraydah.svg", alt: "Satellite dish installation on a property in Buraydah", t: "Dish installation", d: "New dish supply and installation for villas, apartments and shops, with secure mounting and tidy cable routing.", detail: "Explore dish installation" },
      { t: "Dish repair & signal alignment", d: "Help with weak or lost signal, dish movement, damaged cables, LNB faults and picture interruptions." },
      { t: "Receiver setup & programming", d: "Receiver configuration, channel tuning, satellite settings and help after a reset or missing channels." },
      { t: "Multi-TV dish systems", d: "Dish and distribution setup for properties that need satellite signal on more than one television." },
      { to: "/cctv-installation", img: "/images/cctv-camera-installation-buraydah.svg", alt: "Security camera installed outside a property in Buraydah", t: "CCTV camera installation", d: "Indoor and outdoor security camera installation for homes, villas and shops, with recording and mobile-viewing setup where supported.", detail: "Explore CCTV installation" },
      { t: "CCTV troubleshooting & upgrades", d: "Assistance with camera positioning, recording setup, connection issues and adding cameras to compatible systems." },
    ],
    whyK: "Why choose us",
    whyH: "Clear service, careful work and local support",
    why: [
      { t: "Local Buraydah service", d: "A local point of contact for dish and CCTV work around Buraydah. Tell us your district when you call." },
      { t: "Work confirmed before we start", d: "We discuss the required work and agree exactly what will be done before starting." },
      { t: "Installation checked", d: "We test the dish signal or camera system with you before wrapping up the visit." },
      { t: "Two services, one contact", d: "Arrange dish, receiver and CCTV assistance through the same contact number." },
    ],
    processK: "Simple booking",
    processH: "How it works",
    steps: [
      { n: "01", t: "Call or WhatsApp", d: "Tell us whether you need dish or CCTV service and share your Buraydah district." },
      { n: "02", t: "Discuss the job", d: "We ask a few practical questions and explain the expected work." },
      { n: "03", t: "Arrange a visit", d: "We confirm an available appointment that suits your location." },
      { n: "04", t: "Test together", d: "We check the installation or repair with you before the job is complete." },
    ],
    areaK: "Local service area",
    areaH: "Serving homes and businesses in Buraydah",
    areaP: "We provide dish and CCTV services across Buraydah neighbourhoods and suburbs, for homes, villas, shops and warehouses. Tell us your district when you call and we will confirm the visit time.",
    addressLabel: "Business address",
    faqK: "FAQs",
    faqH: "Questions customers often ask",
    finalH: "Need a dish technician or CCTV installer in Buraydah?",
    finalP: "Tell us what you need. Call or WhatsApp to discuss the service and arrange a visit.",
    allDish: "Dish & receiver services",
    allCctv: "CCTV camera services",
  },
  ar: {
    kicker: "فني محلي · بريدة",
    h: "خدمات فني دش وكاميرات مراقبة في بريدة",
    sub: "Buraydah Satellite — جهة واحدة لخدمات تركيب دش وستلايت ووزن الصحن وبرمجة الرسيفر وتنزيل القنوات وتركيب وصيانة كاميرات مراقبة للمنازل والفلل والمحلات والمستودعات في بريدة، في زيارة واحدة.",
    call: "اتصل الآن",
    whats: "واتساب",
    servicesK: "خدماتنا",
    servicesH: "خدمات تركيب وصيانة تلبي احتياجك",
    services: [
      { to: "/dish-installation", img: "/images/dish-installation-buraydah.svg", alt: "فني دش بريدة يركب صحن دش وستلايت على مبنى في بريدة", t: "تركيب الدش والستلايت", d: "توريد وتركيب الدش للفلل والشقق والمحلات مع تثبيت آمن وتمديد مرتب للكابلات.", detail: "تفاصيل تركيب الدش" },
      { t: "صيانة الدش ووزن الصحن", d: "معالجة ضعف أو انقطاع الإشارة ووزن الصحن وضبط وزنية الصحن وتركيب رأس الدش وتبديل المحول LNB والكيبل المتشقق من الشمس." },
      { t: "برمجة الرسيفر وتنزيل القنوات", d: "برمجة الرسيفر وتنزيل وترتيب القنوات وتحديث الترددات على نايل سات وعرب سات بدر وهوتبيرد، والمساعدة عند اختفاء القنوات." },
      { t: "تمديد دش لعدة غرف", d: "تمديد دش لعدة غرف بموزع لعدة شاشات، وفك ونقل الدش عند الانتقال لبيت جديد داخل بريدة." },
      { to: "/cctv-installation", img: "/images/cctv-camera-installation-buraydah.svg", alt: "فني كاميرات مراقبة بريدة يثبت كاميرا مراقبة برؤية ليلية خارج مبنى في بريدة", t: "تركيب كاميرات مراقبة", d: "كاميرات مراقبة للمنازل والفلل والمحلات والمستودعات برؤية ليلية وأنظمة 4 و8 و16 كاميرا وربط الكاميرات بالجوال.", detail: "تفاصيل تركيب الكاميرات" },
      { t: "صيانة كاميرات مراقبة", d: "صيانة كاميرات مراقبة وإصلاح نظام قائم: ضبط الزوايا والتسجيل وربط الجوال وتغيير كلمة المرور وإضافة كاميرات." },
    ],
    whyK: "لماذا تختارنا",
    whyH: "خدمة واضحة وتركيب بعناية ومتابعة محلية",
    why: [
      { t: "خدمة محلية في بريدة", d: "جهة تواصل محلية لخدمات الدش وكاميرات المراقبة في بريدة. أخبرنا باسم الحي عند الاتصال." },
      { t: "تأكيد العمل قبل البدء", d: "نناقش العمل المطلوب ونتفق عليه بالضبط قبل أن نبدأ." },
      { t: "فحص الخدمة معك", d: "نفحص إشارة الدش أو نظام الكاميرات معك قبل إنهاء الزيارة." },
      { t: "خدمتان ورقم واحد", d: "يمكنك طلب خدمات الدش والرسيفر وكاميرات المراقبة من خلال رقم تواصل واحد." },
    ],
    processK: "حجز سهل",
    processH: "كيف تتم الخدمة؟",
    steps: [
      { n: "01", t: "اتصل أو راسلنا", d: "أخبرنا هل تحتاج خدمة دش أم كاميرات مراقبة، واذكر الحي في بريدة." },
      { n: "02", t: "تحديد المطلوب", d: "نسألك عن تفاصيل بسيطة ونوضح طبيعة العمل المطلوب." },
      { n: "03", t: "تأكيد الزيارة", d: "ننسق موعدًا متاحًا يناسب موقعك." },
      { n: "04", t: "الفحص معك", d: "نفحص التركيب أو الصيانة معك قبل إتمام العمل." },
    ],
    areaK: "نطاق الخدمة المحلي",
    areaH: "نخدم المنازل والأعمال في بريدة",
    areaP: "نقدم خدمات الدش وكاميرات المراقبة في أحياء بريدة وضواحيها للمنازل والفلل والمحلات والمستودعات. اذكر اسم حيك عند الاتصال وسنؤكد لك موعد الزيارة.",
    addressLabel: "عنوان النشاط",
    faqK: "الأسئلة الشائعة",
    faqH: "إجابات عن أسئلة العملاء",
    finalH: "تحتاج فني دش أو تركيب كاميرات مراقبة في بريدة؟",
    finalP: "أخبرنا بما تحتاج إليه. اتصل أو راسلنا على واتساب لمناقشة الخدمة وتنسيق الزيارة.",
    allDish: "خدمات الدش والرسيفر",
    allCctv: "خدمات كاميرات المراقبة",
  },
} as const;

export function ServicesPage() {
  const { lang } = useLang();
  const t = content[lang];
  const questions = faqs[lang];
  return (
    <main>
      <PageHero kicker={t.kicker} title={t.h} sub={t.sub} />
      <Breadcrumbs lang={lang} items={[{ to: "/", label: lang === "ar" ? "الرئيسية" : "Home" }, { label: t.h }]} />
      <section className="mx-auto flex max-w-7xl flex-col gap-4 px-5 pb-12 pt-8 sm:flex-row sm:px-8">
        <a href={PHONE_TEL} className="inline-flex items-center justify-center rounded-full bg-teal px-7 py-3 font-semibold text-white transition hover:opacity-90">{t.call} · {PHONE}</a>
        <a href={whatsappUrl(lang)} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-border px-7 py-3 font-semibold transition hover:bg-card">{t.whats}</a>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">{t.servicesK}</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">{t.servicesH}</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.map((s, i) => (
            <article key={i} className="overflow-hidden rounded-2xl bg-card ring-1 ring-border">
              {"img" in s ? <Link to={localizedPath(s.to, lang) as never}><img src={s.img} alt={s.alt} width={1400} height={933} loading="lazy" className="aspect-[16/9] w-full object-cover" /></Link> : null}
              <div className="p-6">
                <span className="text-xs font-bold tracking-widest text-teal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-display text-xl font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.d}</p>
                {"to" in s ? <Link to={localizedPath(s.to, lang) as never} className="mt-4 inline-flex text-sm font-semibold text-teal hover:underline">{s.detail} →</Link> : <a href={PHONE_TEL} className="mt-4 inline-flex text-sm font-semibold text-teal hover:underline">{t.call} →</a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-card py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">{t.whyK}</p>
          <h2 className="mt-2 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl">{t.whyH}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.why.map((item, i) => <article key={i} className="rounded-2xl bg-background p-6 ring-1 ring-border"><span className="font-display text-2xl font-bold text-teal">0{i + 1}</span><h3 className="mt-3 font-display text-lg font-semibold">{item.t}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{item.d}</p></article>)}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">{t.processK}</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">{t.processH}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step) => <article key={step.n} className="border-t-2 border-teal pt-5"><span className="text-sm font-bold text-teal">{step.n}</span><h3 className="mt-2 font-display text-lg font-semibold">{step.t}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{step.d}</p></article>)}
        </div>
      </section>

      <section className="bg-card py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">{t.areaK}</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">{t.areaH}</h2>
            <p className="mt-4 leading-7 text-muted-foreground">{t.areaP}</p>
            <p className="mt-6 text-sm font-semibold">{t.addressLabel}</p>
            <address className="mt-2 not-italic text-sm leading-7 text-muted-foreground">{lang === "ar" ? ADDRESS_AR : ADDRESS_EN}</address>
            <a href="https://www.google.com/maps/search/?api=1&query=7279%20Al%20Imarah%2C%20At%20Taghirah%2C%20Buraydah%2052361%2C%20Saudi%20Arabia" target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-semibold text-teal hover:underline">{lang === "ar" ? "عرض الموقع على خرائط Google" : "View location on Google Maps"} →</a>
          </div>
          <div className="rounded-2xl bg-background p-7 ring-1 ring-border">
            <h3 className="font-display text-xl font-semibold">{t.allDish}</h3>
            <Link to={localizedPath("/dish-installation", lang) as never} className="mt-2 inline-flex text-sm font-semibold text-teal hover:underline">{lang === "ar" ? "تركيب وصيانة الدش في بريدة" : "Dish installation & repair in Buraydah"} →</Link>
            <div className="my-6 border-t border-border" />
            <h3 className="font-display text-xl font-semibold">{t.allCctv}</h3>
            <Link to={localizedPath("/cctv-installation", lang) as never} className="mt-2 inline-flex text-sm font-semibold text-teal hover:underline">{lang === "ar" ? "تركيب كاميرات مراقبة في بريدة" : "CCTV camera installation in Buraydah"} →</Link>
          </div>
        </div>
      </section>

      <AreasSection lang={lang} kicker={t.areaK} title={lang === "ar" ? "أحياء بريدة التي نخدمها" : "Buraydah neighbourhoods we serve"} intro={t.areaP} />
      <GuidesSection lang={lang} />
      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal">{t.faqK}</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">{t.faqH}</h2>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {questions.map((f, i) => <details key={i} className="py-5"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-3 text-sm leading-7 text-muted-foreground">{f.a}</p></details>)}
        </div>
      </section>

      <section className="bg-ink py-16 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{t.finalH}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/70">{t.finalP}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={PHONE_TEL} className="rounded-full bg-mint px-7 py-3 font-semibold text-ink">{t.call} · {PHONE}</a>
            <a href={whatsappUrl(lang)} target="_blank" rel="noreferrer" className="rounded-full bg-primary-foreground/10 px-7 py-3 font-semibold text-primary-foreground ring-1 ring-primary-foreground/20">{t.whats}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
