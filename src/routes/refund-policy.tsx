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
    { title: "Refund & Warranty Policy | Buraydah Satellite Dish Services", description: "Refund, cancellation and warranty policy for satellite dish and CCTV installation in Buraydah." },
    { title: "سياسة الاسترجاع والضمان | فني دش بريدة", description: "سياسة الاسترجاع والإلغاء والضمان لتركيب الدش وكاميرات المراقبة في بريدة." },
  );
}

const c = {
  en: { k: "Legal", h: "Refund & Warranty Policy", s: "Last updated: October 2026", sections: [
      { h: 'Free cancellation', p: 'You can cancel or reschedule a visit at any time before the technician arrives, free of charge.' },
      { h: 'Payment', p: 'Payment is made after the work is completed and you have checked that everything works.' },
      { h: 'Warranty', p: 'Installation work comes with a written warranty. If a fault from our work appears during the warranty period, we fix it free.' },
      { h: 'Equipment', p: "Parts and devices are covered by the manufacturer's warranty. Faulty new parts are replaced under that warranty." },
      { h: 'Refunds', p: 'If we cannot complete the agreed service, you do not pay for it. Approved refunds are returned using the original payment method.' },
      { h: 'Shipping', p: 'We are an on-site service and do not ship products.' },
      { h: 'Contact', p: 'Email info@dishinstallationrepair.online or call +966 56 812 2512.' },
  ] },
  ar: { k: "قانوني", h: "سياسة الاسترجاع والضمان", s: "آخر تحديث: أكتوبر 2026", sections: [
      { h: 'إلغاء مجاني', p: 'يمكنك إلغاء أو تغيير موعد الزيارة في أي وقت قبل وصول الفني مجانًا.' },
      { h: 'الدفع', p: 'يتم الدفع بعد إنهاء العمل والتأكد من أن كل شيء يعمل.' },
      { h: 'الضمان', p: 'أعمال التركيب مغطاة بضمان مكتوب. أي عطل بسبب عملنا خلال فترة الضمان نصلحه مجانًا.' },
      { h: 'الأجهزة', p: 'القطع والأجهزة مغطاة بضمان الشركة المصنعة، وتستبدل القطع الجديدة المعيبة حسب ذلك الضمان.' },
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
