import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { PageHero, useLang, type Lang } from "@/components/site";

export const Route = createFileRoute("/about")({
  head: () => aboutHead("ar"),
  component: AboutPage,
});

export function aboutHead(lang: Lang) {
  return pageHead(
    lang,
    "/about",
    { title: "About Us | Buraydah Satellite Dish Installation Services", description: "A local Buraydah team for satellite dish installation, dish repair, signal alignment and CCTV cameras, based in At Taghirah. Open daily 8am-10pm." },
    { title: "من نحن | فني دش وكاميرات مراقبة في بريدة", description: "فريق محلي في بريدة لتركيب وصيانة الدش والستلايت وضبط إشارة الدش وتركيب كاميرات مراقبة، مقرنا في التغيره. مفتوح يوميًا من 8 صباحًا حتى 10 مساءً." },
  );
}

const c = {
  en: {
    k: "About us",
    h: "Your local dish and CCTV installation team",
    s: "Based in At Taghirah, Buraydah — serving homes and businesses across the city.",
    story: "Buraydah Satellite is a local service team in Buraydah providing two core services: satellite dish and receiver installation and repair, plus CCTV security camera installation. We help homes, villas and businesses get reliable TV reception and practical property security.",
    story2: "We keep it simple — clear prices shared upfront, neat installation and careful testing. Whether you need a new satellite dish, receiver setup, dish repair, or CCTV cameras connected for viewing on your phone, we treat every job with the same care.",
    valH: "What we stand for",
    vals: [
      { t: "Honest pricing", d: "Clear quote before we start. No surprises." },
      { t: "Quality work", d: "Proper mounts, sealed connectors, tidy cables." },
      { t: "Fast response", d: "Same-day visits across Buraydah." },
      { t: "Open daily", d: "8am-10pm, every day of the week." },
    ],
  },
  ar: {
    k: "من نحن",
    h: "خدمات تركيب الدش وكاميرات المراقبة في بريدة",
    s: "مقرنا في التغيره، بريدة — نخدم المنازل والشركات في كل المدينة.",
    story: "نحن فريق محلي في بريدة متخصص في تركيب وصيانة الدش والستلايت وضبط إشارة الدش وبرمجة الرسيفر وتركيب كاميرات مراقبة. هدفنا إشارة تلفاز واضحة وموثوقة لكل منزل ومحل، وفنيونا يعرفون أسطح ومباني وطقس بريدة جيدًا.",
    story2: "نبقي الأمور بسيطة — سعر واضح قبل البدء وعمل مرتب ونظيف. سواء دش واحد لمنزل أو نظام مركزي لعمارة أو كاميرات مراقبة لمحل، نعامل كل عمل بنفس الاهتمام.",
    valH: "قيمنا",
    vals: [
      { t: "أسعار صادقة", d: "سعر واضح قبل البدء. بدون مفاجآت." },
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
