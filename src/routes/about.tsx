import { createFileRoute } from "@tanstack/react-router";
import { PageHero, useLang } from "@/components/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://dishinstallationrepair.online/about" }],
    meta: [
      { title: "About Us | Buraydah Satellite Dish Installation Services" },
      { name: "description", content: "A local Buraydah team specialised in satellite dish installation and repair, based in At Taghirah." },
      { property: "og:title", content: "About Buraydah Satellite Dish Installation Services" },
      { property: "og:description", content: "Local, certified dish technicians serving all of Buraydah." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://dishinstallationrepair.online/about" },
    ],
  }),
  component: AboutPage,
});

const c = {
  en: {
    k: "About us",
    h: "Your local satellite dish specialists",
    s: "Based in At Taghirah, Buraydah — serving homes and businesses across the city.",
    story: "Buraydah Satellite Dish Installation Services is a local business dedicated to one thing: giving every home and business a clear, reliable TV signal. Our technicians install, align and repair satellite dishes every day, so we know the roofs, weather and buildings of Buraydah well.",
    story2: "We keep it simple — honest prices shared upfront, neat work, and a written warranty. Whether it is a single dish on a house or a central system for a building, we treat every job with the same care.",
    valH: "What we stand for",
    vals: [
      { t: "Honest pricing", d: "Clear quote before we start. No surprises." },
      { t: "Quality work", d: "Proper mounts, sealed connectors, tidy cables." },
      { t: "Fast response", d: "Same-day visits across Buraydah." },
      { t: "Real warranty", d: "Written warranty on every job." },
    ],
  },
  ar: {
    k: "من نحن",
    h: "متخصصون محليون في الأنتنات",
    s: "مقرنا في التغيره، بريدة — نخدم المنازل والشركات في كل المدينة.",
    story: "خدمات تثبيت الأنتنات في بريدة نشاط محلي مكرّس لهدف واحد: إشارة تلفاز واضحة وموثوقة لكل منزل ومحل. فنيونا يثبتون ويعايرون ويصلحون الأنتنات يوميًا، ويعرفون أسطح ومباني وطقس بريدة جيدًا.",
    story2: "نبقي الأمور بسيطة — أسعار صادقة قبل البدء، عمل مرتب، وضمان مكتوب. سواء أنتن واحد لمنزل أو نظام مركزي لعمارة، نعامل كل عمل بنفس الاهتمام.",
    valH: "قيمنا",
    vals: [
      { t: "أسعار صادقة", d: "سعر واضح قبل البدء. بدون مفاجآت." },
      { t: "جودة العمل", d: "قواعد متينة ووصلات محكمة وكابلات مرتبة." },
      { t: "استجابة سريعة", d: "زيارات في نفس اليوم في بريدة." },
      { t: "ضمان حقيقي", d: "ضمان مكتوب على كل عمل." },
    ],
  },
} as const;

function AboutPage() {
  const { lang } = useLang();
  const t = c[lang];
  return (
    <main>
      <PageHero kicker={t.k} title={t.h} sub={t.s} />
      <section className="mx-auto max-w-3xl space-y-5 px-5 py-16 text-lg leading-relaxed text-foreground/80 sm:px-8">
        <p>{t.story}</p>
        <p>{t.story2}</p>
      </section>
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
