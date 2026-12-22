import { createFileRoute, Link } from "@tanstack/react-router";
import { ServiceHero, CtaStrip, SectionHead, AreasSection, GuidesSection, Breadcrumbs, AnswerBlocks, PHONE, PHONE_TEL, localizedPath, useLang, whatsappUrl, type Lang } from "@/components/site";
import { pageHead, serviceFaqScripts } from "@/lib/seo";

export const Route = createFileRoute("/dish-installation")({
  head: () => dishHead("ar"),
  component: DishPage,
});

export function dishHead(lang: Lang) {
  return pageHead(
    lang,
    "/dish-installation",
    {
      title: "Satellite Dish Installation & Repair in Buraydah | Dish Technician",
      description:
        "Satellite dish installation, dish repair, signal alignment and receiver programming in Buraydah. Same-day visits daily 8am-10pm, price confirmed before work. Call +966 56 812 2512.",
      keywords:
        "satellite dish installation Buraydah, dish repair Buraydah, dish technician Buraydah, receiver programming Buraydah, signal alignment Buraydah",
      image: "/images/dish-installation-buraydah.svg",
    },
    {
      title: "فني دش بريدة | تركيب دش وستلايت ووزن الصحن وبرمجة الرسيفر",
      description:
        "فني دش في بريدة لتركيب الدش والستلايت ووزن الصحن وضبط إشارة الدش وتركيب رأس الدش وبرمجة الرسيفر وتنزيل القنوات على نايل سات وعرب سات بدر وهوتبيرد. زيارة في نفس اليوم 8 صباحًا – 10 مساءً. اتصل +966 56 812 2512.",
      keywords:
        "فني دش بريدة, تركيب دش بريدة, صيانة دش بريدة, وزن الصحن, ضبط وزنية الصحن, تركيب رأس الدش, برمجة رسيفر بريدة, تنزيل القنوات, تركيب ستلايت بريدة",
      image: "/images/dish-installation-buraydah.svg",
    },
    serviceFaqScripts({
      lang,
      path: "/dish-installation",
      serviceName: lang === "ar" ? "تركيب وصيانة الدش في بريدة" : "Satellite dish installation and repair in Buraydah",
      serviceType: lang === "ar" ? "تركيب دش وستلايت" : "Satellite dish installation",
      description:
        lang === "ar"
          ? "تركيب الدش والستلايت وصيانة الدش وضبط إشارة الدش وبرمجة الرسيفر في بريدة، مع زيارة في نفس اليوم من 8 صباحًا حتى 10 مساءً."
          : "Satellite dish installation, repair, signal alignment and receiver programming in Buraydah, with same-day visits daily 8am-10pm.",
      image: "/images/dish-installation-buraydah.svg",
      faqs: c[lang].faqs,
      breadcrumb: [{ name: "الرئيسية", path: "/" }, { name: "الخدمات", path: "/services" }, { name: "تركيب وصيانة الدش في بريدة", path: "/dish-installation" }],
    }),
  );
}

const c = {
  en: {
    kicker: "Dish & receiver installation",
    h1: "Satellite dish & receiver installation in Buraydah",
    sub: "Weak signal or a picture that keeps freezing? We fix it today in Buraydah — dish installation, repair, dish alignment (wazn al-sahn) and receiver programming. Same-day visits, daily 8am-10pm.",
    urgency: "Send a photo of the problem on WhatsApp and get instant guidance and the right solution before the visit.",
    midCta: "Signal still weak? Get it fixed today in Buraydah.",
    heroTrust: ["Same-day visits", "Daily 8am – 10pm", "Price confirmed before work"],
    intro:
      "Whether you need a brand-new satellite dish on a new home, receiver programming with your favourite channels, dish repair, or signal alignment after the wind moved your dish — our Buraydah dish technicians handle it the same day. We align Nilesat, Arabsat Badr and Hotbird, replace worn LNBs, extend the dish feed to several rooms, and keep cabling tidy.",
    incK: "What's included",
    incH: "Everything a proper dish job needs.",
    inc: [
      { t: "New dish installation", d: "Supply and mount the dish on your roof, wall or balcony with secure, storm-ready fixing." },
      { t: "Receiver setup & programming", d: "Receivers and decoders configured with channel lists, favourites and language settings." },
      { t: "Signal alignment & tuning", d: "Precise calibration to Arabsat, Nilesat, Hotbird and other satellites — no flicker, no dropouts." },
      { t: "LNB & cable replacement", d: "Worn LNBs and damaged cables replaced with quality parts and neat wall routing." },
      { t: "Multi-TV systems", d: "One dish feeding several TVs in villas, buildings and shops." },
      { t: "Storm & wind repair", d: "Dishes knocked out of line after weather are re-aligned and re-secured the same day." },
    ],
    procK: "How it works",
    procH: "Four steps to a perfect picture.",
    steps: [
      { t: "Call or WhatsApp", d: "Tell us your dish problem and your district in Buraydah." },
      { t: "Confirm the job", d: "We agree exactly what will be done before any work begins." },
      { t: "Same-day visit", d: "Our technician installs, wires and aligns your dish." },
      { t: "Test together", d: "We test every channel with you before we leave." },
    ],
    areaK: "Areas we cover",
    areaH: "Dish installation across all of Buraydah.",
    faqK: "FAQ",
    faqH: "Common questions",
    faqs: [
      { q: "How long does a dish installation visit take?", a: "Most single-dish installations and alignment visits in Buraydah are finished in the same visit. The exact time depends on mounting, cable length and how many rooms need a feed, and we test every channel with you before leaving." },
      { q: "Can you come today?", a: "Yes. In most parts of Buraydah we reach you the same day when you call between 8am and 10pm." },
      { q: "Which satellites can you set up?", a: "Nilesat, Arabsat Badr and Hotbird — just tell us the channels you want and we align the dish and programme the receiver for them." },
      { q: "Do you also fix receivers?", a: "Yes, we configure and troubleshoot receivers, decoders and TV settings on site, including receiver programming and channel lists." },
      { q: "My dish lost signal. Can you fix it?", a: "Yes. We check the dish alignment, LNB and cables, then re-align the dish and restore the signal, usually in the same visit." },
      { q: "Do you install Nilesat, Arabsat and Hotbird in Buraydah?", a: "Yes. We install and align dishes for Nilesat, Arabsat, Hotbird and other satellites, then programme the receiver with the channels you want." },
      { q: "Can you move my dish to a new home in Buraydah?", a: "Yes. We remove the dish, reinstall it at the new home, re-align the signal and programme the receiver in the same visit." },
      { q: "Why is my picture freezing even though the dish looks fine?", a: "Freezing usually means weak signal, a worn LNB or a damaged cable. Our technician tests the signal strength and replaces faulty parts where needed." },
      { q: "Can one dish feed several rooms or TVs?", a: "Yes. We extend the dish feed to several rooms with a splitter/distributor for multiple screens, so each TV can use its own receiver independently." },
      { q: "Can you sort channels and update frequencies on my receiver?", a: "Yes. Receiver programming includes downloading channels, sorting them into favourites, and updating channel frequencies for Nilesat, Arabsat Badr and Hotbird." },
      { q: "What hours do you work?", a: "We work every day from 8am to 10pm, and same-day visits are available across most of Buraydah." },
    ],
    img1Alt: "Dish technician installing a satellite dish on a villa rooftop in Buraydah",
    img1Cap: "Satellite dish installation in Buraydah — secure rooftop mounting by our dish technician.",
    img2Alt: "Dish technician aligning the LNB and checking signal strength in Buraydah",
    img2Cap: "Signal alignment in Buraydah — precise LNB adjustment for a stable picture.",
    detailK: "Dish services in detail",
    detailH: "Dish installation, satellite setup and dish repair in Buraydah.",
    detail: [
      "Looking for satellite dish installation in Buraydah? Our dish technician installs new dishes for villas, apartments and shops, mounts them securely on roofs, walls or balconies, and routes the cable neatly to your receiver. We set up Nilesat, Arabsat and Hotbird, programme the receiver with your favourite channels, and test every channel with you before we leave.",
      "Already have a dish but the picture keeps freezing? Our dish repair and signal alignment service in Buraydah covers weak signal, signal loss after wind, damaged LNBs and worn cables. We re-align the dish, replace faulty parts where needed, and test the picture with you before leaving. Receiver programming in Buraydah is also available on its own if your channels have disappeared or the receiver was reset.",
      "Buraydah weather is hard on dishes: wind shifts the dish, dust settles on the dish face and LNB, and strong sun cracks the outer cable until the picture breaks up. Our visit checks dish alignment, the LNB head, connectors and cable condition together, then we re-align, clean or replace what is faulty and confirm a stable picture on your channels.",
    ],
    probK: "Common problems",
    probH: "Dish problems we fix the same day.",
    probs: [
      { t: "Signal lost after wind", d: "Strong wind can shift the dish out of alignment. We re-align it, re-secure the mount and restore the signal, usually in the same visit." },
      { t: "Weak or freezing picture", d: "Pixelation and freezing usually mean weak signal, a worn LNB or a damaged cable. We test the signal, find the cause and fix it on site." },
      { t: "Receiver not working", d: "Missing channels, a reset receiver or wrong satellite settings — we reprogramme the receiver and rebuild your channel list." },
      { t: "Dust, heat and sun-cracked cable", d: "Dust on the dish and LNB, plus cable cracked by the sun, slowly weaken the signal until the picture freezes. We clean, test and replace the damaged run." },
    ],
    whyK: "Why choose us",
    whyH: "A Buraydah dish technician you can call any day.",
    why: [
      { t: "Same-day visits", d: "Call between 8am and 10pm, every day, and in most of Buraydah we reach you the same day." },
      { t: "Tested before we leave", d: "We check signal strength and test your channels with you before completing the visit." },
      { t: "Open daily 8am-10pm", d: "Call or WhatsApp any day of the week for a same-day visit." },
      { t: "One call for dish & CCTV", d: "Dish, receiver and CCTV camera work from the same local team — call +966 56 812 2512." },
    ],
    ansK: "Direct answers",
    ansH: "Dish questions, answered directly.",
    answers: [
      { q: "How long does a dish installation visit take?", a: "Most single-dish installations, alignment (wazn al-sahn) and receiver programming visits in Buraydah finish in the same visit. Time depends on the mounting point, cable length and number of rooms, and we test your channels with you before leaving." },
      { q: "Why does the picture freeze or break up?", a: "Freezing usually means weak signal: wind has shifted the dish, dust covers the dish face or LNB, the LNB is worn, or the outdoor cable has cracked in the sun. We measure signal strength, find which part is at fault, and fix it on site." },
      { q: "Which satellites do you install in Buraydah?", a: "We install and align dishes for Nilesat, Arabsat Badr and Hotbird, then download and sort the channels you want on the receiver, including favourites and updated frequencies." },
      { q: "Can you move my dish when I move house?", a: "Yes. We remove the dish from the old home, reinstall and re-align it at the new home in Buraydah, extend the cable to your rooms if needed, and programme the receiver in the same visit." },
    ],
    areaIntro: "Buraydah Satellite provides dish installation, dish repair, signal alignment and receiver programming across Buraydah. Tell us your district when you call or WhatsApp, and we will confirm the same-day visit time.",
    ctaH: "Need a dish technician in Buraydah today?",
    ctaP: "Call or WhatsApp us — send a photo of the problem and get guidance before the visit.",
    call: "Call now",
    whats: "WhatsApp",
    back: "All services",
    other: "CCTV camera installation",
  },
  ar: {
    kicker: "تركيب دش وستلايت",
    h1: "فني دش بريدة — تركيب وصيانة الدش",
    sub: "إشارة ضعيفة أو صورة تتقطع؟ نصلحها اليوم في بريدة — تركيب دش وستلايت ووزن الصحن وضبط إشارة الدش وبرمجة الرسيفر وتنزيل القنوات، والسعر مؤكد قبل العمل.",
    urgency: "أرسل صورة المشكلة على الواتساب واحصل على الحل والمشورة فورًا قبل الزيارة.",
    midCta: "الإشارة ما زالت ضعيفة؟ أصلحها اليوم في بريدة.",
    heroTrust: ["زيارة في نفس اليوم", "يوميًا 8 صباحًا – 10 مساءً", "السعر مؤكد قبل العمل"],
    intro:
      "إذا كنت تحتاج تركيب دش جديد لمنزل جديد، أو برمجة رسيفر بقنواتك المفضلة، أو صيانة دش فقد الإشارة بعد الرياح والغبار، ففني الدش لدينا في بريدة يصلك في نفس اليوم. نضبط وزنية الصحن على نايل سات وعرب سات بدر وهوتبيرد، ونركب رأس الدش ونبدل المحول LNB عند الحاجة، مع تمديد مرتب ونظيف.",
    incK: "ماذا يشمل العمل",
    incH: "كل ما تحتاجه خدمة الدش والستلايت.",
    inc: [
      { t: "تركيب دش جديد", d: "توريد وتركيب الدش على السطح أو الجدار أو الشرفة بتثبيت قوي يتحمل الرياح." },
      { t: "برمجة الرسيفر وتنزيل القنوات", d: "برمجة الرسيفر وتنزيل وترتيب القنوات والمفضلة وتحديث الترددات على نايل سات وعرب سات بدر وهوتبيرد." },
      { t: "وزن الصحن وضبط إشارة الدش", d: "وزن الصحن وضبط وزنية الصحن بدقة على نايل سات وعرب سات بدر وهوتبيرد — صورة ثابتة بدون تقطيع أو انقطاع." },
      { t: "تركيب رأس الدش وتبديل المحول LNB", d: "تركيب رأس الدش وتبديل المحول LNB المستهلك والكيبل المتشقق من الشمس، مع تمديد مرتب." },
      { t: "تمديد دش لعدة غرف", d: "تمديد دش لعدة غرف بموزع لعدة شاشات في الفلل والشقق والمحلات، بحيث تعمل كل شاشة بشكل مستقل." },
      { t: "فك ونقل الدش لبيت جديد", d: "فك الدش ونقله عند الانتقال لبيت جديد، ثم إعادة تركيبه ووزن الصحن وبرمجة الرسيفر في نفس الزيارة." },
    ],
    procK: "كيف نعمل",
    procH: "أربع خطوات لصورة مثالية.",
    steps: [
      { t: "اتصل أو واتساب", d: "أخبرنا بمشكلة الدش وحيك في بريدة." },
      { t: "تأكيد العمل", d: "نتفق على العمل المطلوب بالضبط قبل أن نبدأ." },
      { t: "زيارة في نفس اليوم", d: "يقوم فني الدش بالتركيب والتوصيل وضبط الإشارة." },
      { t: "فحص معك", d: "نفحص كل القنوات معك قبل أن نغادر." },
    ],
    areaK: "مناطق الخدمة",
    areaH: "تركيب وصيانة الدش في كل أحياء بريدة.",
    faqK: "الأسئلة الشائعة",
    faqH: "أسئلة متكررة",
    faqs: [
      { q: "كم تستغرق زيارة تركيب الدش في بريدة؟", a: "معظم زيارات تركيب دش واحد أو وزن الصحن في بريدة تنتهي في نفس الزيارة. الوقت يعتمد على مكان التثبيت وطول الكيبل وعدد الغرف، ونختبر كل القنوات معك قبل أن نغادر." },
      { q: "هل يمكنكم الحضور اليوم؟", a: "نعم. في معظم أحياء بريدة نصل إليك في نفس اليوم عند الاتصال من 8 صباحًا حتى 10 مساءً." },
      { q: "ما الأقمار التي تضبطونها؟", a: "نايل سات وعرب سات بدر وهوتبيرد — أخبرنا بالقنوات التي تريدها ونضبط الصحن ونبرمج الرسيفر عليها." },
      { q: "هل تصلحون الرسيفرات أيضًا؟", a: "نعم، نقوم ببرمجة الرسيفر وضبط القنوات وإعدادات التلفاز في الموقع." },
      { q: "الدش لا توجد فيه إشارة، هل تصلحونه؟", a: "نعم. نفحص اتجاه الدش والمحول والكابلات، ثم نعيد ضبط إشارة الدش ونستعيد الصورة، غالبًا في نفس الزيارة." },
      { q: "هل تركبون نايل سات وعرب سات وهوتبيرد في بريدة؟", a: "نعم. نركب ونضبط الدش على نايل سات وعرب سات وهوتبيرد وأقمار أخرى، ثم نبرمج الرسيفر بالقنوات التي تريدها." },
      { q: "هل يمكن نقل الدش إلى منزل جديد في بريدة؟", a: "نعم. نفك الدش ونركبه في المنزل الجديد ونضبط الإشارة ونبرمج الرسيفر في نفس الزيارة." },
      { q: "لماذا تقطع الصورة مع أن الدش يبدو سليمًا؟", a: "التقطيع غالبًا سببه ضعف الإشارة أو محول مستهلك أو كابل تالف. يفحص فني الدش قوة الإشارة ويستبدل القطع التالفة عند الحاجة." },
      { q: "هل يمكن تمديد الدش لعدة غرف أو شاشات؟", a: "نعم. نمدد الدش لعدة غرف بموزع لعدة شاشات، بحيث يعمل كل تلفاز برسيفر مستقل دون أن يؤثر على بقية الغرف." },
      { q: "هل ترتبون القنوات وتحدثون الترددات في الرسيفر؟", a: "نعم. برمجة الرسيفر تشمل تنزيل القنوات وترتيبها في المفضلة وتحديث ترددات القنوات على نايل سات وعرب سات بدر وهوتبيرد." },
      { q: "ما هي أوقات عملكم؟", a: "نعمل كل يوم من 8 صباحًا حتى 10 مساءً، والزيارة في نفس اليوم متاحة في معظم أحياء بريدة." },
    ],
    img1Alt: "فني دش بريدة يركب صحن دش وستلايت على سطح فيلا في بريدة",
    img1Cap: "تركيب دش بريدة — تثبيت آمن على السطح بواسطة فني دش متخصص.",
    img2Alt: "وزن الصحن وضبط رأس الدش والمحول LNB وقياس قوة إشارة الدش في بريدة",
    img2Cap: "ضبط إشارة الدش في بريدة — معايرة دقيقة للمحول لصورة ثابتة بدون تقطيع.",
    detailK: "خدمات الدش بالتفصيل",
    detailH: "تركيب دش وستلايت وصيانة دش في بريدة.",
    detail: [
      "تبحث عن تركيب دش بريدة أو فني دش بريدة يصلك اليوم؟ نركب صحون الدش الجديدة للفلل والشقق والمحلات، ونثبتها بإحكام على السطح أو الجدار أو الشرفة، مع تمديد مرتب للكابل حتى الرسيفر. نضبط تركيب نايل سات وعرب سات وهوتبيرد، ونبرمج الرسيفر بقنواتك المفضلة، ونختبر كل القنوات معك قبل أن نغادر.",
      "عندك دش لكن الصورة تقطع أو الإشارة ضعيفة؟ خدمة صيانة دش بريدة وضبط إشارة الدش لدينا تشمل فقدان الإشارة بعد الرياح، وضعف الإشارة، وتلف المحول أو الكابلات. نعيد ضبط اتجاه الدش، ونستبدل القطع التالفة عند الحاجة، ونختبر الصورة معك قبل أن نغادر. كما تتوفر برمجة رسيفر بريدة كخدمة مستقلة إذا اختفت القنوات أو تمت إعادة ضبط الرسيفر.",
      "طقس بريدة قاسٍ على الدش: الرياح تحرك الصحن عن وزنيته، والغبار يتراكم على وجه الصحن ورأس الدش، والشمس القوية تشقق الكيبل الخارجي حتى تبدأ الصورة بالتقطيع. في الزيارة نفحص وزن الصحن والمحول LNB والوصلات وحالة الكيبل معًا، ثم نعيد الضبط أو ننظف أو نستبدل التالف ونؤكد ثبات الصورة على قنواتك.",
    ],
    probK: "مشاكل شائعة",
    probH: "مشاكل دش نصلحها في نفس اليوم.",
    probs: [
      { t: "فقدان الإشارة بعد الرياح", d: "الرياح القوية قد تحرك الدش عن اتجاهه الصحيح. نعيد ضبط إشارة الدش ونثبته من جديد ونعيد الصورة، غالبًا في نفس الزيارة." },
      { t: "صورة ضعيفة أو تقطيع", d: "التقطيع وتجمد الصورة غالبًا سببه ضعف الإشارة أو محول مستهلك أو كابل تالف. نفحص الإشارة ونحدد السبب ونصلحه في الموقع." },
      { t: "الرسيفر لا يعمل", d: "قنوات مفقودة أو رسيفر أعيد ضبطه أو إعدادات قمر خاطئة — نعيد برمجة الرسيفر ونرتب قائمة القنوات من جديد." },
      { t: "الغبار والكيبل المتشقق من الشمس", d: "الغبار على الصحن ورأس الدش والكيبل المتشقق من الشمس يضعفان الإشارة تدريجيًا حتى تقطع الصورة. ننظف ونفحص ونستبدل الجزء التالف." },
    ],
    whyK: "لماذا تختارنا",
    whyH: "فني دش في بريدة تتصل به في أي يوم.",
    why: [
      { t: "زيارة في نفس اليوم", d: "اتصل من 8 صباحًا حتى 10 مساءً كل يوم، وفي معظم أحياء بريدة نصلك في نفس اليوم." },
      { t: "فحص قبل المغادرة", d: "نقيس قوة الإشارة ونختبر قنواتك معك قبل إتمام الزيارة." },
      { t: "مفتوح يوميًا 8 صباحًا – 10 مساءً", d: "اتصل أو راسلنا واتساب في أي يوم لزيارة في نفس اليوم." },
      { t: "دش وكاميرات من فريق واحد", d: "تركيب الدش والرسيفر وكاميرات المراقبة من نفس الفريق المحلي — اتصل +966 56 812 2512." },
    ],
    ansK: "إجابات مباشرة",
    ansH: "أسئلة الدش بإجابات مباشرة.",
    answers: [
      { q: "كم تستغرق زيارة تركيب الدش؟", a: "معظم زيارات تركيب دش واحد أو وزن الصحن أو برمجة الرسيفر في بريدة تنتهي في نفس الزيارة. الوقت يعتمد على مكان التثبيت وطول الكيبل وعدد الغرف المطلوب تمديدها، ونختبر قنواتك معك قبل أن نغادر المكان." },
      { q: "ليش تقطع صورة الدش؟", a: "تقطيع الصورة غالبًا سببه ضعف الإشارة: الرياح حرّكت الصحن عن وزنيته، أو الغبار تراكم على وجه الصحن ورأس الدش، أو المحول LNB مستهلك، أو الكيبل الخارجي متشقق من الشمس. نقيس قوة الإشارة ونحدد الجزء التالف ونصلحه في الموقع." },
      { q: "ما الأقمار التي تركبونها في بريدة؟", a: "نركب ونضبط الدش على نايل سات وعرب سات بدر وهوتبيرد، ثم ننزل القنوات التي تريدها على الرسيفر ونرتبها في المفضلة مع تحديث الترددات عند الحاجة." },
      { q: "هل تنقلون الدش عند الانتقال لبيت جديد؟", a: "نعم. نفك الدش من البيت القديم ونعيد تركيبه ووزن الصحن في البيت الجديد داخل بريدة، ونمدد الكيبل للغرف عند الحاجة، ونبرمج الرسيفر ونختبر القنوات في نفس الزيارة." },
    ],
    areaIntro: "تقدم Buraydah Satellite خدمة تركيب وصيانة الدش ووزن الصحن وبرمجة الرسيفر في أحياء بريدة. اذكر اسم حيك عند الاتصال أو مراسلتنا على واتساب، وسنؤكد لك موعد الزيارة في نفس اليوم.",
    ctaH: "تحتاج فني دش في بريدة اليوم؟",
    ctaP: "اتصل أو راسلنا على واتساب — أرسل صورة المشكلة واحصل على المشورة قبل الزيارة.",
    call: "اتصل الآن",
    whats: "واتساب",
    back: "كل الخدمات",
    other: "تركيب كاميرات المراقبة",
  },
} as const;

export function DishPage() {
  const { lang } = useLang();
  const t = c[lang];
  return (
    <main>
      <ServiceHero
        kicker={t.kicker}
        title={t.h1}
        sub={t.sub}
        image="/images/dish-installation-buraydah.svg"
        imageAlt={t.img1Alt}
        caption={t.img1Cap}
        callLabel={t.call}
        whatsLabel={t.whats}
        whatsHref={whatsappUrl(lang, "dish")}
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
          <img src="/images/dish-signal-alignment-buraydah.svg" alt={t.img2Alt} width={1400} height={933} loading="lazy" className="h-auto w-full rounded-2xl object-cover ring-1 ring-border" />
          <figcaption className="mt-3 text-center text-sm text-muted-foreground">{t.img2Cap}</figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <SectionHead kicker={t.probK} title={t.probH} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.probs.map((s, i) => (
            <div key={i} className="rounded-2xl bg-card p-6 ring-1 ring-border transition-transform duration-300 hover:-translate-y-1">
              <span className="font-display text-sm font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaStrip title={t.midCta} callLabel={t.call} whatsLabel={t.whats} whatsHref={whatsappUrl(lang, "dish")} />

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <SectionHead kicker={t.whyK} title={t.whyH} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.why.map((s, i) => (
            <div key={i} className="rounded-2xl bg-card p-6 ring-1 ring-border transition-transform duration-300 hover:-translate-y-1">
              <span className="font-display text-sm font-bold text-teal">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground text-pretty">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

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
      <GuidesSection lang={lang} service="dish" />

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
            <a href={whatsappUrl(lang, "dish")} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full bg-primary-foreground/10 px-6 py-3 text-sm font-semibold ring-1 ring-primary-foreground/20 transition-colors hover:bg-primary-foreground/20">
              {t.whats}
            </a>
          </div>
          <div>
            <Link to={localizedPath("/services", lang) as never} className="mt-6 inline-block text-sm text-mint hover:underline">{t.back} →</Link>
            <Link to={localizedPath("/cctv-installation", lang) as never} className="mt-6 ms-5 inline-block text-sm text-mint hover:underline">{t.other} →</Link>
            <Link to={"/guides/dish-signal-problems" as never} className="mt-6 ms-5 inline-block text-sm text-mint hover:underline">{lang === "ar" ? "أسباب ضعف إشارة الدش وتقطيع الصورة" : "Dish signal problems guide"} →</Link>
            <Link to={"/guides/receiver-programming" as never} className="mt-6 ms-5 inline-block text-sm text-mint hover:underline">{lang === "ar" ? "برمجة الرسيفر وتنزيل القنوات" : "Receiver programming guide"} →</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
