import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SectionHead, PHONE, PHONE_TEL, WHATSAPP, useLang } from "@/components/site";

export const Route = createFileRoute("/dish-installation")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://dishinstallationrepair.online/dish-installation" }],
    meta: [
      {
        title: "فني تركيب دش ورسيفر بريدة | Satellite Dish & Receiver Installation Buraydah",
      },
      {
        name: "description",
        content:
          "فني تركيب دش ورسيفر بريدة — new satellite dish installation, receiver setup, alignment and repair in Buraydah. Same-day visits, written warranty. Call +966 56 812 2512.",
      },
      {
        name: "keywords",
        content:
          "فني تركيب دش ورسيفر بريدة, satellite dish installation Buraydah, receiver setup Buraydah, dish alignment Buraydah, تركيب دش بريدة",
      },
      { property: "og:title", content: "فني تركيب دش ورسيفر بريدة — Satellite Dish & Receiver Installation" },
      {
        property: "og:description",
        content:
          "New dish mounting, receiver programming and precise alignment across Buraydah. Same-day service with a written warranty. Call +966 56 812 2512.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://dishinstallationrepair.online/dish-installation" },
    ],
  }),
  component: DishPage,
});

const c = {
  en: {
    kicker: "Dish & receiver installation",
    h1: "Satellite dish & receiver installation in Buraydah",
    sub: "فني تركيب دش ورسيفر بريدة — the service Buraydah searches for. New dishes mounted, receivers programmed and signals aligned to the strongest satellite, with a written warranty on every job.",
    intro:
      "Whether you need a brand-new dish on a new home, a receiver configured with your favourite channels, or an old dish that lost its signal after the wind — our Buraydah technicians handle it the same day. Clear price before we start, tidy cabling, and a warranty you can hold in your hand.",
    incK: "What's included",
    incH: "Everything a proper dish job needs.",
    inc: [
      { t: "New dish installation", d: "Supply and mount the dish on your roof, wall or balcony with secure, storm-ready fixing." },
      { t: "Receiver setup & programming", d: "Receivers and decoders configured with channel lists, favourites and language settings." },
      { t: "Signal alignment & tuning", d: "Precise calibration to Arabsat, Nilesat, Hotbird and other satellites — no flicker, no dropouts." },
      { t: "LNB & cable replacement", d: "Worn LNBs and damaged cables replaced with quality parts and neat wall routing." },
      { t: "Multi-TV systems", d: "One dish feeding several TVs in villas, buildings and shops." },
      { t: "Storm & wind repair", d: "Dishes knocked out of line after weather are re-aligned and re-secured the same day." },
    ],
    procK: "How it works",
    procH: "Four steps to a perfect picture.",
    steps: [
      { t: "Call or WhatsApp", d: "Tell us your dish problem and your district in Buraydah." },
      { t: "Fixed quote", d: "You get a clear price before any work begins." },
      { t: "Same-day visit", d: "Our technician installs, wires and aligns your dish." },
      { t: "Test & warranty", d: "We test every channel together and hand you a written warranty." },
    ],
    areaK: "Areas we cover",
    areaH: "Dish installation across all of Buraydah.",
    areas: ["At Taghirah", "Al Imarah", "Al Rayyan", "Al Nahdah", "Al Safra", "Al Iskan", "Al Fayziyah", "Al Khubaib", "Al Hilal", "Qassim region"],
    faqK: "FAQ",
    faqH: "Common questions",
    faqs: [
      { q: "How much does dish installation cost?", a: "The price depends on the dish type and cable length. We confirm the exact amount before starting — no hidden extras." },
      { q: "Can you come today?", a: "Yes. In most parts of Buraydah we reach you the same day when you call between 8am and 10pm." },
      { q: "Which satellites can you set up?", a: "Arabsat, Nilesat, Hotbird, Eutelsat and others — just tell us the channels you want." },
      { q: "Do you also fix receivers?", a: "Yes, we configure and troubleshoot receivers, decoders and TV settings on site." },
    ],
    ctaH: "Need a dish installed today?",
    ctaP: "Call or WhatsApp us — we'll give you the price right on the phone.",
    call: "Call now",
    whats: "WhatsApp",
    back: "All services",
  },
  ar: {
    kicker: "تثبيت الدش والرسيفر",
    h1: "فني تركيب دش ورسيفر بريدة",
    sub: "فني تركيب دش ورسيفر بريدة — الخدمة التي يبحث عنها أهل بريدة. تثبيت أنتنات جديدة، برمجة رسيفرات، ومعايرة على أقوى إشارة، مع ضمان مكتوب على كل عمل.",
    intro:
      "سواء كنت تحتاج أنتن جديد لمنزل جديد، أو رسيفرًا مضبوطًا بقنواتك المفضلة، أو أنتن قديم فقد الإشارة بعد الرياح — فنيونا في بريدة يخدمونك في نفس اليوم. سعر واضح قبل البدء، توصيلات مرتبة، وضمان مكتوب بين يديك.",
    incK: "ماذا يشمل العمل",
    incH: "كل ما يحتاجه عمل الأنتن باحترافية.",
    inc: [
      { t: "تثبيت أنتن جديد", d: "توريد وتثبيت الأنتن على السطح أو الجدار أو الشرفة بتثبيت قوي يتحمل الرياح." },
      { t: "تجهيز وبرمجة الرسيفر", d: "ضبط الرسيفرات وأجهزة التشفير وقوائم القنوات والمفضلة وإعدادات اللغة." },
      { t: "معايرة وضبط الإشارة", d: "معايرة دقيقة على عربسات ونايلسات وهوتبيرد وغيرها — بدون تقطيع أو انقطاع." },
      { t: "تبديل المحول والكابلات", d: "استبدال المحولات المستهلكة والكابلات التالفة بأجزاء أصلية مع تمديد مرتب." },
      { t: "أنظمة متعددة الشاشات", d: "أنتن واحد يغذي عدة شاشات في الفلل والعمائر والمحلات." },
      { t: "إصلاح أضرار الرياح", d: "الأنتنات التي انحرفت بعد الطقس نعيد معايرتها وتثبيتها في نفس اليوم." },
    ],
    procK: "كيف نعمل",
    procH: "أربع خطوات لصورة مثالية.",
    steps: [
      { t: "اتصل أو واتساب", d: "أخبرنا بمشكلة الأنتن وحيك في بريدة." },
      { t: "سعر ثابت", d: "تحصل على سعر واضح قبل بدء أي عمل." },
      { t: "زيارة في نفس اليوم", d: "يقوم الفني بالتثبيت والتوصيل والمعايرة." },
      { t: "فحص وضمان", d: "نفحص كل القنوات معك ونسلمك ضمانًا مكتوبًا." },
    ],
    areaK: "مناطق الخدمة",
    areaH: "تثبيت الأنتنات في كل بريدة.",
    areas: ["التغيره", "العمارة", "الريان", "النهضة", "الصفراء", "الإسكان", "الفايزية", "الخبيب", "الهلال", "منطقة القصيم"],
    faqK: "الأسئلة الشائعة",
    faqH: "أسئلة متكررة",
    faqs: [
      { q: "كم سعر تركيب الدش؟", a: "السعر حسب نوع الأنتن وطول الكابل. نحدد المبلغ بالضبط قبل البدء — بدون أي مبالغ خفية." },
      { q: "هل يمكنكم الحضور اليوم؟", a: "نعم. في معظم أحياء بريدة نصل إليك في نفس اليوم عند الاتصال من 8 صباحًا حتى 10 مساءً." },
      { q: "ما الأقمار التي تضبطونها؟", a: "عربسات، نايلسات، هوتبيرد، يوتلسات وغيرها — فقط أخبرنا بالقنوات التي تريدها." },
      { q: "هل تصلحون الرسيفرات أيضًا؟", a: "نعم، نضبط ونصلح الرسيفرات وأجهزة التشفير وإعدادات التلفاز في الموقع." },
    ],
    ctaH: "تحتاج تثبيت أنتن اليوم؟",
    ctaP: "اتصل أو راسلنا على واتساب — نعطيك السعر من أول مكالمة.",
    call: "اتصل الآن",
    whats: "واتساب",
    back: "كل الخدمات",
  },
} as const;

function DishPage() {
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
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-primary-foreground/10 px-6 py-3 text-sm font-semibold ring-1 ring-primary-foreground/20 transition-colors hover:bg-primary-foreground/20">
              {t.whats}
            </a>
          </div>
          <Link to="/services" className="mt-6 inline-block text-sm text-mint hover:underline">{t.back} →</Link>
        </div>
      </section>
    </main>
  );
}
