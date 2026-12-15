import { createContext, useContext, useEffect, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";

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
          : "السلام عليكم، أحتاج فني دش في بريدة"
      : service === "cctv"
        ? "Hello, I need CCTV camera installation in Buraydah"
        : service === "dish"
          ? "Hello, I need a satellite dish technician in Buraydah"
          : "Hello, I need a satellite dish technician in Buraydah";
  return `${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

/**
 * In-language URL for a path. Arabic is the default language: the root "/"
 * redirects to "/ar/", the English homepage lives at "/en/", and other
 * English pages keep their unprefixed paths.
 */
export function localizedPath(path: string, lang: Lang) {
  if (path === "/") return lang === "ar" ? "/ar/" : "/en/";
  return lang === "ar" ? `/ar${path}` : path;
}
export const EMAIL = "info@dishinstallationrepair.online";
export const SITE_URL = "https://dishinstallationrepair.online";
export const BIZ_NAME = "Buraydah Satellite Dish Installation Services";
export const ADDRESS_EN = "7279 Al Imarah, At Taghirah, Buraydah 52361, Saudi Arabia";
export const ADDRESS_AR = "7279 حي العمارة، التغيره، بريدة 52361، المملكة العربية السعودية";
export const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3575.778762431902!2d43.97177911092197!3d26.33366247690109!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x157f586683817b77%3A0x30900e16b9c1eb16!2s8XMF%2BFP9%2C%20Buraydah%20Saudi%20Arabia!5e0!3m2!1sen!2s!4v1790606799748!5m2!1sen!2s";

export type Lang = "en" | "ar";
const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});
export const useLang = () => useContext(LangCtx);

const nav = {
  en: {
    brand: "Buraydah Satellite",
    tag: "Dish Installation & Repair",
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
      { to: "/refund-policy", l: "Refund & Warranty" },
    ],
    hours: "Open daily, 8am – 10pm",
    copy: "© 2026 Buraydah Satellite Dish Installation Services. All rights reserved.",
    sticky: "Need a signal fix today?",
    whats: "WhatsApp",
    quick: "Pages",
    legalH: "Legal",
    contactH: "Contact",
  },
  ar: {
    brand: "فني دش بريدة",
    tag: "تركيب وصيانة الدش والستلايت",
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
      { to: "/refund-policy", l: "الاسترجاع والضمان" },
    ],
    hours: "مفتوح يوميًا، 8 صباحًا – 10 مساءً",
    copy: "© 2026 فني تركيب دش بريدة. جميع الحقوق محفوظة.",
    sticky: "تحتاج فني دش اليوم؟",
    whats: "واتساب",
    quick: "الصفحات",
    legalH: "قانوني",
    contactH: "تواصل",
  },
} as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  // Language comes from the URL: /ar/* is Arabic, everything else English.
  // This keeps Arabic server-rendered for ad clicks and search engines.
  const lang: Lang = pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";
  const isAr = lang === "ar";
  const t = nav[lang];

  const setLang = (next: Lang) => {
    if (next === lang) return;
    const bare = pathname.replace(/^\/(ar|en)(?=\/|$)/, "") || "/";
    const to = localizedPath(bare, next);
    // Preserve query params (utm_*, gclid) and hash across the language switch.
    const search =
      typeof window !== "undefined"
        ? Object.fromEntries(new URLSearchParams(window.location.search))
        : {};
    navigate({
      to: to as never,
      search: search as never,
      hash: typeof window !== "undefined" ? window.location.hash.slice(1) || undefined : undefined,
    });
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
        <header className="sticky top-0 z-40 border-b border-primary-foreground/10 bg-ink/85 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
            <Link to={localizedPath("/", lang) as never} className="flex items-center gap-3">
              <div className="grid size-9 place-items-center rounded-lg bg-mint/15 ring-1 ring-mint/30">
                <span className="font-display text-sm font-bold text-mint">B</span>
              </div>
              <div className="leading-tight">
                <p className="font-display text-sm font-bold tracking-tight text-primary-foreground">{t.brand}</p>
                <p className="text-[11px] text-primary-foreground/50">{t.tag}</p>
              </div>
            </Link>
            <nav className="hidden items-center gap-1 md:flex">
              {t.links.map((l) => (
                <Link
                  key={l.to}
                  to={localizedPath(l.to, lang) as never}
                  activeOptions={{ exact: true }}
                  className="rounded-full px-4 py-2 text-sm font-medium text-primary-foreground/70 transition-colors hover:text-primary-foreground"
                  activeProps={{ className: "bg-primary-foreground/10 text-mint" }}
                >
                  {l.l}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setLang(isAr ? "en" : "ar")}
                className="rounded-full bg-primary-foreground/10 px-3 py-2 text-xs font-medium text-primary-foreground/80 ring-1 ring-primary-foreground/15 transition-colors hover:bg-primary-foreground/20"
              >
                {t.langLabel}
              </button>
              <a
                href={PHONE_TEL}
                className="hidden rounded-full bg-mint px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-primary-foreground sm:inline-flex"
              >
                {t.call}
              </a>
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto border-t border-primary-foreground/10 px-4 py-2 md:hidden">
            {t.links.map((l) => (
              <Link
                key={l.to}
                to={localizedPath(l.to, lang) as never}
                activeOptions={{ exact: true }}
                className="shrink-0 rounded-full px-3 py-1.5 text-xs font-medium text-primary-foreground/70"
                activeProps={{ className: "bg-primary-foreground/10 text-mint" }}
              >
                {l.l}
              </Link>
            ))}
          </nav>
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
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3 sm:px-8">
            <p className="hidden text-sm text-primary-foreground/80 sm:block">{t.sticky}</p>
            <div className="flex w-full items-center gap-2 sm:w-auto">
              <a
                href={PHONE_TEL}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-mint px-5 py-2.5 text-sm font-semibold text-ink hover:bg-primary-foreground sm:flex-none"
              >
                {t.call}
              </a>
              <a
                href={whatsappUrl(lang, pathname.includes("cctv") ? "cctv" : pathname.includes("dish") ? "dish" : "general")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center rounded-full bg-primary-foreground/10 px-5 py-2.5 text-sm font-semibold text-primary-foreground ring-1 ring-primary-foreground/20 hover:bg-primary-foreground/20 sm:flex-none"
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
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">{kicker}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-primary-foreground/70 text-pretty">{sub}</p>}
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
