import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { LegalBody, PageHero, PHONE, useLang, type Lang } from "@/components/site";

export const Route = createFileRoute("/terms")({
  head: () => termsHead("ar"),
  component: TermsPage,
});

export function termsHead(lang: Lang) {
  return pageHead(
    lang,
    "/terms",
    { title: "Terms of Service | Buraydah Satellite Dish Installation Services", description: "Terms for satellite dish installation, repair, CCTV and warranty services in Buraydah." },
    { title: "الشروط والأحكام | فني دش بريدة", description: "شروط خدمات تركيب وصيانة الدش وكاميرات المراقبة والضمان في بريدة." },
  );
}

const c = {
  en: {
    k: "Legal", h: "Terms of Service", s: "Last updated: September 2026",
    sections: [
      { h: "Services", p: "We provide satellite dish installation, alignment, repair, receiver setup and maintenance in Buraydah and nearby areas of the Qassim region." },
      { h: "Quotes & pricing", p: "A price is agreed with you before work begins. If extra parts or work are needed, we will ask for your approval first." },
      { h: "Payment", p: "Payment is due when the job is completed, unless agreed otherwise in writing." },
      { h: "Appointments", p: "We aim to visit on the same day. Please let us know as early as possible if you need to cancel or reschedule." },
      { h: "Warranty", p: "Installations and repairs include a written warranty covering our workmanship. It does not cover damage from misuse, third-party changes, extreme weather or power issues." },
      { h: "Customer responsibilities", p: "Please provide safe access to the roof or installation area and confirm you have permission to install equipment at the property." },
      { h: "Liability", p: "We are not responsible for channel availability or content changes made by satellite broadcasters." },
      { h: "Governing law", p: "These terms are governed by the laws of the Kingdom of Saudi Arabia. Questions? Call " + PHONE + "." },
    ],
  },
  ar: {
    k: "قانوني", h: "الشروط والأحكام", s: "آخر تحديث: سبتمبر 2026",
    sections: [
      { h: "الخدمات", p: "نقدم تركيب وصيانة الدش والستلايت وضبط إشارة الدش وبرمجة الرسيفر وتركيب كاميرات مراقبة في بريدة والمناطق القريبة في القصيم." },
      { h: "الأسعار", p: "يتم الاتفاق على السعر قبل بدء العمل. إذا احتجنا قطعًا أو عملًا إضافيًا نطلب موافقتك أولًا." },
      { h: "الدفع", p: "يتم الدفع عند إنجاز العمل ما لم يُتفق على غير ذلك كتابيًا." },
      { h: "المواعيد", p: "نسعى للزيارة في نفس اليوم. يرجى إبلاغنا مبكرًا عند الإلغاء أو تغيير الموعد." },
      { h: "الضمان", p: "يشمل التثبيت والإصلاح ضمانًا مكتوبًا على جودة العمل، ولا يشمل سوء الاستخدام أو تعديلات الغير أو الطقس الشديد أو مشاكل الكهرباء." },
      { h: "مسؤوليات العميل", p: "توفير وصول آمن للسطح أو مكان التثبيت والتأكد من إذن التثبيت في العقار." },
      { h: "المسؤولية", p: "لسنا مسؤولين عن توفر القنوات أو تغييرات المحتوى من مزودي البث." },
      { h: "القانون المطبق", p: "تخضع هذه الشروط لأنظمة المملكة العربية السعودية. للاستفسار اتصل على " + PHONE + "." },
    ],
  },
};

export function TermsPage() {
  const { lang } = useLang();
  const t = c[lang];
  return (
    <main>
      <PageHero kicker={t.k} title={t.h} sub={t.s} />
      <LegalBody sections={t.sections} />
    </main>
  );
}
