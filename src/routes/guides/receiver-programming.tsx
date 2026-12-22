import { createFileRoute } from "@tanstack/react-router";
import { GuidePage, type GuideContent } from "@/components/guide";
import type { Lang } from "@/components/site";
import { guideScripts, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/guides/receiver-programming")({
  head: () =>
    pageHead(
      "ar",
      "/guides/receiver-programming",
      {
        title: "Receiver Programming & Channel Download in Buraydah | Guide",
        description:
          "How receiver programming works: downloading Nilesat, Arabsat Badr and Hotbird channels, sorting favourites and updating frequencies in Buraydah.",
        image: "/images/dish-installation-buraydah.svg",
      },
      {
        title: "برمجة الرسيفر وتنزيل القنوات وترتيبها في بريدة | دليل",
        description:
          "كيف تتم برمجة الرسيفر وتنزيل وترتيب القنوات على نايل سات وعرب سات بدر وهوتبيرد، وتحديث ترددات القنوات، في بريدة خطوة بخطوة.",
        keywords: "برمجة رسيفر بريدة, تنزيل القنوات, ترتيب القنوات, تحديث الترددات, نايل سات, عرب سات بدر, هوتبيرد",
        image: "/images/dish-installation-buraydah.svg",
      },
      guideScripts({
        path: "/guides/receiver-programming",
        title: content.ar.title,
        description: content.ar.direct,
        image: "/images/dish-installation-buraydah.svg",
        faqs: content.ar.faqs,
        breadcrumb: [
          { name: "الرئيسية", path: "/" },
          { name: "الخدمات", path: "/services" },
          { name: content.ar.title, path: "/guides/receiver-programming" },
        ],
      }),
    ),
  component: () => <GuidePage content={content} service="dish" />,
});

const content: Record<Lang, GuideContent> = {
  ar: {
    kicker: "دليل الرسيفر · بريدة",
    title: "برمجة الرسيفر وتنزيل القنوات وترتيبها",
    sub: "تنزيل قنوات نايل سات وعرب سات بدر وهوتبيرد، وترتيب القنوات والمفضلة، وتحديث الترددات: ما الذي يشمله العمل ومتى تحتاج فنيًا.",
    directH: "الإجابة المباشرة: ماذا تشمل برمجة الرسيفر؟",
    direct:
      "برمجة الرسيفر تشمل ضبط القمر الصحيح (نايل سات أو عرب سات بدر أو هوتبيرد)، وتنزيل القنوات بالبحث الكامل أو بالتردد، وترتيب القنوات في قوائم مفضلة يسهل الوصول إليها، وتحديث ترددات القنوات التي تغيرت، وضبط اللغة والصورة. إذا كانت الإشارة ضعيفة أصلًا، نفحص وزن الصحن والمحول أولًا لأن البرمجة وحدها لا تصلح ضعف الإشارة.",
    sections: [
      {
        h: "قبل البرمجة: تأكد من الإشارة أولًا",
        p: [
          "تنزيل القنوات يحتاج إشارة قوية وثابتة. إذا كان وزن الصحن غير مضبوط أو المحول LNB ضعيفًا أو الكيبل متشققًا من الشمس، ستختفي قنوات أثناء البحث أو تظهر متقطعة مهما أعدت البرمجة. لذلك نبدأ بقياس قوة الإشارة، ونضبط الصحن عند الحاجة، ثم نبرمج الرسيفر.",
        ],
      },
      {
        h: "تنزيل قنوات نايل سات وعرب سات بدر وهوتبيرد",
        p: [
          "لكل قمر إعداداته في الرسيفر: اختيار القمر، وضبط إعدادات رأس الدش، ثم البحث عن القنوات. البحث الكامل ينزل كل القنوات المتاحة على القمر، بينما البحث بتردد معين يضيف قناة أو مجموعة قنوات محددة دون إعادة ترتيب القائمة كلها.",
          "إذا كان عندك أكثر من قمر على نفس الصحن أو أكثر من صحن، نضبط إعدادات كل قمر على حدة حتى تنتقل بين نايل سات وعرب سات بدر وهوتبيرد دون فقدان القنوات.",
        ],
      },
      {
        h: "ترتيب القنوات والمفضلة",
        p: ["بعد التنزيل تكون القائمة طويلة ومختلطة. ترتيب القنوات يجعل الاستخدام اليومي أسهل:"],
        list: [
          "إنشاء قوائم مفضلة: أخبار، رياضة، أطفال، أفلام ومسلسلات، قنوات دينية، حسب ما تشاهده عائلتك.",
          "نقل قنواتك الأكثر مشاهدة إلى بداية القائمة بأرقام ثابتة تعرفها.",
          "حذف القنوات المكررة والميتة التي لم تعد تبث، حتى لا تضيع بينها.",
          "ضبط لغة القوائم والصوت الافتراضية كما تفضل.",
        ],
      },
      {
        h: "تحديث ترددات القنوات",
        p: [
          "القنوات تغيّر تردداتها من وقت لآخر، فتختفي قناة كانت تعمل أو تظهر رسالة لا توجد إشارة على قناة واحدة فقط. تحديث الترددات يعني إدخال التردد الجديد والبحث عنه وإضافة القناة إلى مكانها في المفضلة، دون حذف بقية قنواتك وترتيبك.",
          "إذا اختفت قنوات كثيرة دفعة واحدة، فالمشكلة غالبًا ليست الترددات بل الإشارة أو إعدادات القمر، ونفحص ذلك أولًا.",
        ],
      },
      {
        h: "متى تحتاج فني برمجة رسيفر في بريدة؟",
        p: [
          "اتصل إذا أعيد ضبط الرسيفر واختفت كل القنوات، أو انتقلت لبيت جديد، أو ركّبت دشًا جديدًا، أو لم تنجح محاولات البحث في تنزيل قنواتك. برمجة رسيفر بريدة عندنا تشمل فحص الإشارة ووزن الصحن عند الحاجة، وتنزيل وترتيب القنوات، واختبارها معك قبل المغادرة.",
          "أرسل صورة المشكلة أو شاشة الرسيفر على الواتساب واحصل على المشورة قبل الزيارة. نعمل يوميًا من 8 صباحًا حتى 10 مساءً في بريدة.",
        ],
      },
    ],
    stepsK: "كيف تتم الزيارة",
    stepsH: "أربع خطوات لقنوات مرتبة.",
    steps: [
      { t: "اتصل أو واتساب", d: "أخبرنا بالقمر والقنوات التي تريدها، وأرسل صورة الشاشة إن أمكن." },
      { t: "فحص الإشارة", d: "نقيس قوة الإشارة ونضبط وزن الصحن إذا احتاج الأمر." },
      { t: "تنزيل وترتيب", d: "ننزل القنوات ونرتبها في المفضلة ونحدث الترددات." },
      { t: "فحص معك", d: "نتنقل بين قنواتك معك ونتأكد أنها تعمل قبل المغادرة." },
    ],
    faqK: "الأسئلة الشائعة",
    faqH: "أسئلة عن برمجة الرسيفر",
    faqs: [
      { q: "اختفت قنواتي بعد إعادة ضبط الرسيفر، هل تعود؟", a: "نعم. نعيد ضبط إعدادات القمر (نايل سات أو عرب سات بدر أو هوتبيرد)، وننزل القنوات من جديد، ونرتبها في المفضلة كما تريد، بعد التأكد من قوة الإشارة." },
      { q: "قناة واحدة اختفت وبقية القنوات تعمل، ما السبب؟", a: "غالبًا تغيّر تردد القناة. نحدّث التردد ونبحث عنه ونعيد القناة إلى مكانها في قائمتك دون حذف بقية القنوات أو ترتيبك." },
      { q: "هل يمكن ترتيب القنوات حسب رغبتي؟", a: "نعم. ننشئ قوائم مفضلة (أخبار، رياضة، أطفال وغيرها)، ونضع قنواتك الأكثر مشاهدة في البداية، ونحذف المكرر والميت منها." },
      { q: "هل البرمجة تصلح تقطيع الصورة؟", a: "لا وحدها. إذا كان التقطيع بسبب ضعف الإشارة أو وزن الصحن أو المحول أو الكيبل، نصلح السبب أولًا ثم نبرمج الرسيفر، حتى تبقى الصورة ثابتة." },
      { q: "هل تبرمجون الرسيفر عند الانتقال لبيت جديد؟", a: "نعم، ونفك وننقل الدش ونعيد تركيبه ووزن الصحن في البيت الجديد داخل بريدة، ثم ننزل ونرتب القنوات في نفس الزيارة." },
    ],
    relatedH: "خدمات وأدلة ذات صلة",
    related: [
      { to: "/dish-installation", label: "تركيب وصيانة الدش وبرمجة الرسيفر في بريدة" },
      { to: "/guides/dish-signal-problems", label: "أسباب ضعف إشارة الدش وتقطيع الصورة في بريدة" },
      { to: "/services", label: "كل خدمات الدش وكاميرات المراقبة في بريدة" },
    ],
    ctaH: "تحتاج برمجة رسيفر وتنزيل قنوات في بريدة؟",
    call: "اتصل الآن",
    whats: "واتساب",
  },
  en: {
    kicker: "Receiver guide · Buraydah",
    title: "Receiver programming: downloading and sorting channels",
    sub: "Downloading Nilesat, Arabsat Badr and Hotbird channels, sorting favourites and updating frequencies: what the work includes and when you need a technician.",
    directH: "Direct answer: what does receiver programming include?",
    direct:
      "Receiver programming includes setting the correct satellite (Nilesat, Arabsat Badr or Hotbird), downloading channels by full scan or by frequency, sorting channels into easy favourites lists, updating frequencies that have changed, and setting language and picture options. If the signal itself is weak, we check dish alignment and the LNB first, because programming alone cannot fix weak signal.",
    sections: [
      {
        h: "Before programming: check the signal first",
        p: [
          "Channel downloads need a strong, stable signal. If dish alignment is off, the LNB is weak, or the cable is sun-cracked, channels will be missing or freezing however often you rescan. So we measure signal strength first, align the dish if needed, then programme the receiver.",
        ],
      },
      {
        h: "Downloading Nilesat, Arabsat Badr and Hotbird channels",
        p: [
          "Each satellite has its own receiver settings: satellite selection, LNB settings, then a channel search. A full scan downloads every available channel on that satellite, while a single-frequency search adds one channel or group without rebuilding your whole list.",
          "If you have more than one satellite, we configure each one separately so you can switch between Nilesat, Arabsat Badr and Hotbird without losing channels.",
        ],
      },
      {
        h: "Sorting channels and favourites",
        p: ["After a download the list is long and mixed. Sorting makes daily use easy:"],
        list: [
          "Favourites lists: news, sport, children, films and series, religious channels — whatever your family watches.",
          "Your most-watched channels moved to the front with numbers you know.",
          "Duplicate and dead channels removed so they do not clutter the list.",
          "Menu language and default audio set the way you prefer.",
        ],
      },
      {
        h: "Updating channel frequencies",
        p: [
          "Channels change frequencies from time to time, so a channel that worked disappears or shows no signal while others are fine. Updating means entering the new frequency, searching it, and putting the channel back in your favourites without deleting the rest of your list.",
          "If many channels vanish at once, the cause is usually signal or satellite settings rather than frequencies, and we check that first.",
        ],
      },
      {
        h: "When to call a receiver technician in Buraydah",
        p: [
          "Call if the receiver was reset and all channels are gone, you moved house, a new dish was installed, or your own scans do not bring your channels back. Our receiver programming in Buraydah includes signal checks and alignment if needed, channel download and sorting, and testing with you before leaving.",
          "Send a photo of the problem or the receiver screen on WhatsApp and get guidance before the visit. We work daily 8am-10pm in Buraydah.",
        ],
      },
    ],
    stepsK: "How the visit works",
    stepsH: "Four steps to sorted channels.",
    steps: [
      { t: "Call or WhatsApp", d: "Tell us the satellite and channels you want, and send a screen photo if you can." },
      { t: "Check the signal", d: "We measure signal strength and align the dish if needed." },
      { t: "Download and sort", d: "We download channels, sort favourites and update frequencies." },
      { t: "Test together", d: "We browse your channels with you and confirm they work before leaving." },
    ],
    faqK: "FAQ",
    faqH: "Receiver programming questions",
    faqs: [
      { q: "My channels vanished after a receiver reset. Can they come back?", a: "Yes. We restore the satellite settings (Nilesat, Arabsat Badr or Hotbird), download the channels again and sort your favourites, after confirming signal strength." },
      { q: "One channel disappeared but the rest work. Why?", a: "Its frequency probably changed. We update the frequency, search it and put the channel back in your list without deleting your other channels or sorting." },
      { q: "Can channels be sorted the way I want?", a: "Yes. We create favourites lists (news, sport, children and more), put your most-watched channels first, and remove duplicates and dead channels." },
      { q: "Does programming fix a freezing picture?", a: "Not on its own. If freezing comes from weak signal, alignment, the LNB or cable, we fix that cause first, then programme the receiver so the picture stays stable." },
      { q: "Do you programme the receiver when moving house?", a: "Yes, and we remove, move and reinstall the dish at the new home in Buraydah, re-align it, then download and sort channels in the same visit." },
    ],
    relatedH: "Related services and guides",
    related: [
      { to: "/dish-installation", label: "Dish installation, repair and receiver programming in Buraydah" },
      { to: "/guides/dish-signal-problems", label: "Why your dish signal is weak or the picture freezes" },
      { to: "/services", label: "All dish and CCTV services in Buraydah" },
    ],
    ctaH: "Need receiver programming and channel download in Buraydah?",
    call: "Call now",
    whats: "WhatsApp",
  },
};
