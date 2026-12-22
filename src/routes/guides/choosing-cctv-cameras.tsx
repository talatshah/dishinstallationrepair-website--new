import { createFileRoute } from "@tanstack/react-router";
import { GuidePage, type GuideContent } from "@/components/guide";
import type { Lang } from "@/components/site";
import { guideScripts, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/guides/choosing-cctv-cameras")({
  head: () =>
    pageHead(
      "ar",
      "/guides/choosing-cctv-cameras",
      {
        title: "How to Choose CCTV Cameras for Your Home in Buraydah | Guide",
        description:
          "How many cameras a home needs, night vision, resolution and recording retention, mobile viewing and camera placement in Buraydah.",
        image: "/images/cctv-camera-installation-buraydah.svg",
      },
      {
        title: "كيف تختار كاميرات مراقبة لمنزلك في بريدة | دليل",
        description:
          "كم كاميرا يحتاج المنزل في بريدة؟ الرؤية الليلية ودقة الكاميرات ومدة حفظ التسجيلات وربط الكاميرات بالجوال وأماكن التثبيت، قبل تركيب كاميرات مراقبة.",
        keywords: "كاميرات مراقبة للمنازل بريدة, كم كاميرا يحتاج المنزل, تركيب كاميرات مراقبة بريدة, رؤية ليلية, ربط الكاميرات بالجوال",
        image: "/images/cctv-camera-installation-buraydah.svg",
      },
      guideScripts({
        path: "/guides/choosing-cctv-cameras",
        title: content.ar.title,
        description: content.ar.direct,
        image: "/images/cctv-camera-installation-buraydah.svg",
        faqs: content.ar.faqs,
        breadcrumb: [
          { name: "الرئيسية", path: "/" },
          { name: "الخدمات", path: "/services" },
          { name: content.ar.title, path: "/guides/choosing-cctv-cameras" },
        ],
      }),
    ),
  component: () => <GuidePage content={content} service="cctv" />,
});

const content: Record<Lang, GuideContent> = {
  ar: {
    kicker: "دليل كاميرات المراقبة · بريدة",
    title: "كيف تختار كاميرات مراقبة لمنزلك في بريدة",
    sub: "كم كاميرا يحتاج المنزل، والرؤية الليلية، ودقة الكاميرات ومدة حفظ التسجيلات، وربط الكاميرات بالجوال، وأماكن التثبيت الصحيحة.",
    directH: "الإجابة المباشرة: كم كاميرا يحتاج المنزل؟",
    direct:
      "أغلب المنازل في بريدة يكفيها نظام 4 كاميرات يغطي المدخل الرئيسي والباب الجانبي والحوش والمواقف، والفلل الكبيرة والمحلات والمستودعات تحتاج أنظمة 8 أو 16 كاميرا. اختر كاميرات برؤية ليلية للأماكن الخارجية، ووازن بين دقة الكاميرات ومدة حفظ التسجيلات، واربط الكاميرات بالجوال مع تغيير كلمة المرور الافتراضية.",
    sections: [
      {
        h: "ابدأ من المداخل والنقاط العمياء",
        p: [
          "عدد الكاميرات الصحيح يبدأ من خريطة العقار لا من رقم جاهز: المدخل الرئيسي، باب الحوش الجانبي، المواقف، الملحق، وأي زاوية لا تراها من داخل المنزل. كاميرا واحدة في مكان مدروس تغطي أكثر من كاميرتين في مكان خاطئ.",
          "للمحلات والمستودعات أضف نقطة البيع والمدخل ومنطقة التحميل والبضاعة. نمشي في العقار معك قبل التركيب ونقترح العدد المناسب دون مبالغة، ثم نختار نظام 4 أو 8 أو 16 كاميرا بحسب التغطية وإمكانية التوسعة لاحقًا.",
        ],
      },
      {
        h: "الرؤية الليلية والغبار والحرارة",
        p: [
          "كاميرات الرؤية الليلية بالأشعة تحت الحمراء تسجل في الظلام الكامل، وهي أساسية للمداخل والساحات والمواقف في بريدة. انتبه لاتجاه الكاميرا حتى لا ينعكس ضوء قريب على العدسة فيبيّض الصورة ليلًا، وحافظ على نظافة العدسة من الغبار حتى تبقى الصورة واضحة.",
          "الكاميرات الخارجية يجب أن تتحمل حرارة الصيف وغبار بريدة، مع تمديد كابلات مرتب ومحمي. صيانة كاميرات المراقبة الدورية تشمل تنظيف العدسات وفحص الزوايا والتسجيل.",
        ],
      },
      {
        h: "دقة الكاميرات ومدة حفظ التسجيلات",
        p: [
          "دقة الكاميرات الأعلى تظهر الوجوه ولوحات السيارات بوضوح أكبر، لكنها تستهلك مساحة تخزين أكثر، فتقصر مدة حفظ التسجيلات إذا بقي القرص نفسه. التوازن الصحيح يعتمد على عدد الكاميرات ووضع التسجيل: التسجيل المستمر يحفظ كل شيء، والتسجيل عند الحركة يوفر المساحة ويسهل إيجاد الأحداث.",
          "نضبط جهاز التسجيل DVR/NVR بحيث تبقى التسجيلات عادة من أسبوعين إلى أربعة أسابيع، ونشرح لك كيف تراجع التسجيلات وتبحث فيها من الجوال أو الشاشة.",
        ],
      },
      {
        h: "ربط الكاميرات بالجوال وحماية الحساب",
        p: ["المشاهدة من الجوال تجعلك تطمئن على منزلك أو محلك من أي مكان، بشرط ضبطها بأمان:"],
        list: [
          "ربط الكاميرات بالجوال للمشاهدة المباشرة والتسجيلات، وشرح استخدام التطبيق لك خطوة بخطوة.",
          "تغيير كلمة المرور الافتراضية فورًا حتى لا يصل إلى نظامك إلا حسابك.",
          "توجيه الكاميرات إلى عقارك فقط، دون تصوير مداخل الجيران أو نوافذهم.",
          "التأكد أن التسجيل يعمل فعلًا بعد التركيب، لا المشاهدة المباشرة فقط.",
        ],
      },
      {
        h: "أماكن التثبيت والتمديد المرتب",
        p: [
          "ثبّت الكاميرا بارتفاع يغطي الوجوه والمدخل دون أن تكون في متناول اليد، وتجنب توجيهها مباشرة نحو الشمس أو إضاءة قوية. التمديد المرتب على الجدران والأسقف يحمي الكابلات من الشمس والعبث ويبقي شكل المنزل نظيفًا.",
          "إذا كان عندك نظام قائم لا يسجل أو صورته مظلمة، فصيانة كاميرات مراقبة وإصلاح نظام قائم قد يكفيان دون استبدال كل شيء: نفحص الكاميرات والكابلات وجهاز التسجيل ونصلح الجزء التالف.",
        ],
      },
    ],
    stepsK: "كيف تتم الزيارة",
    stepsH: "أربع خطوات لنظام كاميرات يعتمد عليه.",
    steps: [
      { t: "اتصل أو واتساب", d: "أخبرنا بنوع العقار والأماكن التي تريد تغطيتها، وأرسل صورة إن أمكن." },
      { t: "تخطيط التغطية", d: "نقترح عدد الكاميرات وأماكنها ونظام 4 أو 8 أو 16 كاميرا المناسب." },
      { t: "التركيب والضبط", d: "نثبت الكاميرات ونمدد الكابلات ونضبط التسجيل والرؤية الليلية." },
      { t: "الربط والتسليم", d: "نربط الكاميرات بالجوال ونغير كلمة المرور ونشرح الاستخدام لك." },
    ],
    faqK: "الأسئلة الشائعة",
    faqH: "أسئلة عن اختيار كاميرات المراقبة",
    faqs: [
      { q: "كم كاميرا يحتاج المنزل في بريدة؟", a: "غالبًا نظام 4 كاميرات للمدخل الرئيسي والباب الجانبي والحوش والمواقف. الفلل الكبيرة والمحلات والمستودعات تحتاج 8 أو 16 كاميرا. العدد النهائي يتحدد بعد معاينة المداخل والنقاط العمياء في عقارك." },
      { q: "هل تعمل الكاميرات في الظلام والغبار؟", a: "نعم. كاميرات الرؤية الليلية تسجل في الظلام بالأشعة تحت الحمراء، والكاميرات الخارجية مصممة لحرارة وغبار بريدة. نظافة العدسة وضبط الزاوية يحافظان على وضوح الصورة." },
      { q: "كم مدة حفظ التسجيلات؟", a: "تعتمد على سعة التخزين وعدد الكاميرات ودقة الكاميرات ووضع التسجيل المستمر أو عند الحركة. نضبط النظام لتبقى التسجيلات عادة من أسبوعين إلى أربعة أسابيع." },
      { q: "هل يمكن مشاهدة الكاميرات من الجوال خارج المنزل؟", a: "نعم، نربط الكاميرات بالجوال للمشاهدة المباشرة والتسجيلات من أي مكان، ونشرح لك التطبيق، ونغيّر كلمة المرور الافتراضية لحماية حسابك." },
      { q: "عندي نظام كاميرات قديم لا يسجل، هل يصلح؟", a: "غالبًا نعم. صيانة كاميرات مراقبة وإصلاح نظام قائم تشمل فحص الكاميرات والكابلات والكهرباء وجهاز التسجيل، وإصلاح أو استبدال الجزء التالف فقط، ثم اختبار التسجيل والمشاهدة من الجوال." },
    ],
    relatedH: "خدمات وأدلة ذات صلة",
    related: [
      { to: "/cctv-installation", label: "تركيب وصيانة كاميرات مراقبة في بريدة" },
      { to: "/dish-installation", label: "تركيب وصيانة الدش وبرمجة الرسيفر في بريدة" },
      { to: "/services", label: "كل خدمات الدش وكاميرات المراقبة في بريدة" },
    ],
    ctaH: "تحتاج فني كاميرات مراقبة في بريدة؟ احجز زيارة اليوم.",
    call: "اتصل الآن",
    whats: "واتساب",
  },
  en: {
    kicker: "CCTV guide · Buraydah",
    title: "How to choose CCTV cameras for your home in Buraydah",
    sub: "How many cameras a home needs, night vision, resolution and recording retention, mobile viewing, and correct camera placement.",
    directH: "Direct answer: how many cameras does a home need?",
    direct:
      "Most homes in Buraydah are covered by a 4 camera system on the main entrance, side gate, yard and parking, while larger villas, shops and warehouses need 8 or 16 camera systems. Choose night-vision cameras outdoors, balance resolution against recording retention, and connect the cameras to your phone with the default password changed.",
    sections: [
      {
        h: "Start from entrances and blind spots",
        p: [
          "The right camera count starts from the property layout, not a fixed number: main entrance, side yard gate, parking, annex, and any corner you cannot see from inside. One well-placed camera covers more than two in the wrong place.",
          "For shops and warehouses add the till, entrance, loading area and stock. We walk the property with you before installation and suggest the right count without overselling, then choose a 4, 8 or 16 camera system with room to expand later.",
        ],
      },
      {
        h: "Night vision, dust and heat",
        p: [
          "Infrared night-vision cameras record in complete darkness and are essential for entrances, yards and parking in Buraydah. Mind the angle so nearby light does not reflect into the lens and wash out the night picture, and keep lenses clean of dust.",
          "Outdoor cameras must handle summer heat and Buraydah dust, with tidy protected cabling. Periodic CCTV maintenance includes lens cleaning and checking angles and recording.",
        ],
      },
      {
        h: "Resolution and recording retention",
        p: [
          "Higher resolution shows faces and number plates more clearly but uses more storage, shortening retention on the same disk. The right balance depends on camera count and recording mode: continuous recording keeps everything, motion recording saves space and makes events easier to find.",
          "We set the DVR/NVR so recordings typically stay for two to four weeks, and show you how to review and search footage from your phone or screen.",
        ],
      },
      {
        h: "Mobile viewing and account security",
        p: ["Watching from your phone lets you check home or shop from anywhere, if set up safely:"],
        list: [
          "Cameras connected to your phone for live and recorded viewing, with the app explained step by step.",
          "The default password changed immediately so only your account can access the system.",
          "Cameras aimed at your property only, not neighbours' entrances or windows.",
          "Recording confirmed working after installation, not just live viewing.",
        ],
      },
      {
        h: "Placement and tidy cabling",
        p: [
          "Mount cameras high enough to cover faces and the entrance but out of easy reach, and avoid aiming straight at the sun or strong lights. Tidy cabling along walls and ceilings protects cables from sun and tampering and keeps the home looking clean.",
          "If you already have a system that does not record or shows a dark picture, CCTV maintenance and repair of the existing system may be enough: we test cameras, cabling and recorder and fix only the faulty part.",
        ],
      },
    ],
    stepsK: "How the visit works",
    stepsH: "Four steps to a system you can rely on.",
    steps: [
      { t: "Call or WhatsApp", d: "Tell us the property type and areas to cover, and send a photo if you can." },
      { t: "Plan coverage", d: "We suggest camera count, positions and the right 4, 8 or 16 camera system." },
      { t: "Install and configure", d: "We mount cameras, route cabling and set recording and night vision." },
      { t: "Connect and hand over", d: "We connect your phone, change the password and explain how to use it." },
    ],
    faqK: "FAQ",
    faqH: "Choosing CCTV cameras: questions",
    faqs: [
      { q: "How many cameras does a home in Buraydah need?", a: "Usually a 4 camera system for the main entrance, side gate, yard and parking. Larger villas, shops and warehouses need 8 or 16 cameras. The final count follows a look at entrances and blind spots." },
      { q: "Do cameras work in darkness and dust?", a: "Yes. Night-vision cameras record in darkness with infrared, and outdoor cameras are built for Buraydah heat and dust. Clean lenses and correct angles keep the picture clear." },
      { q: "How long are recordings kept?", a: "It depends on storage size, camera count, resolution and continuous versus motion recording. We set the system so recordings typically stay for two to four weeks." },
      { q: "Can I watch cameras from my phone away from home?", a: "Yes, we connect the cameras to your phone for live and recorded viewing from anywhere, explain the app, and change the default password to protect your account." },
      { q: "My old camera system does not record. Can it be repaired?", a: "Usually yes. CCTV maintenance and repair covers cameras, cabling, power and the recorder; we fix or replace only the faulty part, then test recording and mobile viewing." },
    ],
    relatedH: "Related services and guides",
    related: [
      { to: "/cctv-installation", label: "CCTV camera installation and maintenance in Buraydah" },
      { to: "/dish-installation", label: "Dish installation, repair and receiver programming in Buraydah" },
      { to: "/services", label: "All dish and CCTV services in Buraydah" },
    ],
    ctaH: "Need a CCTV technician in Buraydah? Book today's visit.",
    call: "Call now",
    whats: "WhatsApp",
  },
};
