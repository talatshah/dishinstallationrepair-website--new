import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { LegalBody, PageHero, useLang, type Lang } from "@/components/site";

export const Route = createFileRoute("/disclaimer")({
  head: () => disclaimerHead("ar"),
  component: DisclaimerPage,
});

export function disclaimerHead(lang: Lang) {
  return pageHead(
    lang,
    "/disclaimer",
    { title: "Disclaimer | Buraydah Satellite Dish Installation Services", description: "General disclaimer for the Buraydah Satellite Dish Installation Services website." },
    { title: "إخلاء المسؤولية | فني دش بريدة", description: "إخلاء مسؤولية عام عن موقع فني دش بريدة." },
  );
}

const c = {
  en: { k: "Legal", h: "Disclaimer", s: "Last updated: October 2026", sections: [
      { h: 'General information', p: 'The content on this website is for general information about our services in Buraydah and may change without notice.' },
      { h: 'Signal & channels', p: 'Channel availability and signal quality depend on satellite providers, weather and line of sight, which are outside our control.' },
      { h: 'Prices', p: 'Any prices discussed are estimates until confirmed after inspection of the site and equipment.' },
      { h: 'Third-party brands', p: 'Brand names of receivers, dishes and cameras belong to their owners. We are an independent installation service.' },
      { h: 'Contact', p: 'Email info@dishinstallationrepair.online or call +966 56 812 2512.' },
  ] },
  ar: { k: "قانوني", h: "إخلاء المسؤولية", s: "آخر تحديث: أكتوبر 2026", sections: [
      { h: 'معلومات عامة', p: 'محتوى هذا الموقع معلومات عامة عن خدماتنا في بريدة وقد يتغير دون إشعار.' },
      { h: 'الإشارة والقنوات', p: 'توفر القنوات وجودة الإشارة يعتمدان على مزودي الأقمار والطقس ومجال الرؤية، وهي خارج سيطرتنا.' },
      { h: 'الأسعار', p: 'أي أسعار مذكورة تقديرية حتى تأكيدها بعد معاينة الموقع والأجهزة.' },
      { h: 'العلامات التجارية', p: 'أسماء العلامات التجارية للرسيفرات والأطباق والكاميرات ملك لأصحابها، ونحن خدمة تركيب مستقلة.' },
      { h: 'التواصل', p: 'راسلنا على info@dishinstallationrepair.online أو اتصل على +966 56 812 2512.' },
  ] },
};

export function DisclaimerPage() {
  const { lang } = useLang();
  const t = c[lang];
  return (
    <main>
      <PageHero kicker={t.k} title={t.h} sub={t.s} />
      <LegalBody sections={t.sections} />
    </main>
  );
}
