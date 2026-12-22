import { createFileRoute, Link } from "@tanstack/react-router";
import { ServiceHero, CtaStrip, SectionHead, AreasSection, GuidesSection, Breadcrumbs, AnswerBlocks, PHONE, PHONE_TEL, localizedPath, useLang, whatsappUrl, type Lang } from "@/components/site";
import { pageHead, serviceFaqScripts } from "@/lib/seo";

export const Route = createFileRoute("/cctv-installation")({
  head: () => cctvHead("ar"),
  component: CctvPage,
});

export function cctvHead(lang: Lang) {
  return pageHead(
    lang,
    "/cctv-installation",
    {
      title: "CCTV Camera Installation in Buraydah | Security Cameras",
      description:
        "CCTV camera installation in Buraydah for homes, villas and shops. Indoor and outdoor cameras, DVR/NVR setup, night vision and mobile viewing. Same-day visits, price confirmed before work. Call +966 56 812 2512.",
      keywords:
        "CCTV installation Buraydah, security camera installation Buraydah, CCTV technician Buraydah, DVR setup Buraydah",
      image: "/images/cctv-camera-installation-buraydah.svg",
    },
    {
      title: "تركيب كاميرات مراقبة بريدة | فني كاميرات مراقبة للمنازل والمحلات",
      description:
        "تركيب كاميرات مراقبة في بريدة للمنازل والفلل والمحلات والمستودعات. فني كاميرات مراقبة بريدة لأنظمة 4 و8 و16 كاميرا برؤية ليلية وربط الكاميرات بالجوال وصيانة كاميرات مراقبة. يوميًا 8 صباحًا – 10 مساءً. اتصل +966 56 812 2512.",
      keywords:
        "تركيب كاميرات مراقبة بريدة, فني كاميرات مراقبة بريدة, كاميرات مراقبة للمنازل والفلل, كاميرات مراقبة للمحلات والمستودعات, صيانة كاميرات مراقبة بريدة, ربط الكاميرات بالجوال",
      image: "/images/cctv-camera-installation-buraydah.svg",
    },
    serviceFaqScripts({
      lang,
      path: "/cctv-installation",
      serviceName: lang === "ar" ? "تركيب كاميرات مراقبة في بريدة" : "CCTV camera installation in Buraydah",
      serviceType: lang === "ar" ? "تركيب كاميرات مراقبة" : "CCTV camera installation",
      description:
        lang === "ar"
          ? "تركيب كاميرات مراقبة داخلية وخارجية في بريدة مع ضبط DVR/NVR والرؤية الليلية والمشاهدة من الموبايل، مع زيارة في نفس اليوم."
          : "Indoor and outdoor CCTV camera installation in Buraydah with DVR/NVR setup, night vision, mobile viewing, with same-day visits.",
      image: "/images/cctv-camera-installation-buraydah.svg",
      faqs: c[lang].faqs,
      breadcrumb: [{ name: "الرئيسية", path: "/" }, { name: "الخدمات", path: "/services" }, { name: "تركيب كاميرات مراقبة في بريدة", path: "/cctv-installation" }],
    }),
  );
}

const c = {
  en: {
    kicker: "CCTV cameras",
    h1: "CCTV camera installation in Buraydah",
    sub: "Watch your home, villa, shop or warehouse from your phone — CCTV cameras with night vision installed in Buraydah, same-day visits daily 8am-10pm, and the price confirmed before work.",
    urgency: "Send a photo of the problem on WhatsApp and get instant guidance and the right solution before the visit.",
    midCta: "Want to watch your place from your phone? Book today's visit.",
    heroTrust: ["Same-day visits", "Daily 8am – 10pm", "Price confirmed before work"],
    intro:
      "Security starts with a camera you can actually trust. Our Buraydah team installs indoor and outdoor cameras with clean cabling, night vision and mobile viewing — so you can watch your property live from anywhere. We show you the system working, set up mobile viewing, and change the default password with you before we leave.",
    incK: "What we install",
    incH: "A camera for every corner that matters.",
    inc: [
      { t: "Outdoor cameras", d: "Weatherproof cameras for entrances, driveways, yards and parking areas." },
      { t: "Indoor cameras", d: "Discreet cameras for shops, offices and home interiors." },
      { t: "4, 8 and 16 camera systems", d: "Recorder and storage sized for 4, 8 or 16 camera systems, with retention days set to suit your property." },
      { t: "Mobile viewing & password setup", d: "Watch live and recorded footage on your phone, with the default password changed for account security." },
      { t: "Night vision cameras", d: "Clear recording day and night, with infrared for dark areas." },
      { t: "Cabling & tidy routing", d: "Concealed, organised cabling along walls and ceilings — no messy wires." },
    ],
    procK: "How it works",
    procH: "Four steps to full peace of mind.",
    steps: [
      { t: "Call or WhatsApp", d: "Tell us the property and the areas you want covered." },
      { t: "Plan the system", d: "We suggest the right camera count — 4, 8 or 16 camera systems — for your property." },
      { t: "Same-day install", d: "Cameras mounted, wired and connected the same visit." },
      { t: "Training & handover", d: "We set up viewing on your phone and show you how everything works." },
    ],
    areaK: "Areas we cover",
    areaH: "CCTV installation across all of Buraydah.",
    faqK: "FAQ",
    faqH: "Common questions",
    faqs: [
      { q: "Can I watch the cameras on my phone?", a: "Yes. We configure the mobile app for you, so live and recorded footage is always in your pocket." },
      { q: "How many cameras do I need?", a: "It depends on the property. We visit, look at the layout and recommend the right number — no overselling." },
      { q: "How long do recordings stay?", a: "We set the storage so recordings keep for the period you want, typically 2 to 4 weeks." },
      { q: "Do the cameras work at night?", a: "Yes, we install infrared night-vision cameras that record clearly even in full darkness." },
      { q: "Should recording be continuous or motion-based?", a: "Both are possible. Continuous recording keeps everything, while motion recording saves storage and makes events easier to find. We set the mode per camera with you during installation." },
      { q: "Do you install CCTV cameras for shops and warehouses in Buraydah?", a: "Yes. We install camera systems for homes, villas, shops, offices and warehouses across Buraydah, with DVR/NVR setup and mobile viewing." },
      { q: "Can you repair my existing CCTV cameras?", a: "Yes. Our CCTV maintenance service covers cameras that stop recording, dark or blurry pictures, cabling faults and mobile app problems." },
      { q: "Are night-vision cameras included?", a: "We install infrared night-vision cameras that record clearly in darkness, for entrances, yards and parking areas." },
      { q: "How do camera resolution and storage affect recordings?", a: "Higher resolution shows faces and plates more clearly but uses more storage, so retention days depend on camera count, resolution and recording mode. We balance resolution and storage so recordings stay for the period you want." },
      { q: "Do you change the default camera password?", a: "Yes. When we connect cameras to your phone we change the default password with you, so only your account can view the system." },
      { q: "What hours do you work?", a: "We work every day from 8am to 10pm, and same-day installation is available across most of Buraydah." },
    ],
    img1Alt: "CCTV technician installing a security camera on a villa wall in Buraydah",
    img1Cap: "CCTV camera installation in Buraydah — outdoor cameras mounted and wired neatly.",
    img2Alt: "Watching CCTV camera feeds on a smartphone after installation in Buraydah",
    img2Cap: "Mobile viewing — watch your Buraydah home or shop cameras live from your phone.",
    detailK: "CCTV services in detail",
    detailH: "Security camera installation for homes, shops and warehouses in Buraydah.",
    detail: [
      "Looking for CCTV camera installation in Buraydah? Our CCTV technician installs indoor and outdoor security cameras for homes and villas, shops, offices and warehouses across Buraydah. We help you choose the right number of cameras, mount them where they cover entrances, yards, parking and stock areas, and route the cabling neatly along walls and ceilings.",
      "Every system includes DVR/NVR setup with the storage you need, night-vision cameras for clear recording after dark, and mobile viewing so you can watch live and recorded footage from your phone anywhere. We show you the system working, set up the app on your phone, and change the default password with you before we leave. CCTV maintenance in Buraydah is also available if a camera stops recording or the picture goes dark.",
    ],
    useK: "Where we install",
    useH: "Camera systems for every property type.",
    uses: [
      { t: "Homes & villas", d: "Outdoor cameras for entrances, driveways and yards, with mobile viewing so you can check your home from anywhere." },
      { t: "Shops & offices", d: "Indoor and outdoor cameras covering the till, entrance and stock areas, recording day and night." },
      { t: "Warehouses & yards", d: "Wide-coverage cameras for gates, loading areas and parking, with storage set for the retention period you want." },
    ],
    maintK: "Maintenance & support",
    maintH: "CCTV maintenance in Buraydah, same team, same day.",
    maint: [
      { t: "Camera not recording", d: "We check the camera, cabling, power and recorder, then repair or replace the faulty part and test recording again." },
      { t: "Dark or blurry picture", d: "Night-vision faults, dirty lenses and wrong angles fixed on site so footage stays clear day and night." },
      { t: "Mobile app problems", d: "If you cannot watch cameras on your phone, we reconnect the system and set up mobile viewing again." },
      { t: "Adding more cameras", d: "Extend an existing system with extra cameras and more storage, planned with you before we start." },
    ],
    ansK: "Direct answers",
    ansH: "CCTV questions, answered directly.",
    answers: [
      { q: "How many cameras does a home need?", a: "Most homes start with cameras on the main entrance, side gate, yard and parking area — often a 4 camera system, while larger villas and shops use 8 or 16 camera systems. We walk the property with you and cover entrances and blind spots without overselling." },
      { q: "Do the cameras work in darkness and dust?", a: "Yes. Night-vision cameras record in darkness using infrared, and outdoor cameras are built for Buraydah dust and heat. Keeping lenses clean and angles set correctly keeps the picture clear; we check both during maintenance visits." },
      { q: "How long are recordings kept?", a: "Retention depends on storage size, camera count, resolution and whether recording is continuous or motion-based. We size the recorder so recordings typically stay for the period you want, commonly two to four weeks." },
      { q: "Can I watch the cameras from my phone?", a: "Yes. We connect the system to your phone for live and recorded viewing, show you how to use the app, and change the default password with you so only your account has access." },
    ],
    areaIntro: "Buraydah Satellite installs and maintains CCTV cameras for homes, villas, shops and warehouses across Buraydah. Tell us your district when you call or WhatsApp, and we will confirm the visit time.",
    ctaH: "Protect your property today.",
    ctaP: "Call or WhatsApp us — send a photo of the area you want covered and get guidance before the visit.",
    call: "Call now",
    whats: "WhatsApp",
    back: "All services",
    other: "Satellite dish installation",
  },
  ar: {
    kicker: "كاميرات المراقبة",
    h1: "تركيب كاميرات مراقبة بريدة",
    sub: "راقب منزلك أو محلك من جوالك — تركيب كاميرات مراقبة برؤية ليلية في بريدة للمنازل والفلل والمحلات والمستودعات، زيارة في نفس اليوم والسعر مؤكد قبل العمل.",
    urgency: "أرسل صورة المشكلة على الواتساب واحصل على الحل والمشورة فورًا قبل الزيارة.",
    midCta: "تريد مشاهدة مكانك من جوالك؟ احجز زيارة اليوم.",
    heroTrust: ["زيارة في نفس اليوم", "يوميًا 8 صباحًا – 10 مساءً", "السعر مؤكد قبل العمل"],
    intro:
      "الأمان يبدأ بكاميرا تثق بها فعلًا. فريقنا في بريدة متخصص في تركيب كاميرات مراقبة داخلية وخارجية للمنازل والفلل والمحلات، بتوصيلات مرتبة ورؤية ليلية ومشاهدة من الموبايل لتشاهد عقارك مباشرة من أي مكان. نظهر لك النظام يعمل، ونربط الكاميرات بالجوال، ونغيّر كلمة المرور الافتراضية معك قبل أن نغادر.",
    incK: "ماذا نركب",
    incH: "كاميرا لكل زاوية تهمك.",
    inc: [
      { t: "كاميرات للمنازل والفلل", d: "كاميرات مراقبة للمنازل والفلل مقاومة للطقس للمداخل والمواقف والساحات والحوش." },
      { t: "كاميرات للمحلات والمستودعات", d: "كاميرات مراقبة للمحلات والمستودعات والمكاتب تغطي المدخل ونقطة البيع ومناطق التحميل." },
      { t: "أنظمة 4 و8 و16 كاميرا", d: "ضبط جهاز التسجيل DVR/NVR والتخزين لأنظمة 4 أو 8 أو 16 كاميرا، مع مدة حفظ التسجيلات المناسبة لعقارك." },
      { t: "ربط الكاميرات بالجوال", d: "شاهد البث المباشر والتسجيلات من جوالك أينما كنت، مع تغيير كلمة المرور الافتراضية لحماية حسابك." },
      { t: "كاميرات الرؤية الليلية", d: "تسجيل واضح ليلًا ونهارًا مع الأشعة تحت الحمراء للأماكن المظلمة." },
      { t: "الكابلات والتمديد", d: "تمديد كابلات مرتب ومخفي على الجدران والأسقف — بدون أسلاك مبعثرة." },
    ],
    procK: "كيف نعمل",
    procH: "أربع خطوات لراحة بال كاملة.",
    steps: [
      { t: "اتصل أو واتساب", d: "أخبرنا بنوع العقار والمناطق التي تريد تغطيتها." },
      { t: "تخطيط النظام", d: "نقترح عدد الكاميرات المناسب — أنظمة 4 أو 8 أو 16 كاميرا — حسب عقارك." },
      { t: "تركيب في نفس اليوم", d: "نثبت الكاميرات ونوصلها في نفس الزيارة." },
      { t: "شرح وتسليم", d: "نضبط المشاهدة على موبايلك ونشرح لك طريقة الاستخدام." },
    ],
    areaK: "مناطق الخدمة",
    areaH: "تركيب كاميرات مراقبة في كل أحياء بريدة.",
    faqK: "الأسئلة الشائعة",
    faqH: "أسئلة متكررة",
    faqs: [
      { q: "هل يمكنني مشاهدة الكاميرات من الموبايل؟", a: "نعم. نضبط التطبيق لك، فيبقى البث المباشر والتسجيلات دائمًا في جيبك." },
      { q: "كم كاميرا أحتاج؟", a: "حسب العقار. نزور ونتفحص المكان ونقترح العدد المناسب — بدون مبالغة." },
      { q: "كم تبقى التسجيلات محفوظة؟", a: "نضبط التخزين بحيث تبقى التسجيلات للمدة التي تريدها، عادة من أسبوعين إلى 4 أسابيع." },
      { q: "هل تعمل الكاميرات ليلًا؟", a: "نعم، نركب كاميرات رؤية ليلية بالأشعة تحت الحمراء تسجل بوضوح حتى في الظلام الكامل." },
      { q: "هل التسجيل مستمر أم عند الحركة؟", a: "الخياران متاحان: التسجيل المستمر يحفظ كل شيء، والتسجيل عند الحركة يوفر مساحة التخزين ويسهل إيجاد الأحداث. نضبط الوضع لكل كاميرا معك أثناء التركيب." },
      { q: "هل تركبون كاميرات مراقبة للمحلات والمستودعات في بريدة؟", a: "نعم. نركب أنظمة كاميرات للمنازل والفلل والمحلات والمكاتب والمستودعات في كل أحياء بريدة، مع ضبط DVR/NVR والمشاهدة من الجوال." },
      { q: "هل تصلحون كاميرات المراقبة الموجودة عندي؟", a: "نعم. صيانة كاميرات مراقبة لدينا تشمل الكاميرات التي توقفت عن التسجيل، والصورة المظلمة أو غير الواضحة، وأعطال الكابلات، ومشاكل تطبيق الجوال." },
      { q: "هل الكاميرات فيها رؤية ليلية؟", a: "نركب كاميرات رؤية ليلية بالأشعة تحت الحمراء تسجل بوضوح في الظلام، للمداخل والساحات والمواقف." },
      { q: "كيف تؤثر دقة الكاميرات على مدة حفظ التسجيلات؟", a: "الدقة الأعلى تظهر الوجوه واللوحات بوضوح أكبر لكنها تستهلك تخزينًا أكثر، لذلك تعتمد مدة حفظ التسجيلات على عدد الكاميرات والدقة ووضع التسجيل. نوازن بين الدقة والتخزين لتبقى التسجيلات للمدة التي تريدها." },
      { q: "هل تغيرون كلمة المرور الافتراضية للكاميرات؟", a: "نعم. عند ربط الكاميرات بالجوال نغيّر كلمة المرور الافتراضية معك، حتى لا يشاهد النظام إلا حسابك." },
      { q: "ما هي أوقات عملكم؟", a: "نعمل كل يوم من 8 صباحًا حتى 10 مساءً، والتركيب في نفس اليوم متاح في معظم أحياء بريدة." },
    ],
    img1Alt: "فني كاميرات مراقبة بريدة يركب كاميرا مراقبة برؤية ليلية على جدار فيلا في بريدة",
    img1Cap: "تركيب كاميرات مراقبة بريدة — كاميرات خارجية مثبتة وموصلة بتمديد مرتب.",
    img2Alt: "ربط الكاميرات بالجوال ومشاهدة كاميرات المراقبة مباشرة بعد التركيب في بريدة",
    img2Cap: "مشاهدة الكاميرات من الجوال — راقب منزلك أو محلك في بريدة مباشرة من هاتفك.",
    detailK: "خدمات الكاميرات بالتفصيل",
    detailH: "كاميرات مراقبة للمنازل والفلل والمحلات والمستودعات في بريدة.",
    detail: [
      "تبحث عن تركيب كاميرات مراقبة بريدة أو فني كاميرات مراقبة بريدة يركب لك النظام كاملًا؟ نركب كاميرات مراقبة داخلية وخارجية للمنازل والفلل والمحلات والمكاتب والمستودعات في كل أحياء بريدة. نساعدك في اختيار عدد الكاميرات المناسب، ونثبتها بحيث تغطي المداخل والساحات والمواقف وأماكن البضاعة، مع تمديد مرتب للكابلات على الجدران والأسقف.",
      "كل نظام يشمل ضبط DVR/NVR بالتخزين المناسب، وكاميرات رؤية ليلية لتسجيل واضح بعد الظلام، ومشاهدة الكاميرات من الجوال لمتابعة البث المباشر والتسجيلات من أي مكان. نظهر لك النظام يعمل، ونربط الكاميرات بالجوال، ونغيّر كلمة المرور الافتراضية معك قبل أن نغادر. كما تتوفر صيانة كاميرات مراقبة في بريدة إذا توقفت كاميرا عن التسجيل أو أصبحت الصورة مظلمة.",
    ],
    useK: "أين نركب",
    useH: "أنظمة كاميرات لكل نوع عقار.",
    uses: [
      { t: "المنازل والفلل", d: "كاميرات خارجية للمداخل والمواقف والساحات، مع مشاهدة من الجوال لتطمئن على منزلك من أي مكان." },
      { t: "المحلات والمكاتب", d: "كاميرات داخلية وخارجية تغطي الكاشير والمدخل وأماكن البضاعة، بتسجيل ليلًا ونهارًا." },
      { t: "المستودعات والساحات", d: "كاميرات بتغطية واسعة للبوابات ومناطق التحميل والمواقف، مع تخزين مضبوط لمدة الحفظ التي تريدها." },
    ],
    maintK: "الصيانة والدعم",
    maintH: "صيانة كاميرات مراقبة وإصلاح نظام قائم في بريدة.",
    maint: [
      { t: "كاميرا لا تسجل", d: "نفحص الكاميرا والكابلات والكهرباء وجهاز التسجيل، ثم نصلح أو نستبدل القطعة التالفة ونختبر التسجيل من جديد." },
      { t: "صورة مظلمة أو غير واضحة", d: "نصلح أعطال الرؤية الليلية وننظف العدسات ونضبط الزوايا في الموقع لتبقى الصورة واضحة ليلًا ونهارًا." },
      { t: "مشاكل تطبيق الجوال", d: "إذا لم تستطع مشاهدة الكاميرات من الجوال، نعيد توصيل النظام ونضبط المشاهدة من جديد." },
      { t: "إضافة كاميرات جديدة", d: "نوسع النظام الحالي بكاميرات إضافية وتخزين أكبر، بعد الاتفاق على العمل قبل أن نبدأ." },
    ],
    ansK: "إجابات مباشرة",
    ansH: "أسئلة كاميرات المراقبة بإجابات مباشرة.",
    answers: [
      { q: "كم كاميرا يحتاج المنزل؟", a: "أغلب المنازل تبدأ بكاميرات على المدخل الرئيسي والباب الجانبي والحوش والمواقف، وغالبًا يكفيها نظام 4 كاميرات، بينما الفلل الكبيرة والمحلات تحتاج أنظمة 8 أو 16 كاميرا. نمشي في العقار معك ونغطي المداخل والنقاط العمياء دون مبالغة." },
      { q: "هل تعمل الكاميرات في الظلام والغبار؟", a: "نعم. كاميرات الرؤية الليلية تسجل في الظلام بالأشعة تحت الحمراء، والكاميرات الخارجية مصممة لغبار بريدة وحرارتها. نظافة العدسة وضبط الزاوية يحافظان على وضوح الصورة، ونفحصهما في زيارات صيانة كاميرات المراقبة." },
      { q: "كم مدة حفظ التسجيلات؟", a: "مدة حفظ التسجيلات تعتمد على سعة التخزين وعدد الكاميرات ودقة الكاميرات ووضع التسجيل المستمر أو عند الحركة. نضبط جهاز التسجيل لتبقى التسجيلات عادة من أسبوعين إلى أربعة أسابيع حسب احتياجك." },
      { q: "هل يمكن ربط الكاميرات بالجوال؟", a: "نعم. نربط الكاميرات بالجوال للمشاهدة المباشرة والتسجيلات، ونشرح لك استخدام التطبيق، ونغيّر كلمة المرور الافتراضية معك حتى لا يصل إلى النظام إلا حسابك." },
    ],
    areaIntro: "تقدم Buraydah Satellite خدمة تركيب وصيانة كاميرات مراقبة للمنازل والفلل والمحلات والمستودعات في أحياء بريدة. اذكر اسم حيك عند الاتصال أو مراسلتنا على واتساب، وسنؤكد لك موعد الزيارة.",
    ctaH: "تحتاج فني كاميرات مراقبة في بريدة؟",
    ctaP: "اتصل أو راسلنا على واتساب — أرسل صورة المكان الذي تريد تغطيته واحصل على المشورة قبل الزيارة.",
    call: "اتصل الآن",
    whats: "واتساب",
    back: "كل الخدمات",
    other: "تركيب وصيانة الدش",
  },
} as const;

export function CctvPage() {
  const { lang } = useLang();
  const t = c[lang];
  return (
    <main>
      <ServiceHero
        kicker={t.kicker}
        title={t.h1}
        sub={t.sub}
        image="/images/cctv-camera-installation-buraydah.svg"
        imageAlt={t.img1Alt}
        caption={t.img1Cap}
        callLabel={t.call}
        whatsLabel={t.whats}
        whatsHref={whatsappUrl(lang, "cctv")}
        trust={t.heroTrust}
        urgency={t.urgency}
      />

      <Breadcrumbs lang={lang} items={[{ to: "/", label: lang === "ar" ? "الرئيسية" : "Home" }, { to: "/services", label: lang === "ar" ? "الخدمات" : "Services" }, { label: t.h1 }]} />
      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <p className="text-lg leading-relaxed text-muted-foreground text-pretty">{t.intro}</p>
      </section>
      <AnswerBlocks kicker={t.ansK} title={t.ansH} items={t.answers} />


      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <SectionHead kicker={t.incK} title={t.incH} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.inc.map((s, i) => (
            <div key={i} className="rounded-2xl bg-card p-6 ring-1 ring-border transition-transform duration-300 hover:-translate-y-1">
              <span className="font-display text-sm font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-16 sm:px-8">
        <SectionHead kicker={t.detailK} title={t.detailH} />
        {t.detail.map((d, i) => (
          <p key={i} className="mt-5 text-base leading-relaxed text-muted-foreground text-pretty">{d}</p>
        ))}
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <figure>
          <img src="/images/cctv-mobile-monitoring-buraydah.svg" alt={t.img2Alt} width={1400} height={933} loading="lazy" className="h-auto w-full rounded-2xl object-cover ring-1 ring-border" />
          <figcaption className="mt-3 text-center text-sm text-muted-foreground">{t.img2Cap}</figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <SectionHead kicker={t.useK} title={t.useH} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.uses.map((s, i) => (
            <div key={i} className="rounded-2xl bg-card p-6 ring-1 ring-border transition-transform duration-300 hover:-translate-y-1">
              <span className="font-display text-sm font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <SectionHead kicker={t.maintK} title={t.maintH} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.maint.map((s, i) => (
            <div key={i} className="rounded-2xl bg-card p-6 ring-1 ring-border transition-transform duration-300 hover:-translate-y-1">
              <span className="font-display text-sm font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaStrip title={t.midCta} callLabel={t.call} whatsLabel={t.whats} whatsHref={whatsappUrl(lang, "cctv")} />

      <section className="bg-ink text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">{t.procK}</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">{t.procH}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.map((s, i) => (
              <div key={i} className="rounded-2xl bg-primary-foreground/5 p-6 ring-1 ring-primary-foreground/10">
                <span className="font-display text-sm font-bold text-mint">{`0${i + 1}`}</span>
                <h3 className="mt-3 font-display text-lg font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-primary-foreground/60 text-pretty">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AreasSection lang={lang} kicker={t.areaK} title={t.areaH} intro={t.areaIntro} />
      <GuidesSection lang={lang} service="cctv" />

      <section className="bg-ink/5">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
          <SectionHead kicker={t.faqK} title={t.faqH} />
          <div className="mt-8 space-y-3">
            {t.faqs.map((f, i) => (
              <details key={i} className="group rounded-2xl bg-card p-5 ring-1 ring-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-semibold">
                  {f.q}
                  <span className="text-teal transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground text-pretty">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="rounded-2xl bg-ink px-6 py-12 text-center text-primary-foreground sm:px-12">
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">{t.ctaH}</h2>
          <p className="mx-auto mt-3 max-w-xl text-primary-foreground/70">{t.ctaP}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={PHONE_TEL} className="inline-flex items-center gap-2 rounded-full bg-mint px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-primary-foreground">
              {t.call}
              <span dir="ltr" className="font-body">{PHONE}</span>
            </a>
            <a href={whatsappUrl(lang, "cctv")} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-primary-foreground/10 px-6 py-3 text-sm font-semibold ring-1 ring-primary-foreground/20 transition-colors hover:bg-primary-foreground/20">
              {t.whats}
            </a>
          </div>
          <div>
            <Link to={localizedPath("/services", lang) as never} className="mt-6 inline-block text-sm text-mint hover:underline">{t.back} →</Link>
            <Link to={localizedPath("/dish-installation", lang) as never} className="mt-6 ms-5 inline-block text-sm text-mint hover:underline">{t.other} →</Link>
            <Link to={"/guides/choosing-cctv-cameras" as never} className="mt-6 ms-5 inline-block text-sm text-mint hover:underline">{lang === "ar" ? "كيف تختار كاميرات مراقبة لمنزلك في بريدة" : "Choosing CCTV cameras guide"} →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
