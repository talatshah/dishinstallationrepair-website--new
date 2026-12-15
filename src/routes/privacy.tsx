import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { LegalBody, PageHero, PHONE, useLang, type Lang } from "@/components/site";

export const Route = createFileRoute("/privacy")({
  head: () => privacyHead("ar"),
  component: PrivacyPage,
});

export function privacyHead(lang: Lang) {
  return pageHead(
    lang,
    "/privacy",
    { title: "Privacy Policy | Buraydah Satellite Dish Installation Services", description: "How Buraydah Satellite Dish Installation Services collects, uses and protects your information." },
    { title: "سياسة الخصوصية | فني دش بريدة", description: "كيف تجمع خدمات فني دش بريدة معلوماتك وتستخدمها وتحميها." },
  );
}

const c = {
  en: {
    k: "Legal", h: "Privacy Policy", s: "Last updated: September 2026",
    sections: [
      { h: "Who we are", p: "Buraydah Satellite Dish Installation Services, 7279 Al Imarah, At Taghirah, Buraydah 52361, Saudi Arabia. Phone: " + PHONE + "." },
      { h: "Information we collect", p: "When you call, message us on WhatsApp or book a visit, we may collect your name, phone number, address and details about the service you need." },
      { h: "How we use it", p: "We use your information only to respond to your request, schedule visits, provide our services and after-service support. We do not sell or rent your information." },
      { h: "Sharing", p: "We do not share your personal information with third parties except where required by the laws of the Kingdom of Saudi Arabia." },
      { h: "Website & cookies", p: "This website does not require an account. Embedded services such as Google Maps may use their own cookies under their own privacy policies." },
      { h: "Data retention & security", p: "We keep your details only as long as needed for service and support purposes and take reasonable steps to keep them safe." },
      { h: "Your rights", p: "You may ask us to access, correct or delete your information at any time by calling or messaging " + PHONE + "." },
      { h: "Contact", p: "For any privacy questions, contact us at " + PHONE + "." },
    ],
  },
  ar: {
    k: "قانوني", h: "سياسة الخصوصية", s: "آخر تحديث: سبتمبر 2026",
    sections: [
      { h: "من نحن", p: "فني تركيب دش بريدة، 7279 حي العمارة، التغيره، بريدة 52361، المملكة العربية السعودية. الهاتف: " + PHONE + "." },
      { h: "المعلومات التي نجمعها", p: "عند الاتصال أو المراسلة عبر واتساب أو حجز زيارة، قد نجمع اسمك ورقم هاتفك وعنوانك وتفاصيل الخدمة المطلوبة." },
      { h: "كيف نستخدمها", p: "نستخدم معلوماتك فقط للرد على طلبك وجدولة الزيارات وتقديم الخدمة والدعم بعد الخدمة. لا نبيع أو نؤجر معلوماتك." },
      { h: "المشاركة", p: "لا نشارك معلوماتك مع أي طرف ثالث إلا إذا تطلبت أنظمة المملكة العربية السعودية ذلك." },
      { h: "الموقع وملفات الارتباط", p: "لا يتطلب الموقع إنشاء حساب. الخدمات المضمنة مثل خرائط جوجل قد تستخدم ملفات ارتباط خاصة بها." },
      { h: "الحفظ والأمان", p: "نحتفظ ببياناتك فقط للمدة اللازمة للخدمة والدعم ونتخذ إجراءات معقولة لحمايتها." },
      { h: "حقوقك", p: "يمكنك طلب الاطلاع على معلوماتك أو تصحيحها أو حذفها في أي وقت عبر " + PHONE + "." },
      { h: "التواصل", p: "لأي استفسار عن الخصوصية تواصل معنا على " + PHONE + "." },
    ],
  },
};

export function PrivacyPage() {
  const { lang } = useLang();
  const t = c[lang];
  return (
    <main>
      <PageHero kicker={t.k} title={t.h} sub={t.s} />
      <LegalBody sections={t.sections} />
    </main>
  );
}
