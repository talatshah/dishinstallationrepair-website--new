import { useEffect, useState } from "react";
import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { useLang, SectionHead, PHONE, PHONE_TEL, MAP_EMBED, localizedPath, whatsappUrl, type Lang } from "@/components/site";
import { pageHead } from "@/lib/seo";

import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

export const Route = createFileRoute("/")({
  // Arabic is the default language: the root permanently redirects to /ar/.
  // The English homepage remains reachable at /en/ (see routes/en/index.tsx),
  // so there is no duplicate homepage content.
  beforeLoad: () => {
    throw redirect({ href: "/ar/", statusCode: 308 });
  },
  head: () => homeHead("ar"),
  component: IndexPage,
});

export function homeHead(lang: Lang) {
  return pageHead(
    lang,
    "/",
    {
      title: "Satellite Dish Installation & Repair in Buraydah | +966 56 812 2512",
      description:
        "Satellite dish installation, dish repair, signal alignment, receiver programming and CCTV camera installation in Buraydah. Same-day visits 8am-10pm, written warranty. Call +966 56 812 2512.",
      keywords:
        "satellite dish installation Buraydah, dish repair Buraydah, dish technician Buraydah, CCTV installation Buraydah",
      image: "/images/dish-installation-buraydah.svg",
    },
    {
      title: "فني دش بريدة | تركيب وصيانة الدش وكاميرات المراقبة",
      description:
        "فني دش في بريدة لتركيب الدش والستلايت وصيانة الدش وضبط إشارة الدش وبرمجة الرسيفر، وتركيب كاميرات مراقبة. زيارة في نفس اليوم من 8 صباحًا حتى 10 مساءً وضمان مكتوب. اتصل +966 56 812 2512.",
      keywords:
        "فني دش بريدة, تركيب دش بريدة, صيانة دش بريدة, ضبط إشارة الدش, برمجة رسيفر بريدة, تركيب كاميرات مراقبة بريدة",
      image: "/images/dish-installation-buraydah.svg",
    },
  );
}


const slides = [
  { src: hero1, en: "Technician aligning a satellite dish on a rooftop at dusk", ar: "فني دش يضبط إشارة الدش على سطح منزل" },
  { src: hero2, en: "Close-up of hands calibrating a satellite dish LNB", ar: "لقطة قريبة لضبط محول الدش" },
  { src: hero3, en: "Rooftops covered with satellite dishes at golden hour", ar: "أسطح مملوءة بأطباق الدش وقت الغروب" },
];


const copy = {
  en: {
    brand: "Buraydah Satellite",
    brandTag: "Dish Installation & Repair",
    langLabel: "عربي",
    callNow: "Call now",
    badge: "Signal locked · Buraydah",
    h1: "Satellite dish installation & repair in Buraydah",
    sub: "Crystal-clear signal, installed right the first time. Dish installation, signal alignment, receiver programming and CCTV cameras across Buraydah — same-day response and a written warranty on every job.",
    ctaCall: "Call",
    ctaWhats: "WhatsApp us",
    trust: [
      { t: "Same-day response", d: "We arrive fast" },
      { t: "Written warranty", d: "On every install" },
      { t: "Certified technicians", d: "Trained & insured" },
    ],
    kicker: "What we do",
    h2: "Every signal, handled end to end.",
    services: [
      { t: "Dish Installation", d: "New dish mounted, cabled and locked to the strongest signal.", img: "/images/dish-installation-buraydah.svg", alt: "Dish technician installing a satellite dish in Buraydah", to: "/dish-installation" },
      { t: "TV Setup", d: "Receivers, decoders and channel lists configured for you." },
      { t: "Repair", d: "Broken arms, loose cables and damaged LNBs fixed on site." },
      { t: "Alignment & Tuning", d: "Precise calibration for a stable, flicker-free picture." },
      { t: "Signal Troubleshooting", d: "We diagnose weak or lost signal and restore it fast." },
      { t: "Maintenance", d: "Scheduled checks to keep your signal strong year round." },
      { t: "CCTV Cameras", d: "Security camera installation and setup for homes and shops.", img: "/images/cctv-camera-installation-buraydah.svg", alt: "CCTV camera installation in Buraydah for homes and shops", to: "/cctv-installation" },
    ],
    findKicker: "Find us",
    findH: "Based in Buraydah, serving the whole city.",
    findP: "Call or message and we'll be on our way — homes, villas and shops across Buraydah.",
    rows: [
      { text: "7279 Al Imarah, At Taghirah, Buraydah 52361", ltr: true },
      { text: PHONE, ltr: true },
      { text: "Daily, 8am – 10pm", ltr: true },
    ],
    findCall: "Call now",
    findWhats: "WhatsApp",
    mapTitle: "Buraydah Satellite Dish Installation Services on Google Maps",
    footerBrand: "Buraydah Satellite Dish Installation Services",
    footerCopy: "© 2026 · Buraydah, Saudi Arabia",
    sticky: "Need a signal fix today?",
    stickyCall: "Call",
    stickyWhats: "WhatsApp",
  },
  ar: {
    brand: "فني دش بريدة",
    brandTag: "تركيب وصيانة الدش",
    langLabel: "EN",
    callNow: "اتصل الآن",
    badge: "إشارة ثابتة · بريدة",
    h1: "فني تركيب دش بريدة — إشارة نقية من أول مرة",
    sub: "تركيب الدش والستلايت وصيانة الدش وضبط إشارة الدش وبرمجة الرسيفر وتركيب كاميرات مراقبة في بريدة — زيارة في نفس اليوم وضمان مكتوب على كل عمل.",
    ctaCall: "اتصل",
    ctaWhats: "راسلنا على واتساب",
    trust: [
      { t: "استجابة في نفس اليوم", d: "نصل إليك بسرعة" },
      { t: "ضمان مكتوب", d: "على كل تثبيت" },
      { t: "فنيون معتمدون", d: "مدربون ومؤمنون" },
    ],
    kicker: "خدماتنا",
    h2: "كل إشارة، نعتني بها من البداية للنهاية.",
    services: [
      { t: "تركيب دش", d: "تركيب دش جديد مع التوصيل وضبط الإشارة على أقوى قمر.", img: "/images/dish-installation-buraydah.svg", alt: "فني دش يركب دش في بريدة", to: "/dish-installation" },
      { t: "برمجة الرسيفر", d: "برمجة الرسيفر وضبط قوائم القنوات والمفضلة لك." },
      { t: "صيانة الدش", d: "إصلاح أذرع الدش والكابلات التالفة والمحولات في الموقع." },
      { t: "ضبط إشارة الدش", d: "ضبط دقيق لإشارة الدش لصورة ثابتة بدون تقطّع." },
      { t: "إصلاح ضعف الإشارة", d: "نشخّص ضعف إشارة الدش أو فقدانها ونستعيدها بسرعة." },
      { t: "صيانة دورية", d: "فحوصات دورية لتبقى إشارة الدش قوية طوال العام." },
      { t: "كاميرات المراقبة", d: "تركيب كاميرات المراقبة وتشغيلها للمنازل والمحلات.", img: "/images/cctv-camera-installation-buraydah.svg", alt: "تركيب كاميرات مراقبة بريدة للمنازل والمحلات", to: "/cctv-installation" },
    ],
    findKicker: "موقعنا",
    findH: "مقرّنا في بريدة، نخدم المدينة كاملة.",
    findP: "اتصل أو راسلنا وسنكون في الطريق إليك — منازل وفيلات ومحلات في كل بريدة.",
    rows: [
      { text: "7279 حي العمارة، التغيره، بريدة 52361", ltr: false },
      { text: PHONE, ltr: true },
      { text: "يوميًا، 8 صباحًا – 10 مساءً", ltr: false },
    ],
    findCall: "اتصل الآن",
    findWhats: "واتساب",
    mapTitle: "فني دش بريدة على خرائط جوجل",
    footerBrand: "فني تركيب دش بريدة",
    footerCopy: "© 2026 · بريدة، السعودية",
    sticky: "تحتاج إصلاح الإشارة اليوم؟",
    stickyCall: "اتصل",
    stickyWhats: "واتساب",
  },
} as const;

export function IndexPage() {
  const { lang } = useLang();
  const [active, setActive] = useState(0);
  const t = copy[lang];
  const x = extra[lang];
  const isAr = lang === "ar";

  useEffect(() => {
    const id = window.setInterval(() => setActive((s) => (s + 1) % slides.length), 5000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <main>
      {/* HERO — image slider */}
      <section className="relative overflow-hidden bg-ink text-primary-foreground">
        <div className="absolute inset-0">
          {slides.map((slide, i) => (
            <img
              key={i}
              src={slide.src}
              alt={isAr ? slide.ar : slide.en}
              width={1920}
              height={1080}
              loading={i === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[900ms] ease-out ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-linear-to-r from-ink via-ink/70 to-ink/10" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="max-w-xl">
            <span className="inline-flex animate-fade items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1.5 text-xs font-medium text-mint ring-1 ring-primary-foreground/15">
              <span className="size-1.5 rounded-full bg-mint" />
              {t.badge}
            </span>
            <h1 className="mt-6 animate-rise font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {t.h1}
            </h1>
            <p className="mt-5 max-w-[46ch] animate-rise text-base text-pretty text-primary-foreground/70 [animation-delay:120ms] sm:text-lg">
              {t.sub}
            </p>
            <div className="mt-8 flex animate-rise flex-wrap gap-3 [animation-delay:240ms]">
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 rounded-full bg-mint px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-primary-foreground"
              >
                {t.ctaCall}
                <span dir="ltr" className="font-body">
                  {PHONE}
                </span>
              </a>
              <a
                href={whatsappUrl(lang)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-6 py-3 text-sm font-semibold text-primary-foreground ring-1 ring-primary-foreground/20 transition-colors hover:bg-primary-foreground/20"
              >
                {t.ctaWhats}
              </a>
            </div>
          </div>
        </div>

        {/* Slider dots */}
        <div className="absolute bottom-6 end-8 flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === active ? "w-6 bg-mint" : "w-1.5 bg-primary-foreground/40"
              }`}
            />
          ))}
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="bg-ink2 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 py-6 sm:grid-cols-3 sm:px-8">
          {t.trust.map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-lg bg-mint/15 font-display font-bold text-mint ring-1 ring-mint/30">
                {i + 1}
              </span>
              <div>
                <p className="font-display text-sm font-semibold">{item.t}</p>
                <p className="text-xs text-primary-foreground/50">{item.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
            {t.kicker}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {t.h2}
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.map((service, i) => (
            <div
              key={i}
              className="rounded-2xl bg-card p-6 ring-1 ring-border transition-transform duration-300 hover:-translate-y-1"
            >
              {"img" in service ? (
                <Link to={localizedPath(service.to, lang) as never}>
                  <img src={service.img} alt={service.alt} width={1400} height={933} loading="lazy" className="mb-4 h-auto w-full rounded-xl object-cover ring-1 ring-border" />
                </Link>
              ) : null}
              <div className="grid size-11 place-items-center rounded-lg bg-ink/5 font-display font-bold text-teal">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{service.t}</h3>
              <p className="mt-2 text-sm text-pretty text-muted-foreground">{service.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-ink text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">{x.whyK}</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">{x.whyH}</h2>
            <p className="mt-4 max-w-[48ch] text-primary-foreground/70 text-pretty">{x.whyP}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {x.stats.map((s, i) => (
              <div key={i} className="rounded-2xl bg-primary-foreground/5 p-6 ring-1 ring-primary-foreground/10">
                <p dir="ltr" className="font-display text-3xl font-bold text-mint">{s.n}</p>
                <p className="mt-1 text-sm text-primary-foreground/70">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <SectionHead kicker={x.procK} title={x.procH} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {x.steps.map((s, i) => (
            <div key={i} className="rounded-2xl bg-card p-6 ring-1 ring-border">
              <span className="font-display text-sm font-bold text-teal">{`0${i + 1}`}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AREAS */}
      <section className="bg-ink/5">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <SectionHead kicker={x.areaK} title={x.areaH} />
          <div className="mt-8 flex flex-wrap gap-2">
            {x.areas.map((a) => (
              <span key={a} className="rounded-full bg-card px-4 py-2 text-sm ring-1 ring-border">{a}</span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 py-20 sm:px-8">
        <SectionHead kicker={x.faqK} title={x.faqH} />
        <div className="mt-8 space-y-3">
          {x.faqs.map((f, i) => (
            <details key={i} className="group rounded-2xl bg-card p-5 ring-1 ring-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-semibold">
                {f.q}
                <span className="text-teal transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground text-pretty">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* SEARCH KEYWORDS */}
      <section className="mx-auto max-w-4xl px-5 pb-4 sm:px-8">
        <SectionHead kicker={x.kwK} title={x.kwH} />
        <div className="mt-6 flex flex-wrap gap-2">
          {x.kws.map((k) => (
            <Link key={k} to={localizedPath(k.toLowerCase().includes("cctv") || k.includes("كاميرات") ? "/cctv-installation" : "/dish-installation", lang) as never} dir="auto" className="rounded-full bg-card px-4 py-2 text-sm text-muted-foreground ring-1 ring-border hover:text-teal">{k}</Link>
          ))}
        </div>
      </section>

      {/* MAP + CONTACT */}
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-card p-6 ring-1 ring-border sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
              {t.findKicker}
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-balance sm:text-3xl">
              {t.findH}
            </h2>
            <p className="mt-2 max-w-[46ch] text-sm text-pretty text-muted-foreground">
              {t.findP}
            </p>
            <div className="mt-6 space-y-4 text-sm">
              {t.rows.map((row, i) => (
                <div key={i} className="flex gap-3">
                  <span className="font-display font-bold text-teal">
                    {`0${i + 1}`}
                  </span>
                  <p dir={row.ltr ? "ltr" : undefined} className="text-foreground/70">
                    {row.text}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={PHONE_TEL}
                className="inline-flex items-center rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-ink2"
              >
                {t.findCall}
              </a>
              <a
                href={whatsappUrl(lang)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full bg-mint px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-primary-foreground"
              >
                {t.findWhats}
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl bg-card p-3 ring-1 ring-border">
            <div className="aspect-[4/3] overflow-hidden rounded-xl bg-ink/5">
              <iframe
                src={MAP_EMBED}
                title={t.mapTitle}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

const extra = {
  en: {
    whyK: "Why choose us",
    whyH: "Local technicians who treat your roof like their own.",
    whyP: "We are a Buraydah-based team focused only on satellite dishes. Clear pricing before we start, tidy cabling, and a written warranty on every job.",
    stats: [
      { n: "8am–10pm", l: "Open every day" },
      { n: "Same day", l: "Visits across Buraydah" },
      { n: "100%", l: "Written warranty" },
      { n: "EN / AR", l: "We speak your language" },
    ],
    procK: "How it works",
    procH: "Four simple steps to a perfect picture.",
    steps: [
      { t: "Call or WhatsApp", d: "Tell us the problem and your location in Buraydah." },
      { t: "Fixed quote", d: "We share a clear price before any work starts." },
      { t: "On-site visit", d: "Our technician installs, repairs or aligns your dish." },
      { t: "Test & warranty", d: "We test every channel and give you a written warranty." },
    ],
    areaK: "Service areas",
    areaH: "Serving homes, villas and shops across Buraydah.",
    areas: ["At Taghirah", "Al Imarah", "Al Rayyan", "Al Nahdah", "Al Safra", "Al Iskan", "Al Fayziyah", "Al Khubaib", "Al Hilal", "Qassim region"],
    kwK: "Popular searches",
    kwH: "How people find us in Buraydah.",
    kws: ["Dish installation Buraydah", "Dish repair Buraydah", "Receiver setup Buraydah", "CCTV installation Buraydah"],
    faqK: "FAQ",
    faqH: "Common questions",
    faqs: [
      { q: "How fast can you come?", a: "In most cases we visit the same day anywhere in Buraydah." },
      { q: "Do you give a warranty?", a: "Yes, every installation and repair comes with a written warranty." },
      { q: "Which satellites do you set up?", a: "We align dishes for Arabsat, Nilesat, Hotbird and other popular satellites." },
      { q: "What are your working hours?", a: "We are open daily from 8am to 10pm." },
      { q: "How much will it cost?", a: "We confirm the exact price before any work starts, so there are no surprises." },
    ],
  },
  ar: {
    whyK: "لماذا نحن",
    whyH: "فنيون محليون يعتنون بسطح منزلك كأنه منزلهم.",
    whyP: "فريق من بريدة متخصص في تركيب وصيانة الدش والستلايت وكاميرات المراقبة. سعر واضح قبل البدء، توصيلات مرتبة، وضمان مكتوب على كل عمل.",
    stats: [
      { n: "8–10", l: "مفتوح يوميًا" },
      { n: "نفس اليوم", l: "زيارات في كل بريدة" },
      { n: "100%", l: "ضمان مكتوب" },
      { n: "EN / AR", l: "نتحدث لغتك" },
    ],
    procK: "كيف نعمل",
    procH: "أربع خطوات بسيطة لصورة مثالية.",
    steps: [
      { t: "اتصل أو واتساب", d: "أخبرنا بالمشكلة وموقعك في بريدة." },
      { t: "سعر ثابت", d: "نعطيك سعرًا واضحًا قبل بدء العمل." },
      { t: "زيارة ميدانية", d: "يقوم الفني بالتثبيت أو الإصلاح أو المعايرة." },
      { t: "فحص وضمان", d: "نفحص كل القنوات ونعطيك ضمانًا مكتوبًا." },
    ],
    areaK: "مناطق الخدمة",
    areaH: "نخدم المنازل والفلل والمحلات في كل بريدة.",
    areas: ["التغيره", "العمارة", "الريان", "النهضة", "الصفراء", "الإسكان", "الفايزية", "الخبيب", "الهلال", "منطقة القصيم"],
    kwK: "الأكثر بحثًا",
    kwH: "كيف يجدك الناس في بريدة.",
    kws: ["فني دش بريدة", "تركيب دش بريدة", "صيانة دش بريدة", "ضبط إشارة الدش", "برمجة رسيفر بريدة", "تركيب كاميرات مراقبة بريدة"],
    faqK: "الأسئلة الشائعة",
    faqH: "أسئلة متكررة",
    faqs: [
      { q: "متى يمكنكم الحضور؟", a: "غالبًا نزورك في نفس اليوم في أي مكان في بريدة." },
      { q: "هل يوجد ضمان؟", a: "نعم، كل تثبيت وإصلاح يأتي مع ضمان مكتوب." },
      { q: "ما الأقمار التي تضبطونها؟", a: "نضبط عربسات ونايلسات وهوتبيرد وغيرها." },
      { q: "ما أوقات العمل؟", a: "مفتوح يوميًا من 8 صباحًا حتى 10 مساءً." },
      { q: "كم سعر الخدمة؟", a: "نؤكد السعر بالضبط قبل بدء أي عمل، حتى لا تكون هناك مفاجآت." },
    ],
  },
} as const;
