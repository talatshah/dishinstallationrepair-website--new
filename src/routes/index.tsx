import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useLang, SectionHead, AreasSection, GuidesSection, PHONE, PHONE_TEL, MAP_EMBED, localizedPath, whatsappUrl, type Lang } from "@/components/site";
import { faqScript, pageHead } from "@/lib/seo";

import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

export const Route = createFileRoute("/")({
  head: () => homeHead("ar"),
  component: IndexPage,
});

export function homeHead(lang: Lang) {
  return pageHead(
    lang,
    "/",
    {
      title: "Dish & CCTV Installation in Buraydah | Buraydah Satellite",
      description:
        "Professional satellite dish installation and repair, plus CCTV camera installation in Buraydah. Same-day visits 8am-10pm. Call +966 56 812 2512.",
      keywords:
        "satellite dish installation Buraydah, dish repair Buraydah, dish technician Buraydah, CCTV installation Buraydah",
      image: "/images/dish-installation-buraydah.svg",
    },
    {
      title: "فني دش وكاميرات مراقبة في بريدة | تركيب دش وستلايت وكاميرات",
      description:
        "فني دش وكاميرات مراقبة في بريدة من Buraydah Satellite: تركيب دش وستلايت ووزن الصحن وبرمجة الرسيفر وتركيب كاميرات مراقبة للمنازل والمحلات، في زيارة واحدة. يوميًا 8 صباحًا – 10 مساءً. اتصل +966 56 812 2512.",
      keywords:
        "فني دش وكاميرات مراقبة بريدة, فني دش بريدة, تركيب دش بريدة, تركيب ستلايت بريدة, وزن الصحن, برمجة رسيفر بريدة, تركيب كاميرات مراقبة بريدة, فني كاميرات مراقبة بريدة",
      image: "/images/dish-installation-buraydah.svg",
    },
    [faqScript(extra.ar.faqs)],
  );
}


const slides = [
  { src: hero1, en: "Technician aligning a satellite dish on a rooftop at dusk", ar: "فني دش يضبط إشارة الدش على سطح منزل" },
  { src: hero2, en: "Close-up of hands calibrating a satellite dish LNB", ar: "لقطة قريبة لضبط محول الدش" },
  { src: hero3, en: "Rooftops covered with satellite dishes at golden hour", ar: "أسطح مملوءة بأطباق الدش وقت الغروب" },
  { src: "/images/cctv-camera-installation-buraydah.svg", en: "CCTV security camera installation for a Buraydah property", ar: "تركيب كاميرات مراقبة في بريدة" },
];


const copy = {
  en: {
    brand: "Buraydah Satellite",
    brandTag: "Dish & CCTV Services",
    langLabel: "عربي",
    callNow: "Call now",
    badge: "Dish & CCTV services · Buraydah",
    h1: "Dish & CCTV technician in Buraydah",
    sub: "Buraydah Satellite: satellite dish and receiver installation and repair, plus CCTV camera installation for homes, villas and shops across Buraydah — dish and cameras in one visit, same-day response.",
    ctaCall: "Call",
    ctaWhats: "WhatsApp us",
    trust: [
      { t: "Same-day response", d: "We arrive fast" },
      { t: "Careful installation", d: "Clean, tested work" },
      { t: "Open daily", d: "8am – 10pm, every day" },
    ],
    kicker: "What we do",
    h2: "Dish and CCTV solutions for homes and businesses.",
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
    sticky: "Need dish or CCTV service today?",
    stickyCall: "Call",
    stickyWhats: "WhatsApp",
  },
  ar: {
    brand: "فني دش بريدة",
    brandTag: "خدمات الدش وكاميرات المراقبة",
    langLabel: "EN",
    callNow: "اتصل الآن",
    badge: "خدمات الدش وكاميرات المراقبة · بريدة",
    h1: "فني دش وكاميرات مراقبة في بريدة",
    sub: "Buraydah Satellite: تركيب دش وستلايت ووزن الصحن وبرمجة الرسيفر، وتركيب كاميرات مراقبة للمنازل والفلل والمحلات في بريدة — الدش والكاميرات في زيارة واحدة، وفي نفس اليوم.",
    ctaCall: "اتصل",
    ctaWhats: "راسلنا على واتساب",
    trust: [
      { t: "استجابة في نفس اليوم", d: "نصل إليك بسرعة" },
      { t: "تركيب متقن", d: "عمل نظيف ومفحوص" },
      { t: "مفتوح يوميًا", d: "8 صباحًا – 10 مساءً كل يوم" },
    ],
    kicker: "خدماتنا",
    h2: "خدمات الدش وكاميرات المراقبة للمنازل والمحلات.",
    services: [
      { t: "تركيب دش وستلايت", d: "تركيب دش جديد مع التوصيل ووزن الصحن على نايل سات أو عرب سات بدر أو هوتبيرد.", img: "/images/dish-installation-buraydah.svg", alt: "فني دش بريدة يركب صحن دش وستلايت على سطح منزل في بريدة", to: "/dish-installation" },
      { t: "برمجة الرسيفر", d: "برمجة الرسيفر وضبط قوائم القنوات والمفضلة لك." },
      { t: "صيانة الدش", d: "إصلاح أذرع الدش والكابلات التالفة والمحولات في الموقع." },
      { t: "ضبط إشارة الدش", d: "ضبط دقيق لإشارة الدش لصورة ثابتة بدون تقطّع." },
      { t: "إصلاح ضعف الإشارة", d: "نشخّص ضعف إشارة الدش أو فقدانها ونستعيدها بسرعة." },
      { t: "صيانة دورية", d: "فحوصات دورية لتبقى إشارة الدش قوية طوال العام." },
      { t: "كاميرات المراقبة", d: "تركيب كاميرات مراقبة للمنازل والفلل والمحلات والمستودعات وربطها بالجوال.", img: "/images/cctv-camera-installation-buraydah.svg", alt: "فني كاميرات مراقبة بريدة يركب كاميرا مراقبة برؤية ليلية في بريدة", to: "/cctv-installation" },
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
    sticky: "تحتاج خدمة الدش أو كاميرات المراقبة اليوم؟",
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

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-28">
          <div className="max-w-xl">
            <span className="inline-flex animate-fade items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1.5 text-xs font-medium text-mint ring-1 ring-primary-foreground/15">
              <span className="size-1.5 rounded-full bg-mint" />
              {t.badge}
            </span>
            <h1 className="mt-5 animate-rise font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:mt-6 sm:text-5xl lg:text-6xl">
              {t.h1}
            </h1>
            <p className="mt-5 max-w-[46ch] animate-rise text-base text-pretty text-primary-foreground/70 [animation-delay:120ms] sm:text-lg">
              {t.sub}
            </p>
            <div className="mt-6 flex animate-rise flex-col gap-3 [animation-delay:240ms] sm:mt-8 sm:flex-row sm:flex-wrap">
              <a
                href={PHONE_TEL}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-mint px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-primary-foreground sm:w-auto sm:px-6"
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
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary-foreground/10 px-6 py-3 text-sm font-semibold text-primary-foreground ring-1 ring-primary-foreground/20 transition-colors hover:bg-primary-foreground/20 sm:w-auto"
              >
                {t.ctaWhats}
              </a>
            </div>
          </div>
        </div>

        {/* Slider dots */}
        <div className="absolute bottom-4 end-4 flex gap-1.5 sm:bottom-6 sm:end-8">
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
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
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
              className="rounded-2xl bg-card p-4 ring-1 ring-border transition-transform duration-300 sm:p-6 sm:hover:-translate-y-1"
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
              <div key={i} className="rounded-2xl bg-primary-foreground/5 p-4 ring-1 ring-primary-foreground/10 sm:p-6">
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
      <div className="bg-ink/5">
        <AreasSection lang={lang} kicker={x.areaK} title={x.areaH} intro={x.areaIntro} />
      </div>
      <GuidesSection lang={lang} />

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-8 sm:py-20">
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
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-8 sm:pb-24">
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
    whyP: "Buraydah Satellite is a Buraydah-based team providing satellite dish and receiver services as well as CCTV camera installation and maintenance — one contact for dish and cameras, tidy work, tested before we leave.",
    stats: [
      { n: "8am–10pm", l: "Open every day" },
      { n: "Same day", l: "Visits across Buraydah" },
      { n: "100%", l: "Quality checks" },
      { n: "EN / AR", l: "We speak your language" },
    ],
    procK: "How it works",
    procH: "Four simple steps to a perfect picture.",
    steps: [
      { t: "Call or WhatsApp", d: "Tell us the problem and your location in Buraydah." },
      { t: "Confirm the job", d: "We agree exactly what will be done before work starts." },
      { t: "On-site visit", d: "Our technician installs, repairs or aligns your dish." },
      { t: "Final testing", d: "We test every channel before completing the job." },
    ],
    areaIntro: "Dish and CCTV services across Buraydah neighbourhoods and suburbs. Tell us your district when you call or WhatsApp, and we will confirm the same-day visit time.",
    areaK: "Service areas",
    areaH: "Serving homes, villas and shops across Buraydah.",
    kwK: "Popular searches",
    kwH: "How people find us in Buraydah.",
    kws: ["Dish installation Buraydah", "Dish repair Buraydah", "Receiver setup Buraydah", "CCTV installation Buraydah"],
    faqK: "FAQ",
    faqH: "Common questions",
    faqs: [
      { q: "How fast can you come?", a: "In most cases we visit the same day anywhere in Buraydah." },
      { q: "Do you test the installation?", a: "Yes, we test every channel before completing the job." },
      { q: "Which satellites do you set up?", a: "We align dishes for Arabsat, Nilesat, Hotbird and other popular satellites." },
      { q: "What are your working hours?", a: "We are open daily from 8am to 10pm." },
      { q: "Can you do dish and CCTV work in one visit?", a: "Yes. Buraydah Satellite handles dish, receiver and CCTV camera work with the same local team, so both jobs can usually be done in a single visit in Buraydah." },
    ],
  },
  ar: {
    whyK: "لماذا نحن",
    whyH: "فنيون محليون يعتنون بسطح منزلك كأنه منزلهم.",
    whyP: "Buraydah Satellite فريق من بريدة متخصص في تركيب وصيانة الدش والستلايت وبرمجة الرسيفر وتركيب وصيانة كاميرات المراقبة — فني دش وكاميرات مراقبة في بريدة برقم واحد وزيارة واحدة، وعمل مرتب ومفحوص قبل المغادرة.",
    stats: [
      { n: "8–10", l: "مفتوح يوميًا" },
      { n: "نفس اليوم", l: "زيارات في كل بريدة" },
      { n: "100%", l: "فحص الجودة" },
      { n: "EN / AR", l: "نتحدث لغتك" },
    ],
    procK: "كيف نعمل",
    procH: "أربع خطوات بسيطة لصورة مثالية.",
    steps: [
      { t: "اتصل أو واتساب", d: "أخبرنا بالمشكلة وموقعك في بريدة." },
      { t: "تأكيد العمل", d: "نتفق على العمل المطلوب بالضبط قبل أن نبدأ." },
      { t: "زيارة ميدانية", d: "يقوم الفني بالتثبيت أو الإصلاح أو المعايرة." },
      { t: "الفحص النهائي", d: "نفحص جميع القنوات قبل إتمام العمل." },
    ],
    areaIntro: "خدمات الدش وكاميرات المراقبة في أحياء بريدة وضواحيها. اذكر اسم حيك عند الاتصال أو مراسلتنا على واتساب، وسنؤكد لك موعد الزيارة في نفس اليوم.",
    areaK: "مناطق الخدمة",
    areaH: "نخدم المنازل والفلل والمحلات في كل بريدة.",
    kwK: "الأكثر بحثًا",
    kwH: "كيف يجدك الناس في بريدة.",
    kws: ["فني دش وكاميرات مراقبة بريدة", "تركيب دش بريدة", "تركيب ستلايت بريدة", "وزن الصحن", "برمجة الرسيفر وتنزيل القنوات", "تركيب كاميرات مراقبة بريدة", "كيف تختار كاميرات مراقبة لمنزلك"],
    faqK: "الأسئلة الشائعة",
    faqH: "أسئلة متكررة",
    faqs: [
      { q: "متى يمكنكم الحضور؟", a: "غالبًا نزورك في نفس اليوم في أي مكان في بريدة." },
      { q: "هل تفحصون التركيب؟", a: "نعم، نفحص جميع القنوات قبل إتمام العمل." },
      { q: "ما الأقمار التي تضبطونها؟", a: "نضبط نايل سات وعرب سات بدر وهوتبيرد، وننزل ونرتب القنوات على الرسيفر." },
      { q: "ما أوقات العمل؟", a: "مفتوح يوميًا من 8 صباحًا حتى 10 مساءً." },
      { q: "هل يمكن عمل الدش والكاميرات في زيارة واحدة؟", a: "نعم. Buraydah Satellite يقدم خدمة فني دش وكاميرات مراقبة في بريدة من نفس الفريق المحلي، فيمكن إنجاز العملين غالبًا في زيارة واحدة داخل بريدة." },
    ],
  },
} as const;
