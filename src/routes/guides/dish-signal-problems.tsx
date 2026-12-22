import { createFileRoute } from "@tanstack/react-router";
import { GuidePage, type GuideContent } from "@/components/guide";
import type { Lang } from "@/components/site";
import { guideScripts, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/guides/dish-signal-problems")({
  head: () =>
    pageHead(
      "ar",
      "/guides/dish-signal-problems",
      {
        title: "Weak Dish Signal & Freezing Picture in Buraydah | Guide",
        description:
          "Why dish signal weakens and the picture freezes in Buraydah: wind, dust, heat, sun-cracked cable, LNB and alignment. Safe checks and when to call a dish technician.",
        image: "/images/dish-signal-alignment-buraydah.svg",
      },
      {
        title: "أسباب ضعف إشارة الدش وتقطيع الصورة في بريدة | دليل",
        description:
          "ليش تقطع صورة الدش وتضعف الإشارة في بريدة؟ الرياح والغبار والكيبل المتشقق من الشمس والمحول LNB ووزن الصحن. فحوصات آمنة ومتى تتصل بفني دش بريدة.",
        keywords: "ضعف إشارة الدش, تقطيع صورة الدش, وزن الصحن, ضبط إشارة الدش بريدة, صيانة دش بريدة",
        image: "/images/dish-signal-alignment-buraydah.svg",
      },
      guideScripts({
        path: "/guides/dish-signal-problems",
        title: content.ar.title,
        description: content.ar.direct,
        image: "/images/dish-signal-alignment-buraydah.svg",
        faqs: content.ar.faqs,
        breadcrumb: [
          { name: "الرئيسية", path: "/" },
          { name: "الخدمات", path: "/services" },
          { name: content.ar.title, path: "/guides/dish-signal-problems" },
        ],
      }),
    ),
  component: () => <GuidePage content={content} service="dish" />,
});

const content: Record<Lang, GuideContent> = {
  ar: {
    kicker: "دليل الدش · بريدة",
    title: "أسباب ضعف إشارة الدش وتقطيع الصورة في بريدة",
    sub: "الرياح والغبار وحرارة الشمس والكيبل المتشقق والمحول ووزن الصحن: كيف تعرف السبب، وما الفحوصات الآمنة، ومتى تحتاج فني دش.",
    directH: "الإجابة المباشرة: ليش تقطع صورة الدش؟",
    direct:
      "تقطيع الصورة وضعف إشارة الدش في بريدة سببه غالبًا واحد من خمسة: الرياح حرّكت الصحن عن وزنيته، أو الغبار تراكم على وجه الصحن ورأس الدش، أو المحول LNB ضعف مع الحرارة والعمر، أو الكيبل الخارجي تشقق من الشمس، أو وصلة مرتخية. الحل يبدأ بقياس قوة الإشارة، ثم إعادة وزن الصحن أو تنظيفه أو تبديل الجزء التالف.",
    sections: [
      {
        h: "الرياح ووزن الصحن: السبب الأول بعد العواصف",
        p: [
          "صحن الدش يحتاج اتجاهًا دقيقًا نحو القمر، وأي حركة بسيطة في القاعدة أو الذراع بعد رياح قوية تضعف الإشارة حتى لو بدا الصحن سليمًا من الأرض. علامة ذلك أن التقطيع بدأ بعد يوم عاصف، أو أن بعض القنوات تعمل وأخرى تختفي.",
          "إعادة وزن الصحن وضبط وزنية الصحن بجهاز قياس الإشارة تعيد الصورة ثابتة، مع شدّ القاعدة والتأكد أن التثبيت يتحمل الرياح القادمة. لا تحاول تحريك الصحن عشوائيًا؛ حركة صغيرة قد تفقدك الإشارة كاملة.",
        ],
      },
      {
        h: "الغبار على وجه الصحن ورأس الدش",
        p: [
          "غبار بريدة يتراكم على وجه الصحن وعلى عدسة رأس الدش (المحول LNB)، فيضعف استقبال الإشارة تدريجيًا، خصوصًا بعد موجات الغبار. إذا كان الصحن في مكان آمن الوصول، يمكن مسح وجهه بقطعة قماش ناعمة جافة دون الضغط على الذراع أو تغيير اتجاهه.",
          "إذا بقي التقطيع بعد التنظيف، فالمشكلة غالبًا ليست الغبار وحده؛ قد يكون المحول نفسه ضعيفًا ويحتاج فحصًا أو تبديلًا.",
        ],
      },
      {
        h: "الكيبل المتشقق من الشمس والوصلات",
        p: [
          "الكيبل الخارجي المعرض لشمس بريدة طوال العام يتشقق غلافه مع الوقت، فيدخل الغبار والرطوبة ويضعف نقل الإشارة حتى تقطع الصورة أو تختفي قنوات معينة. افحص الكيبل بصريًا من مكان آمن: تشققات، أجزاء مكشوفة، أو وصلات مرتخية عند الرسيفر كلها علامات تحتاج معالجة.",
          "تبديل الجزء التالف من الكيبل وإحكام الوصلات يعيد الإشارة، وهو جزء أساسي من صيانة الدش وليس مجرد ضبط للاتجاه.",
        ],
      },
      {
        h: "المحول LNB والحرارة والعمر",
        p: [
          "رأس الدش أو المحول LNB يعمل في حرارة السطح صيفًا وبرودته شتاءً، ومع العمر تضعف حساسيته فتظهر الصورة متقطعة في أوقات معينة أو على ترددات معينة. تركيب رأس الدش وتبديل المحول LNB عند ثبوت ضعفه يعيد قوة الإشارة، خصوصًا إذا كان وزن الصحن والكيبل سليمين.",
        ],
      },
      {
        h: "فحوصات آمنة قبل الاتصال",
        p: ["قبل أن تتصل، جرّب هذه الفحوصات البسيطة دون صعود خطر إلى السطح:"],
        list: [
          "تأكد أن الرسيفر على القمر الصحيح (نايل سات أو عرب سات بدر أو هوتبيرد) وأن القناة لم يتغير ترددها.",
          "افحص وصلة الكيبل خلف الرسيفر وشدّها بلطف، وجرّب إعادة تشغيل الرسيفر.",
          "لاحظ توقيت المشكلة: بعد رياح أو غبار؟ في وقت حرارة معين؟ على قنوات محددة فقط؟ هذه المعلومة تختصر وقت التشخيص.",
          "أرسل صورة المشكلة على الواتساب — صورة الصحن أو شاشة قوة الإشارة — واحصل على المشورة والحل المناسب قبل الزيارة.",
        ],
      },
      {
        h: "متى تتصل بفني دش في بريدة؟",
        p: [
          "اتصل إذا اختفت الإشارة كاملة، أو استمر التقطيع بعد الفحوصات البسيطة، أو كان الصحن في مكان مرتفع أو صعب الوصول، أو احتجت تمديد دش لعدة غرف. فني الدش يقيس الإشارة بجهاز، ويعيد وزن الصحن، ويفحص المحول والكيبل والوصلات في زيارة واحدة، ثم يختبر القنوات معك قبل المغادرة.",
          "نعمل في بريدة يوميًا من 8 صباحًا حتى 10 مساءً، والزيارة في نفس اليوم متاحة في معظم الأحياء.",
        ],
      },
    ],
    stepsK: "كيف تتم الزيارة",
    stepsH: "أربع خطوات لإعادة صورة ثابتة.",
    steps: [
      { t: "اتصل أو واتساب", d: "اشرح المشكلة وأرسل صورة الصحن أو شاشة الإشارة إن أمكن." },
      { t: "قياس الإشارة", d: "نقيس قوة الإشارة ونفحص وزن الصحن والمحول والكيبل والوصلات." },
      { t: "الإصلاح والضبط", d: "نعيد وزن الصحن أو نبدل المحول أو الكيبل التالف حسب السبب." },
      { t: "فحص معك", d: "نختبر قنواتك معك ونتأكد من ثبات الصورة قبل المغادرة." },
    ],
    faqK: "الأسئلة الشائعة",
    faqH: "أسئلة عن ضعف إشارة الدش",
    faqs: [
      { q: "ليش تقطع الصورة بعد الرياح؟", a: "الرياح القوية قد تحرك الصحن أو قاعدته قليلًا عن الاتجاه الصحيح، فيضعف استقبال الإشارة. إعادة وزن الصحن وشدّ التثبيت يعيدان الصورة ثابتة غالبًا في نفس الزيارة." },
      { q: "هل الغبار وحده يسبب تقطيع الصورة؟", a: "نعم، تراكم الغبار على وجه الصحن وعدسة رأس الدش يضعف الإشارة تدريجيًا، خصوصًا بعد موجات الغبار. التنظيف الآمن قد يكفي، وإذا استمر التقطيع نفحص المحول والكيبل ووزن الصحن." },
      { q: "كيف أعرف أن الكيبل تالف؟", a: "علامات تلف الكيبل: تشقق الغلاف الخارجي من الشمس، أجزاء مكشوفة، تقطيع يزداد مع الوقت أو على قنوات معينة. الفحص بجهاز قياس الإشارة يؤكد السبب قبل تبديل أي جزء." },
      { q: "هل أحتاج تبديل المحول LNB أم ضبط الصحن فقط؟", a: "يعتمد على القياس: إذا كان وزن الصحن صحيحًا والإشارة ما زالت ضعيفة، فالمحول غالبًا ضعيف ويحتاج تبديلًا. نفحص الاثنين في الزيارة ولا نبدل إلا ما ثبت تلفه." },
      { q: "كم تستغرق زيارة إصلاح ضعف الإشارة؟", a: "معظم زيارات وزن الصحن وإصلاح تقطيع الصورة في بريدة تنتهي في نفس الزيارة، ونختبر القنوات معك قبل المغادرة. نعمل يوميًا من 8 صباحًا حتى 10 مساءً." },
    ],
    relatedH: "خدمات وأدلة ذات صلة",
    related: [
      { to: "/dish-installation", label: "تركيب وصيانة الدش ووزن الصحن في بريدة" },
      { to: "/guides/receiver-programming", label: "برمجة الرسيفر وتنزيل القنوات وترتيبها" },
      { to: "/services", label: "كل خدمات الدش وكاميرات المراقبة في بريدة" },
    ],
    ctaH: "الصورة ما زالت تقطع؟ احجز زيارة فني دش في بريدة اليوم.",
    call: "اتصل الآن",
    whats: "واتساب",
  },
  en: {
    kicker: "Dish guide · Buraydah",
    title: "Why your dish signal is weak or the picture freezes in Buraydah",
    sub: "Wind, dust, heat, sun-cracked cable, LNB faults and dish alignment: how to spot the cause, safe checks, and when to call a dish technician.",
    directH: "Direct answer: why does the picture freeze?",
    direct:
      "A freezing picture and weak dish signal in Buraydah usually come from one of five causes: wind has shifted the dish out of alignment, dust covers the dish face or LNB, the LNB has weakened with heat and age, the outdoor cable has cracked in the sun, or a connector is loose. The fix starts with measuring signal strength, then re-aligning, cleaning or replacing the faulty part.",
    sections: [
      {
        h: "Wind and dish alignment after storms",
        p: [
          "A dish needs precise aim at the satellite, and a small movement in the mount or arm after strong wind weakens the signal even if the dish looks fine from the ground. A clue is freezing that started after a windy day, or some channels working while others vanish.",
          "Re-aligning the dish with a signal meter restores a stable picture, and the mount is tightened for the next storm. Avoid moving the dish at random; a small shift can lose the signal completely.",
        ],
      },
      {
        h: "Dust on the dish face and LNB",
        p: [
          "Buraydah dust settles on the dish face and the LNB lens, gradually weakening reception, especially after dust waves. If the dish is safely reachable, wipe the face with a soft dry cloth without pushing the arm or changing its direction.",
          "If freezing continues after cleaning, dust is probably not the only problem; the LNB itself may be weak and need testing or replacement.",
        ],
      },
      {
        h: "Sun-cracked cable and connectors",
        p: [
          "Outdoor cable exposed to Buraydah sun all year cracks over time, letting in dust and moisture until the picture breaks up or certain channels disappear. Check the cable visually from a safe spot: cracks, exposed sections, or loose connectors behind the receiver all need attention.",
          "Replacing the damaged cable run and tightening connectors restores the signal; it is a core part of dish repair, not just alignment.",
        ],
      },
      {
        h: "The LNB, heat and age",
        p: [
          "The LNB works through rooftop summer heat and winter cold, and with age its sensitivity drops, so the picture freezes at certain times or on certain frequencies. Replacing a proven-weak LNB restores signal strength, especially when alignment and cable are sound.",
        ],
      },
      {
        h: "Safe checks before you call",
        p: ["Try these simple checks first, without risky roof access:"],
        list: [
          "Confirm the receiver is on the right satellite (Nilesat, Arabsat Badr or Hotbird) and the channel frequency has not changed.",
          "Check and gently tighten the cable connector behind the receiver, and restart the receiver.",
          "Note when it happens: after wind or dust? At a hot time of day? Only on certain channels? This shortens diagnosis.",
          "Send a photo of the problem on WhatsApp — the dish or the signal-strength screen — and get guidance before the visit.",
        ],
      },
      {
        h: "When to call a dish technician in Buraydah",
        p: [
          "Call if the signal is gone completely, freezing continues after simple checks, the dish is high or hard to reach, or you need the feed extended to several rooms. A technician measures the signal, re-aligns the dish, and checks the LNB, cable and connectors in one visit, then tests channels with you.",
          "We work in Buraydah daily from 8am to 10pm, with same-day visits across most districts.",
        ],
      },
    ],
    stepsK: "How the visit works",
    stepsH: "Four steps to a stable picture.",
    steps: [
      { t: "Call or WhatsApp", d: "Describe the problem and send a photo of the dish or signal screen if you can." },
      { t: "Measure the signal", d: "We measure signal strength and check alignment, LNB, cable and connectors." },
      { t: "Repair and align", d: "We re-align the dish or replace the faulty LNB or cable, depending on the cause." },
      { t: "Test together", d: "We test your channels with you and confirm a stable picture before leaving." },
    ],
    faqK: "FAQ",
    faqH: "Weak dish signal questions",
    faqs: [
      { q: "Why does the picture freeze after wind?", a: "Strong wind can shift the dish or its mount slightly off aim, weakening reception. Re-aligning the dish and tightening the mount usually restores a stable picture in the same visit." },
      { q: "Can dust alone cause freezing?", a: "Yes, dust on the dish face and LNB lens weakens the signal gradually, especially after dust waves. Safe cleaning may be enough; if freezing continues we check the LNB, cable and alignment." },
      { q: "How do I know the cable is damaged?", a: "Signs include a sun-cracked outer jacket, exposed sections, and freezing that worsens over time or on certain channels. A signal-meter test confirms the cause before replacing anything." },
      { q: "Do I need a new LNB or just alignment?", a: "It depends on measurement: if alignment is correct and the signal is still weak, the LNB is usually at fault. We test both during the visit and replace only what is proven faulty." },
      { q: "How long does a weak-signal repair visit take?", a: "Most alignment and freezing-picture visits in Buraydah finish in the same visit, and we test channels with you before leaving. We work daily from 8am to 10pm." },
    ],
    relatedH: "Related services and guides",
    related: [
      { to: "/dish-installation", label: "Dish installation, repair and alignment in Buraydah" },
      { to: "/guides/receiver-programming", label: "Receiver programming: downloading and sorting channels" },
      { to: "/services", label: "All dish and CCTV services in Buraydah" },
    ],
    ctaH: "Picture still freezing? Book a dish technician in Buraydah today.",
    call: "Call now",
    whats: "WhatsApp",
  },
};
