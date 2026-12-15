import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHead, PHONE, PHONE_TEL, localizedPath, useLang, whatsappUrl, type Lang } from "@/components/site";
import { pageHead, serviceFaqScripts } from "@/lib/seo";

export const Route = createFileRoute("/dish-installation")({
  head: () => dishHead("ar"),
  component: DishPage,
});

export function dishHead(lang: Lang) {
  return pageHead(
    lang,
    "/dish-installation",
    {
      title: "Satellite Dish Installation & Repair in Buraydah | Dish Technician",
      description:
        "Satellite dish installation, dish repair, signal alignment and receiver programming in Buraydah. Same-day visits, price confirmed before work, written warranty. Call +966 56 812 2512.",
      keywords:
        "satellite dish installation Buraydah, dish repair Buraydah, dish technician Buraydah, receiver programming Buraydah, signal alignment Buraydah",
      image: "/images/dish-installation-buraydah.svg",
    },
    {
      title: "فني دش بريدة | تركيب وصيانة الدش والستلايت وضبط الإشارة",
      description:
        "فني دش في بريدة لتركيب الدش والستلايت وصيانة الدش وضبط إشارة الدش وبرمجة الرسيفر. زيارة في نفس اليوم من 8 صباحًا حتى 10 مساءً، سعر واضح قبل العمل وضمان مكتوب. اتصل +966 56 812 2512.",
      keywords:
        "فني دش بريدة, تركيب دش بريدة, صيانة دش بريدة, ضبط إشارة الدش, برمجة رسيفر بريدة, تركيب ستلايت بريدة",
      image: "/images/dish-installation-buraydah.svg",
    },
    serviceFaqScripts({
      lang,
      path: "/dish-installation",
      serviceName: lang === "ar" ? "تركيب وصيانة الدش في بريدة" : "Satellite dish installation and repair in Buraydah",
      serviceType: lang === "ar" ? "تركيب دش وستلايت" : "Satellite dish installation",
      description:
        lang === "ar"
          ? "تركيب الدش والستلايت وصيانة الدش وضبط إشارة الدش وبرمجة الرسيفر في بريدة، مع زيارة في نفس اليوم وضمان مكتوب."
          : "Satellite dish installation, repair, signal alignment and receiver programming in Buraydah, with same-day visits and a written warranty.",
      image: "/images/dish-installation-buraydah.svg",
      faqs: c[lang].faqs,
    }),
  );
}

const c = {
  en: {
    kicker: "Dish & receiver installation",
    h1: "Satellite dish & receiver installation in Buraydah",
    sub: "New satellite dishes mounted, receivers programmed and signals aligned to the strongest satellite — dish installation and dish repair across Buraydah, with a written warranty on every job.",
    intro:
      "Whether you need a brand-new satellite dish on a new home, receiver programming with your favourite channels, dish repair, or signal alignment after the wind moved your dish — our Buraydah dish technicians handle it the same day. We align Arabsat, Nilesat and Hotbird, confirm the price before we start, keep cabling tidy, and give you a written warranty.",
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
      { q: "Do you also fix receivers?", a: "Yes, we configure and troubleshoot receivers, decoders and TV settings on site, including receiver programming and channel lists." },
      { q: "My dish lost signal. Can you fix it?", a: "Yes. We check the dish alignment, LNB and cables, then re-align the dish and restore the signal, usually in the same visit." },
      { q: "Do you install Nilesat, Arabsat and Hotbird in Buraydah?", a: "Yes. We install and align dishes for Nilesat, Arabsat, Hotbird and other satellites, then programme the receiver with the channels you want." },
      { q: "Can you move my dish to a new home in Buraydah?", a: "Yes. We remove the dish, reinstall it at the new home, re-align the signal and programme the receiver in the same visit." },
      { q: "Why is my picture freezing even though the dish looks fine?", a: "Freezing usually means weak signal, a worn LNB or a damaged cable. Our technician tests the signal strength and replaces faulty parts where needed." },
      { q: "What hours do you work?", a: "We work every day from 8am to 10pm, and same-day visits are available across most of Buraydah." },
    ],
    img1Alt: "Dish technician installing a satellite dish on a villa rooftop in Buraydah",
    img1Cap: "Satellite dish installation in Buraydah — secure rooftop mounting by our dish technician.",
    img2Alt: "Dish technician aligning the LNB and checking signal strength in Buraydah",
    img2Cap: "Signal alignment in Buraydah — precise LNB adjustment for a stable picture.",
    detailK: "Dish services in detail",
    detailH: "Dish installation, satellite setup and dish repair in Buraydah.",
    detail: [
      "Looking for satellite dish installation in Buraydah? Our dish technician installs new dishes for villas, apartments and shops, mounts them securely on roofs, walls or balconies, and routes the cable neatly to your receiver. We set up Nilesat, Arabsat and Hotbird, programme the receiver with your favourite channels, and test every channel with you before we leave.",
      "Already have a dish but the picture keeps freezing? Our dish repair and signal alignment service in Buraydah covers weak signal, signal loss after wind, damaged LNBs and worn cables. We re-align the dish, replace faulty parts where needed, and confirm the price before any work starts. Receiver programming in Buraydah is also available on its own if your channels have disappeared or the receiver was reset.",
    ],
    probK: "Common problems",
    probH: "Dish problems we fix the same day.",
    probs: [
      { t: "Signal lost after wind", d: "Strong wind can shift the dish out of alignment. We re-align it, re-secure the mount and restore the signal, usually in the same visit." },
      { t: "Weak or freezing picture", d: "Pixelation and freezing usually mean weak signal, a worn LNB or a damaged cable. We test the signal, find the cause and fix it on site." },
      { t: "Receiver not working", d: "Missing channels, a reset receiver or wrong satellite settings — we reprogramme the receiver and rebuild your channel list." },
    ],
    whyK: "Why choose us",
    whyH: "A Buraydah dish technician you can call any day.",
    why: [
      { t: "Same-day visits", d: "Call between 8am and 10pm, every day, and in most of Buraydah we reach you the same day." },
      { t: "Price confirmed first", d: "You know the exact price before work begins — no hidden extras afterwards." },
      { t: "Written warranty", d: "Every installation and repair is covered by a written warranty." },
      { t: "One call for dish & CCTV", d: "Dish, receiver and CCTV camera work from the same local team — call +966 56 812 2512." },
    ],
    ctaH: "Need a dish technician in Buraydah today?",
    ctaP: "Call or WhatsApp us — we'll give you the price right on the phone.",
    call: "Call now",
    whats: "WhatsApp",
    back: "All services",
    other: "CCTV camera installation",
  },
  ar: {
    kicker: "تركيب دش وستلايت",
    h1: "فني دش بريدة — تركيب وصيانة الدش",
    sub: "تركيب دش جديد، صيانة الدش، ضبط إشارة الدش وبرمجة الرسيفر في كل أحياء بريدة — زيارة في نفس اليوم وضمان مكتوب على كل عمل.",
    intro:
      "إذا كنت تحتاج تركيب دش جديد لمنزل جديد، أو برمجة رسيفر بقنواتك المفضلة، أو صيانة دش فقد الإشارة بعد الرياح، ففني الدش لدينا في بريدة يصلك في نفس اليوم. نضبط إشارة عربسات ونايلسات وهوتبيرد، ونؤكد السعر قبل بدء العمل، مع تمديد مرتب وضمان مكتوب.",
    incK: "ماذا يشمل العمل",
    incH: "كل ما تحتاجه خدمة الدش والستلايت.",
    inc: [
      { t: "تركيب دش جديد", d: "توريد وتركيب الدش على السطح أو الجدار أو الشرفة بتثبيت قوي يتحمل الرياح." },
      { t: "برمجة الرسيفر", d: "برمجة الرسيفر وضبط قوائم القنوات والمفضلة وإعدادات اللغة على عربسات ونايلسات وهوتبيرد." },
      { t: "ضبط إشارة الدش", d: "ضبط دقيق لإشارة الدش على عربسات ونايلسات وهوتبيرد وغيرها — صورة ثابتة بدون تقطيع أو انقطاع." },
      { t: "صيانة الدش وتبديل القطع", d: "صيانة الدش واستبدال المحولات المستهلكة والكابلات التالفة مع تمديد مرتب." },
      { t: "أنظمة متعددة الشاشات", d: "دش واحد يغذي عدة شاشات في الفلل والعمائر والمحلات." },
      { t: "إصلاح الدش بعد الرياح", d: "الدش الذي انحرف بعد الطقس نعيد ضبط إشارته وتثبيته في نفس اليوم." },
    ],
    procK: "كيف نعمل",
    procH: "أربع خطوات لصورة مثالية.",
    steps: [
      { t: "اتصل أو واتساب", d: "أخبرنا بمشكلة الدش وحيك في بريدة." },
      { t: "سعر ثابت", d: "تحصل على سعر واضح قبل بدء أي عمل." },
      { t: "زيارة في نفس اليوم", d: "يقوم فني الدش بالتركيب والتوصيل وضبط الإشارة." },
      { t: "فحص وضمان", d: "نفحص كل القنوات معك ونسلمك ضمانًا مكتوبًا." },
    ],
    areaK: "مناطق الخدمة",
    areaH: "تركيب وصيانة الدش في كل أحياء بريدة.",
    areas: ["التغيره", "العمارة", "الريان", "النهضة", "الصفراء", "الإسكان", "الفايزية", "الخبيب", "الهلال", "منطقة القصيم"],
    faqK: "الأسئلة الشائعة",
    faqH: "أسئلة متكررة",
    faqs: [
      { q: "كم سعر تركيب الدش في بريدة؟", a: "السعر حسب نوع الدش وطول الكابل والعمل المطلوب. نؤكد المبلغ بالضبط قبل بدء العمل — بدون أي مبالغ خفية." },
      { q: "هل يمكنكم الحضور اليوم؟", a: "نعم. في معظم أحياء بريدة نصل إليك في نفس اليوم عند الاتصال من 8 صباحًا حتى 10 مساءً." },
      { q: "ما الأقمار التي تضبطونها؟", a: "عربسات، نايلسات، هوتبيرد، يوتلسات وغيرها — فقط أخبرنا بالقنوات التي تريدها." },
      { q: "هل تصلحون الرسيفرات أيضًا؟", a: "نعم، نقوم ببرمجة الرسيفر وضبط القنوات وإعدادات التلفاز في الموقع." },
      { q: "الدش لا توجد فيه إشارة، هل تصلحونه؟", a: "نعم. نفحص اتجاه الدش والمحول والكابلات، ثم نعيد ضبط إشارة الدش ونستعيد الصورة، غالبًا في نفس الزيارة." },
      { q: "هل تركبون نايل سات وعرب سات وهوتبيرد في بريدة؟", a: "نعم. نركب ونضبط الدش على نايل سات وعرب سات وهوتبيرد وأقمار أخرى، ثم نبرمج الرسيفر بالقنوات التي تريدها." },
      { q: "هل يمكن نقل الدش إلى منزل جديد في بريدة؟", a: "نعم. نفك الدش ونركبه في المنزل الجديد ونضبط الإشارة ونبرمج الرسيفر في نفس الزيارة." },
      { q: "لماذا تقطع الصورة مع أن الدش يبدو سليمًا؟", a: "التقطيع غالبًا سببه ضعف الإشارة أو محول مستهلك أو كابل تالف. يفحص فني الدش قوة الإشارة ويستبدل القطع التالفة عند الحاجة." },
      { q: "ما هي أوقات عملكم؟", a: "نعمل كل يوم من 8 صباحًا حتى 10 مساءً، والزيارة في نفس اليوم متاحة في معظم أحياء بريدة." },
    ],
    img1Alt: "فني دش يركب صحن دش على سطح فيلا في بريدة",
    img1Cap: "تركيب دش بريدة — تثبيت آمن على السطح بواسطة فني دش متخصص.",
    img2Alt: "فني دش يضبط المحول ويقيس قوة إشارة الدش في بريدة",
    img2Cap: "ضبط إشارة الدش في بريدة — معايرة دقيقة للمحول لصورة ثابتة بدون تقطيع.",
    detailK: "خدمات الدش بالتفصيل",
    detailH: "تركيب دش وستلايت وصيانة دش في بريدة.",
    detail: [
      "تبحث عن تركيب دش بريدة أو فني دش بريدة يصلك اليوم؟ نركب صحون الدش الجديدة للفلل والشقق والمحلات، ونثبتها بإحكام على السطح أو الجدار أو الشرفة، مع تمديد مرتب للكابل حتى الرسيفر. نضبط تركيب نايل سات وعرب سات وهوتبيرد، ونبرمج الرسيفر بقنواتك المفضلة، ونختبر كل القنوات معك قبل أن نغادر.",
      "عندك دش لكن الصورة تقطع أو الإشارة ضعيفة؟ خدمة صيانة دش بريدة وضبط إشارة الدش لدينا تشمل فقدان الإشارة بعد الرياح، وضعف الإشارة، وتلف المحول أو الكابلات. نعيد ضبط اتجاه الدش، ونستبدل القطع التالفة عند الحاجة، ونؤكد السعر قبل بدء العمل. كما تتوفر برمجة رسيفر بريدة كخدمة مستقلة إذا اختفت القنوات أو تمت إعادة ضبط الرسيفر.",
    ],
    probK: "مشاكل شائعة",
    probH: "مشاكل دش نصلحها في نفس اليوم.",
    probs: [
      { t: "فقدان الإشارة بعد الرياح", d: "الرياح القوية قد تحرك الدش عن اتجاهه الصحيح. نعيد ضبط إشارة الدش ونثبته من جديد ونعيد الصورة، غالبًا في نفس الزيارة." },
      { t: "صورة ضعيفة أو تقطيع", d: "التقطيع وتجمد الصورة غالبًا سببه ضعف الإشارة أو محول مستهلك أو كابل تالف. نفحص الإشارة ونحدد السبب ونصلحه في الموقع." },
      { t: "الرسيفر لا يعمل", d: "قنوات مفقودة أو رسيفر أعيد ضبطه أو إعدادات قمر خاطئة — نعيد برمجة الرسيفر ونرتب قائمة القنوات من جديد." },
    ],
    whyK: "لماذا تختارنا",
    whyH: "فني دش في بريدة تتصل به في أي يوم.",
    why: [
      { t: "زيارة في نفس اليوم", d: "اتصل من 8 صباحًا حتى 10 مساءً كل يوم، وفي معظم أحياء بريدة نصلك في نفس اليوم." },
      { t: "السعر مؤكد قبل العمل", d: "تعرف السعر بالضبط قبل أن نبدأ — بدون أي مبالغ خفية بعد ذلك." },
      { t: "ضمان مكتوب", d: "كل تركيب وصيانة مغطى بضمان مكتوب." },
      { t: "دش وكاميرات من فريق واحد", d: "تركيب الدش والرسيفر وكاميرات المراقبة من نفس الفريق المحلي — اتصل +966 56 812 2512." },
    ],
    ctaH: "تحتاج فني دش في بريدة اليوم؟",
    ctaP: "اتصل أو راسلنا على واتساب — نعطيك السعر من أول مكالمة.",
    call: "اتصل الآن",
    whats: "واتساب",
    back: "كل الخدمات",
    other: "تركيب كاميرات المراقبة",
  },
} as const;

export function DishPage() {
  const { lang } = useLang();
  const t = c[lang];
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-ink text-primary-foreground">
        <div className="absolute inset-0 -z-10">
          <img src="/images/dish-installation-buraydah.svg" alt={lang === "ar" ? "فني تركيب دش في بريدة" : "Satellite dish installation in Buraydah"} width={1920} height={1080} fetchPriority="high" className="h-full w-full object-cover opacity-45" />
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
              <a href={whatsappUrl(lang, "dish")} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-primary-foreground/10 px-6 py-3 text-sm font-semibold text-primary-foreground ring-1 ring-primary-foreground/25 transition-colors hover:bg-primary-foreground/20">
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
          <img src="/images/dish-installation-buraydah.svg" alt={t.img1Alt} width={1400} height={933} loading="eager" className="h-auto w-full rounded-2xl object-cover ring-1 ring-border" />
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
          <img src="/images/dish-signal-alignment-buraydah.svg" alt={t.img2Alt} width={1400} height={933} loading="lazy" className="h-auto w-full rounded-2xl object-cover ring-1 ring-border" />
          <figcaption className="mt-3 text-center text-sm text-muted-foreground">{t.img2Cap}</figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <SectionHead kicker={t.probK} title={t.probH} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.probs.map((s, i) => (
            <div key={i} className="rounded-2xl bg-card p-6 ring-1 ring-border transition-transform duration-300 hover:-translate-y-1">
              <span className="font-display text-sm font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <SectionHead kicker={t.whyK} title={t.whyH} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.map((s, i) => (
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
            <a href={whatsappUrl(lang, "dish")} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-primary-foreground/10 px-6 py-3 text-sm font-semibold ring-1 ring-primary-foreground/20 transition-colors hover:bg-primary-foreground/20">
              {t.whats}
            </a>
          </div>
          <div>
            <Link to={localizedPath("/services", lang) as never} className="mt-6 inline-block text-sm text-mint hover:underline">{t.back} →</Link>
            <Link to={localizedPath("/cctv-installation", lang) as never} className="mt-6 ms-5 inline-block text-sm text-mint hover:underline">{t.other} →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
