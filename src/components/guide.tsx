import { Link } from "@tanstack/react-router";
import {
  Breadcrumbs,
  CtaStrip,
  GuidesSection,
  PageHero,
  SectionHead,
  useLang,
  whatsappUrl,
  type Lang,
} from "@/components/site";

export type GuideContent = {
  kicker: string;
  title: string;
  sub: string;
  directH: string;
  direct: string;
  sections: readonly { h: string; p: readonly string[]; list?: readonly string[] }[];
  stepsK: string;
  stepsH: string;
  steps: readonly { t: string; d: string }[];
  faqK: string;
  faqH: string;
  faqs: readonly { q: string; a: string }[];
  relatedH: string;
  related: readonly { to: string; label: string }[];
  ctaH: string;
  call: string;
  whats: string;
};

export function GuidePage({
  content,
  service,
}: {
  content: Record<Lang, GuideContent>;
  service: "dish" | "cctv";
}) {
  const { lang } = useLang();
  const t = content[lang];
  const ar = lang === "ar";
  return (
    <main>
      <PageHero kicker={t.kicker} title={t.title} sub={t.sub} />
      <Breadcrumbs
        lang={lang}
        items={[
          { to: "/", label: ar ? "الرئيسية" : "Home" },
          { to: "/services", label: ar ? "الخدمات" : "Services" },
          { label: t.title },
        ]}
      />
      <section className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
        <div className="rounded-2xl bg-card p-6 ring-1 ring-border sm:p-8">
          <h2 className="font-display text-2xl font-bold tracking-tight">{t.directH}</h2>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground text-pretty">{t.direct}</p>
        </div>
      </section>

      {t.sections.map((section, i) => (
        <section key={i} className="mx-auto max-w-3xl px-5 pb-12 sm:px-8">
          <h2 className="font-display text-2xl font-bold tracking-tight text-balance sm:text-3xl">
            {section.h}
          </h2>
          {section.p.map((para, j) => (
            <p key={j} className="mt-4 leading-relaxed text-muted-foreground text-pretty">
              {para}
            </p>
          ))}
          {section.list ? (
            <ul className="mt-5 space-y-3">
              {section.list.map((item, j) => (
                <li key={j} className="flex gap-3 rounded-2xl bg-card p-4 ring-1 ring-border">
                  <span aria-hidden className="font-bold text-teal">
                    ✓
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      <section className="bg-ink text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">{t.stepsK}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            {t.stepsH}
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.map((step, i) => (
              <div key={i} className="rounded-2xl bg-primary-foreground/5 p-6 ring-1 ring-primary-foreground/10">
                <span className="font-display text-sm font-bold text-mint">{`0${i + 1}`}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{step.t}</h3>
                <p className="mt-2 text-sm text-primary-foreground/60 text-pretty">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
        <SectionHead kicker={t.faqK} title={t.faqH} />
        <div className="mt-8 space-y-3">
          {t.faqs.map((f, i) => (
            <details key={i} className="group rounded-2xl bg-card p-5 ring-1 ring-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-semibold">
                {f.q}
                <span className="text-teal transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">{f.a}</p>
            </details>
          ))}
        </div>
        <h2 className="mt-12 font-display text-2xl font-bold tracking-tight">{t.relatedH}</h2>
        <ul className="mt-4 space-y-2">
          {t.related.map((r) => (
            <li key={r.to}>
              <Link to={r.to as never} className="font-semibold text-teal hover:underline">
                {r.label} →
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <GuidesSection lang={lang} />
      <CtaStrip
        title={t.ctaH}
        callLabel={t.call}
        whatsLabel={t.whats}
        whatsHref={whatsappUrl(lang, service)}
      />
    </main>
  );
}
