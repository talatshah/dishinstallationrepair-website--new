import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { LegalBody, PageHero, useLang, type Lang } from "@/components/site";

export const Route = createFileRoute("/refund-policy")({
  head: () => refundHead("ar"),
  component: RefundPage,
});

export function refundHead(lang: Lang) {
  return pageHead(
    lang,
    "/refund-policy",
    { title: "Refund Policy | Buraydah Satellite Dish Services", description: "Refund and cancellation policy for satellite dish and CCTV installation in Buraydah." },
    { title: "سياسة الاسترجاع | فني دش بريدة", description: "سياسة الاسترجاع والإلغاء لتركيب الدش وكاميرات المراقبة في بريدة." },
  );
}

const c = {
  en: { k: "Legal", h: "Refund Policy", s: "Last updated: October 2026", sections: [
      { h: 'Free cancellation', p: 'You can cancel or reschedule a visit at any time before the technician arrives, free of charge.' },
      { h: 'Payment', p: 'Payment is made after the work is completed and you have checked that everything works.' },
      { h: 'Equipment', p: "We check every part and device with you before we leave, so you can confirm everything works." },
      { h: 'Refunds', p: 'If we cannot complete the agreed service, you do not pay for it. Approved refunds are returned using the original payment method.' },
      { h: 'Shipping', p: 'We are an on-site service and do not ship products.' },
      { h: 'Contact', p: 'Email info@dishinstallationrepair.online or call +966 56 812 2512.' },
  ] },
  ar: { k: "قانوني", h: "سياسة الاسترجاع", s: "آخر تحديث: أكتوبر 2026", sections: [
      { h: 'إلغاء مجاني', p: 'يمكنك إلغاء أو تغيير موعد الزيارة في أي وقت قبل وصول الفني مجانًا.' },
      { h: 'الدفع', p: 'يتم الدفع بعد إنهاء العمل والتأكد من أن كل شيء يعمل.' },
      { h: 'الأجهزة', p: 'نفحص كل قطعة وجهاز معك قبل أن نغادر، لتتأكد أن كل شيء يعمل.' },
      { h: 'الاسترجاع', p: 'إذا لم نتمكن من إكمال الخدمة المتفق عليها فلا تدفع مقابلها. المبالغ المعتمدة تعاد بنفس طريقة الدفع.' },
      { h: 'الشحن', p: 'نقدم خدماتنا في الموقع ولا نشحن منتجات.' },
      { h: 'التواصل', p: 'راسلنا على info@dishinstallationrepair.online أو اتصل على +966 56 812 2512.' },
  ] },
};

export function RefundPage() {
  const { lang } = useLang();
  const t = c[lang];
  return (
    <main>
      <PageHero kicker={t.k} title={t.h} sub={t.s} />
      <LegalBody sections={t.sections} />
    </main>
  );
}
