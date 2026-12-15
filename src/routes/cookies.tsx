import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { LegalBody, PageHero, useLang, type Lang } from "@/components/site";

export const Route = createFileRoute("/cookies")({
  head: () => cookiesHead("en"),
  component: CookiesPage,
});

export function cookiesHead(lang: Lang) {
  return pageHead(
    lang,
    "/cookies",
    { title: "Cookie Policy | Buraydah Satellite Dish Installation Services", description: "How cookies are used on the Buraydah Satellite Dish Installation Services website." },
    { title: "سياسة ملفات الارتباط | فني دش بريدة", description: "كيف تُستخدم ملفات الارتباط في موقع فني دش بريدة." },
  );
}

const c = {
  en: { k: "Legal", h: "Cookie Policy", s: "Last updated: October 2026", sections: [
      { h: 'What cookies are', p: 'Cookies are small text files stored on your device when you visit a website.' },
      { h: 'Our use of cookies', p: 'This website does not use advertising or tracking cookies of its own and does not require an account.' },
      { h: 'Third-party cookies', p: 'Embedded services such as Google Maps and links to WhatsApp may set their own cookies under their own privacy policies.' },
      { h: 'Managing cookies', p: 'You can block or delete cookies at any time in your browser settings. The website will continue to work.' },
      { h: 'Contact', p: 'Questions? Email info@dishinstallationrepair.online or call +966 56 812 2512.' },
  ] },
  ar: { k: "قانوني", h: "سياسة ملفات الارتباط", s: "آخر تحديث: أكتوبر 2026", sections: [
      { h: 'ما هي ملفات الارتباط', p: 'ملفات نصية صغيرة تحفظ على جهازك عند زيارة موقع إلكتروني.' },
      { h: 'استخدامنا لها', p: 'لا يستخدم هذا الموقع ملفات ارتباط إعلانية أو تتبع خاصة به ولا يتطلب إنشاء حساب.' },
      { h: 'ملفات الطرف الثالث', p: 'الخدمات المضمنة مثل خرائط جوجل وروابط واتساب قد تستخدم ملفات ارتباط خاصة بها.' },
      { h: 'إدارة الملفات', p: 'يمكنك حظر أو حذف ملفات الارتباط في أي وقت من إعدادات المتصفح، وسيستمر الموقع بالعمل.' },
      { h: 'التواصل', p: 'لأي استفسار راسلنا على info@dishinstallationrepair.online أو اتصل على +966 56 812 2512.' },
  ] },
};

export function CookiesPage() {
  const { lang } = useLang();
  const t = c[lang];
  return (
    <main>
      <PageHero kicker={t.k} title={t.h} sub={t.s} />
      <LegalBody sections={t.sections} />
    </main>
  );
}
