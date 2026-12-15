import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";

export const PHONE = "+966 56 812 2512";
export const PHONE_TEL = "tel:+966568122512";
export const WHATSAPP = "https://wa.me/966568122512";

/** WhatsApp link with a pre-filled message in the page language. */
export function whatsappUrl(lang: Lang, service: "dish" | "cctv" | "general" = "general") {
  const msg =
    lang === "ar"
      ? service === "cctv"
        ? "السلام عليكم، أحتاج تركيب كاميرات مراقبة في بريدة"
        : service === "dish"
          ? "السلام عليكم، أحتاج فني دش في بريدة"
          : "السلام عليكم، أحتاج خدمة تركيب دش أو كاميرات مراقبة في بريدة"
      : service === "cctv"
        ? "Hello, I need CCTV camera installation in Buraydah"
        : service === "dish"
          ? "Hello, I need a satellite dish technician in Buraydah"
          : "Hello, I need satellite dish or CCTV camera services in Buraydah";
  return `${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

/**
 * Clean URLs with no language prefix: Arabic is served at the clean path
 * (/, /dish-installation, ...) and English is a client-side toggle on the
 * same URL, so links never carry /ar or /en.
 */
export function localizedPath(path: string, _lang?: Lang) {
  return path;
}
export const EMAIL = "info@dishinstallationrepair.online";
export const SITE_URL = "https://dishinstallationrepair.online";
export const BIZ_NAME = "Buraydah Satellite | Dish & CCTV Installation Services";
export const ADDRESS_EN = "7279 Al Imarah, At Taghirah, Buraydah 52361, Saudi Arabia";
export const ADDRESS_AR = "7279 حي العمارة، التغيره، بريدة 52361، المملكة العربية السعودية";
export const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3575.778762431902!2d43.97177911092197!3d26.33366247690109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x157f586683817b77%3A0x30900e16b9c1eb16!2s8XMF%2BFP9%2C%20Buraydah%20Saudi%20Arabia!5e0!3m2!1sen!2s!4v1790606799748!5m2!1sen!2s";

export type Lang = "en" | "ar";
const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "ar",
  setLang: () => {},
});
export const useLang = () => useContext(LangCtx);

const nav = {
  en: {
    brand: "Buraydah Satellite",
    tag: "Dish & CCTV Installation",
    langLabel: "عربي",
    call: "Call now",
    links: [
      { to: "/", l: "Home" },
      { to: "/services", l: "Services" },
      { to: "/dish-installation", l: "Dish & Receiver" },
      { to: "/cctv-installation", l: "CCTV Cameras" },
      { to: "/about", l: "About" },
      { to: "/contact", l: "Contact" },
    ],
    legal: [
      { to: "/privacy", l: "Privacy Policy" },
      { to: "/terms", l: "Terms of Service" },
      { to: "/cookies", l: "Cookie Policy" },
      { to: "/disclaimer", l: "Disclaimer" },
      { to: "/refund-policy", l: "Refund Policy" },
    ],
    hours: "Open daily, 8am – 10pm",
    copy: "© 2026 Buraydah Satellite — Dish & CCTV Services. All rights reserved.",
    sticky: "Need dish or CCTV service today?",
    whats: "WhatsApp",
    quick: "Pages",
    legalH: "Legal",
    contactH: "Contact",
  },
  ar: {
    brand: "فني دش بريدة",
    tag: "تركيب الدش وكاميرات المراقبة",
    langLabel: "EN",
    call: "اتصل الآن",
    links: [
      { to: "/", l: "الرئيسية" },
      { to: "/services", l: "الخدمات" },
      { to: "/dish-installation", l: "الدش والرسيفر" },
      { to: "/cctv-installation", l: "كاميرات المراقبة" },
      { to: "/about", l: "من نحن" },
      { to: "/contact", l: "اتصل بنا" },
    ],
    legal: [
      { to: "/privacy", l: "سياسة الخصوصية" },
      { to: "/terms", l: "الشروط والأحكام" },
      { to: "/cookies", l: "سياسة ملفات الارتباط" },
      { to: "/disclaimer", l: "إخلاء المسؤولية" },
      { to: "/refund-policy", l: "سياسة الاسترجاع" },
    ],
    hours: "مفتوح يوميًا، 8 صباحًا – 10 مساءً",
    copy: "© 2026 فني الدش وكاميرات المراقبة في بريدة. جميع الحقوق محفوظة.",
    sticky: "تحتاج خدمة الدش أو كاميرات المراقبة اليوم؟",
    whats: "واتساب",
    quick: "الصفحات",
    legalH: "قانوني",
    contactH: "تواصل",
  },
} as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Arabic is the default and server-rendered language at clean URLs,
  // on every fresh visit and reload. English is a client-side toggle on
  // the same URL that lasts only for the current session (in-layout
  // state, kept while navigating); it is never persisted, so a reload
  // or new visit always returns to Arabic.
  const [lang, setLangState] = useState<Lang>("ar");
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    // Clear any language choice stored by earlier versions so it can
    // never override the Arabic default again.
    try {
      window.localStorage.removeItem("lang");
    } catch {}
  }, []);
  const isAr = lang === "ar";
  const t = nav[lang];

  const setLang = (next: Lang) => {
    setLangState(next);
  };

  useEffect(() => {
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [isAr, lang]);

  // Conversion click tracking: pushes call/WhatsApp clicks to dataLayer so a
  // tag manager added later can pick them up. No tag IDs are loaded here.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href") ?? "";
      const event = href.startsWith("tel:")
        ? "call_click"
        : href.includes("wa.me/")
          ? "whatsapp_click"
          : null;
      if (!event) return;
      const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
      w.dataLayer = w.dataLayer ?? [];
      w.dataLayer.push({ event, page_path: pathname, language: lang, link_url: href });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname, lang]);

  return (
    <LangCtx.Provider value={{ lang, setLang }}>
      <div
        className={`min-h-screen bg-background pb-16 text-foreground antialiased selection:bg-mint/30 ${
          isAr ? "font-ar" : "font-body"
        }`}
      >
        <header className="sticky top-0 z-40 border-b border-primary-foreground/10 bg-ink/95 backdrop-blur-md">
          <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:h-24 sm:px-8">
            <Link to={localizedPath("/", lang) as never} className="flex min-w-0 items-center">
              <img
                src="/images/buraydah-satellite-wordmark.svg"
                alt="Buraydah Satellite — Dish & CCTV Installation"
                className="h-12 w-auto max-w-[205px] object-contain sm:h-[68px] sm:max-w-[290px]"
                width="290"
                height="62"
              />
            </Link>
            <nav className="hidden items-center gap-1 md:flex">
              {t.links.map((l) => (
                <Link
                  key={l.to}
                  to={localizedPath(l.to, lang) as never}
                  activeOptions={{ exact: true }}
                  className="rounded-full px-3 py-2 text-sm font-medium text-primary-foreground/70 transition-colors hover:text-primary-foreground lg:px-4"
                  activeProps={{ className: "bg-primary-foreground/10 text-mint" }}
                >
                  {l.l}
                </Link>
              ))}
            </nav>
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <button
                onClick={() => setLang(isAr ? "en" : "ar")}
                className="min-h-10 rounded-full bg-primary-foreground/10 px-3 py-2 text-xs font-medium text-primary-foreground/80 ring-1 ring-primary-foreground/15 transition-colors hover:bg-primary-foreground/20"
              >
                {t.langLabel}
              </button>
              <a
                href={PHONE_TEL}
                className="hidden min-h-10 items-center rounded-full bg-mint px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-primary-foreground sm:inline-flex"
              >
                {t.call}
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen((open) => !open)}
                aria-label={mobileOpen ? (isAr ? "إغلاق القائمة" : "Close menu") : (isAr ? "فتح القائمة" : "Open menu")}
                aria-expanded={mobileOpen}
                aria-controls="mobile-site-navigation"
                className="inline-flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground ring-1 ring-primary-foreground/15 md:hidden"
              >
                <span aria-hidden className="text-xl leading-none">{mobileOpen ? "×" : "☰"}</span>
              </button>
            </div>
          </div>
          {mobileOpen ? (
            <nav id="mobile-site-navigation" className="grid gap-1 border-t border-primary-foreground/10 bg-ink px-4 py-3 md:hidden">
              {t.links.map((l) => (
                <Link
                  key={l.to}
                  to={localizedPath(l.to, lang) as never}
                  onClick={() => setMobileOpen(false)}
                  activeOptions={{ exact: true }}
                  className="flex min-h-11 items-center rounded-xl px-4 py-2 text-sm font-medium text-primary-foreground/80 hover:bg-primary-foreground/10"
                  activeProps={{ className: "bg-primary-foreground/10 text-mint" }}
                >
                  {l.l}
                </Link>
              ))}
              <a href={PHONE_TEL} className="mt-1 flex min-h-11 items-center justify-center rounded-xl bg-mint px-4 py-2 text-sm font-bold text-ink">{t.call}</a>
            </nav>
          ) : null}
        </header>

        {children}

        <footer className="bg-ink text-primary-foreground">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
            <div>
              <p className="font-display text-lg font-bold">{t.brand}</p>
              <p className="mt-2 text-sm text-primary-foreground/60">{t.tag}</p>
              <p className="mt-4 text-sm text-primary-foreground/60">{t.hours}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">{t.quick}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {t.links.map((l) => (
                  <li key={l.to}>
                    <Link to={localizedPath(l.to, lang) as never} className="text-primary-foreground/70 hover:text-mint">{l.l}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">{t.legalH}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {t.legal.map((l) => (
                  <li key={l.to}>
                    <Link to={localizedPath(l.to, lang) as never} className="text-primary-foreground/70 hover:text-mint">{l.l}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">{t.contactH}</p>
              <p className="mt-4 text-sm text-primary-foreground/70">{isAr ? ADDRESS_AR : ADDRESS_EN}</p>
              <a href={PHONE_TEL} dir="ltr" className="mt-2 block text-sm text-primary-foreground/70 hover:text-mint">
                {PHONE}
              </a>
              <a href={`mailto:${EMAIL}`} dir="ltr" className="mt-2 block text-sm text-primary-foreground/70 hover:text-mint">
                {EMAIL}
              </a>
            </div>
          </div>
          <div className="border-t border-primary-foreground/10">
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-primary-foreground/40 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <p>{t.copy}</p>
              <p dir="ltr">
                Built by{" "}
                <a href="https://growviamarketing.online" target="_blank" rel="noopener" className="text-primary-foreground/70 hover:text-mint">
                  GrowVia Marketing
                </a>
              </p>
            </div>
          </div>
        </footer>

        <div className="fixed inset-x-0 bottom-0 z-50 border-t border-primary-foreground/10 bg-ink/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-8">
            <p className="hidden text-sm text-primary-foreground/80 sm:block">{t.sticky}</p>
            <div className="flex w-full items-center gap-2 sm:w-auto">
              <a
                href={PHONE_TEL}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-mint px-3 py-2.5 text-sm font-semibold text-ink hover:bg-primary-foreground sm:flex-none sm:px-5"
              >
                {t.call}
              </a>
              <a
                href={whatsappUrl(lang, pathname.includes("cctv") ? "cctv" : pathname.includes("dish") ? "dish" : "general")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-primary-foreground/10 px-3 py-2.5 text-sm font-semibold text-primary-foreground ring-1 ring-primary-foreground/20 hover:bg-primary-foreground/20 sm:flex-none sm:px-5"
              >
                {t.whats}
              </a>
            </div>
          </div>
        </div>
      </div>
    </LangCtx.Provider>
  );
}

export function PageHero({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <section className="bg-ink text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">{kicker}</p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-primary-foreground/70 text-pretty">{sub}</p>}
      </div>
    </section>
  );
}

/**
 * Service-page hero: same design language as the homepage hero (ink
 * background, mint accents, pill badge, rounded-full CTAs, rise/fade
 * animation) with the service photo beside the copy on desktop and
 * stacked below it on mobile. RTL/LTR follow the page direction.
 */
export function ServiceHero({
  kicker,
  title,
  sub,
  image,
  imageAlt,
  caption,
  callLabel,
  whatsLabel,
  whatsHref,
  trust,
  urgency,
}: {
  kicker: string;
  title: string;
  sub: string;
  image: string;
  imageAlt: string;
  caption: string;
  callLabel: string;
  whatsLabel: string;
  whatsHref: string;
  trust: readonly string[];
  urgency?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-primary-foreground">
      <div aria-hidden className="absolute -top-40 end-0 size-96 rounded-full bg-teal/20 blur-3xl" />
      <div aria-hidden className="absolute -bottom-48 start-0 size-96 rounded-full bg-mint/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:gap-10 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-14">
        <div>
          <span className="inline-flex animate-fade items-center gap-2 rounded-full bg-primary-foreground/10 px-3 py-1.5 text-xs font-medium text-mint ring-1 ring-primary-foreground/15">
            <span className="size-1.5 rounded-full bg-mint" />
            {kicker}
          </span>
          <h1 className="mt-5 animate-rise font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:mt-6 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            {title}
          </h1>
          <p className="mt-5 max-w-[52ch] animate-rise text-base text-pretty text-primary-foreground/70 [animation-delay:120ms] sm:text-lg">
            {sub}
          </p>
          <div className="mt-6 flex animate-rise flex-col gap-3 [animation-delay:240ms] sm:mt-8 sm:flex-row sm:flex-wrap">
            <a
              href={PHONE_TEL}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-mint px-4 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-primary-foreground sm:w-auto sm:px-6 sm:py-3"
            >
              {callLabel}
              <span dir="ltr" className="font-body">
                {PHONE}
              </span>
            </a>
            <a
              href={whatsHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary-foreground/10 px-6 py-3.5 text-sm font-semibold text-primary-foreground ring-1 ring-primary-foreground/20 transition-colors hover:bg-primary-foreground/20 sm:w-auto sm:py-3"
            >
              {whatsLabel}
            </a>
          </div>
          {urgency ? (
            <p className="mt-4 animate-fade text-sm font-semibold text-mint [animation-delay:300ms]">{urgency}</p>
          ) : null}
          <ul className="mt-8 flex animate-fade flex-wrap gap-2 [animation-delay:360ms]">
            {trust.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary-foreground/5 px-3.5 py-2 text-xs font-medium text-primary-foreground/80 ring-1 ring-primary-foreground/10 sm:text-[13px]"
              >
                <span aria-hidden className="font-bold text-mint">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <figure className="relative animate-fade [animation-delay:200ms]">
          <img
            src={image}
            alt={imageAlt}
            width={1400}
            height={933}
            loading="eager"
            fetchPriority="high"
            className="aspect-[4/3] h-auto w-full rounded-3xl object-cover shadow-2xl ring-1 ring-primary-foreground/15 lg:aspect-[5/4]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 rounded-b-3xl bg-linear-to-t from-ink/85 via-ink/40 to-transparent px-5 pb-4 pt-12 text-sm text-primary-foreground/90">
            {caption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function CtaStrip({
  title,
  callLabel,
  whatsLabel,
  whatsHref,
}: {
  title: string;
  callLabel: string;
  whatsLabel: string;
  whatsHref: string;
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
      <div className="flex flex-col items-start gap-5 rounded-2xl bg-ink px-6 py-8 text-primary-foreground sm:px-10 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="max-w-xl font-display text-2xl font-bold tracking-tight text-balance sm:text-3xl">{title}</h2>
        <div className="flex flex-col gap-3 self-stretch sm:flex-row sm:self-auto">
          <a href={PHONE_TEL} className="inline-flex items-center justify-center gap-2 rounded-full bg-mint px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-primary-foreground sm:py-3">
            {callLabel}
            <span dir="ltr" className="font-body">{PHONE}</span>
          </a>
          <a href={whatsHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-primary-foreground/10 px-6 py-3.5 text-sm font-semibold ring-1 ring-primary-foreground/20 transition-colors hover:bg-primary-foreground/20 sm:py-3">
            {whatsLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

export function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">{kicker}</p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
    </div>
  );
}

export function LegalBody({ sections }: { sections: readonly { h: string; p: string }[] }) {
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <div className="space-y-8">
        {sections.map((s, i) => (
          <div key={i}>
            <h2 className="font-display text-xl font-semibold">{s.h}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{s.p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
