import type { Metadata } from "next";
import { href, type Lang } from "./langs";

// Every word shown on the site, per language. Mongolian is the source; `en` must have the same shape.
// Two-line headings are [first line, italic second line].

const mn = {
  meta: {
    title: "30 MIN Global Wellness — Бүхний хоорондох таны амралт",
    description: "Ухаалаг амралт, хаана ч байсан. Монголд төрсөн, дэлхийд зориулсан 30 минутын премиум массажны сандлын орон зай.",
    experience: "30 MIN туршлага",
    locations: "Хамгийн ойрын сандлаа ол",
    standard: "Стандарт",
    privacy: "Нууцлалын бодлого",
    terms: "Үйлчилгээний нөхцөл",
  },
  brand: { tagline: "ӨӨРИЙГӨӨ ЦЭНЭГЛЭ.", message: ["БҮХНИЙ ХООРОНДОХ", "ТАНЫ АМРАЛТ."], support: "УХААЛАГ АМРАЛТ. ХААНА Ч БАЙСАН." },
  nav: [["/", "НҮҮР"], ["/experience", "ТУРШЛАГА"], ["/locations", "БАЙРШИЛ"], ["/standard", "СТАНДАРТ"]],
  cta: { find: "САНДАЛ ОЛОХ" },
  chrome: {
    menu: "Цэс нээх/хаах",
    homeMarker: "00 — НҮҮР",
    contactMarker: "— ХОЛБОО",
    contact: "ХОЛБОО БАРИХ",
    social: "СОШИАЛ",
    language: "ХЭЛ",
    address: "Улаанбаатар, Монгол",
    privacy: "Нууцлалын бодлого",
    terms: "Үйлчилгээний нөхцөл",
  },
  home: {
    hero: { lines: ["Илүү сайн", "маргаашийн төлөө"], pre: "— ", post: " минут.", caption: "ПРЕМИУМ МАССАЖ · 30 МИН", badge: "АМАР · СЭРГЭ · ЦЭНЭГЛЭ · АМАР · СЭРГЭ · ЦЭНЭГЛЭ ·", scroll: "ГҮЙЛГЭ" },
    marquee: ["ӨӨРИЙГӨӨ ЦЭНЭГЛЭ", "30 минут", "УХААЛАГ АМРАЛТ", "Хаана ч", "УНШУУЛ · СУУ · АМАР", "Удаашир", "БҮХНИЙ ХООРОНДОХ АМРАЛТ", "Сэргэ"],
    benefits: {
      marker: "01 — АШИГ ТУС",
      title: ["30 минутын", "ашиг тус."],
      items: [["01", "Нойрны чанарыг сайжруулна", "Нойрны эмгэг, тайван бус унтлагыг багасгана."], ["02", "Ядаргаа, сульдлыг намдаана", "Хагас эрүүл (sub-health) байдлын шинж тэмдгийг арилгана."], ["03", "Бичил цусны эргэлтийг идэвхжүүлнэ", "Эд эсийн хүчилтөрөгчийн хангамжийг сайжруулна."], ["04", "Булчингийн өвдөлт, ядаргааг тайлна", "Чангарсан булчинг сулруулж, биеийн хөшингийг арилгана."], ["05", "Сүүн хүчлийг задална", "Цусан дахь сүүн хүчлийг гадагшлуулж, сэргэлтийг хурдасгана."]],
    },
    index: {
      marker: "02 — ХУУДСУУД",
      rows: [["01", "30 MIN туршлага", "Уншуул → Суу → Амар → Сэргэ. Нэг QR, 30 минут.", "/experience"], ["02", "Хамгийн ойрын сандлаа ол", "Байршил, цаг, үнэ, үйлчилгээний төлөв.", "/locations"], ["03", "Стандарт", "Сандал, цэвэрлэгээ, QPay — бүх байршилд нэг стандарт.", "/standard"]],
      ready: "Эхлэхэд бэлэн үү?",
      figcaption: "30 MIN · ХУДАЛДААНЫ ТӨВИЙН КОНЦЕПТ",
      figalt: "30 MIN-ийн худалдааны төв дэх орон зай: массажны сандлууд, ургамал, зөөлөн гэрэл",
    },
  },
  experience: {
    label: "30 MIN ТУРШЛАГА",
    marker: "01 — ТУРШЛАГА",
    title: ["Нэг QR.", "30 минут."],
    intro: "Завгүй өдрийн дундуур таны эрч хүчийг эргүүлэн өгөх жижигхэн, ухаалаг орон зай.",
    groups: [{ n: "01", label: "ЗАМД", title: ["Замд явахдаа,", "амрахдаа."] }, { n: "02", label: "АЖИЛ & ЭМЧИЛГЭЭ", title: ["Ажил дээрээ,", "эмчилгээндээ."] }],
    spaces: [
      { n: "01", title: "АЯЛАЛ", where: "Нисэх буудал · Терминал · Вокзал", image: "/images/space-travel.jpg", text: "Нислэгээ хүлээх хооронд, урт замын өмнө эсвэл дараа. Ачаагаа хажуудаа тавиад 30 минутад бүрэн сэргэ." },
      { n: "02", title: "АМРАЛТ", where: "Худалдааны төв · Амьдралын хэв маяг", image: "/images/space-relax.jpg", text: "Дэлгүүр хэсэх, хоолны дараах завсарлага. Худалдааны төвийн дундах нам гүм, гэрэлтэй орон зай." },
      { n: "03", title: "АЖИЛ", where: "Оффис · Бизнес дүүрэг", image: "/images/space-work.jpg", text: "Уулзалтын хооронд, үдийн цайны дараа. Ажлын өдрийн дундах 30 минут үдээс хойшхи бүтээмжийг эргүүлэн авчирна." },
      { n: "04", title: "ЭМЧИЛГЭЭ", where: "Эмнэлэг · Эрүүл мэндийн төв", image: "/images/space-care.jpg", text: "Үзлэгээ хүлээх, эмчилгээний дараах сэргэлт. Эмнэлэг, эрүүл мэндийн төвийн тайван орчинд." },
    ],
    outro: ["Хамгийн ойрын", "сандлаа ол."],
  },
  locations: {
    label: "ХАМГИЙН ОЙРЫН САНДАЛ",
    marker: "02 — БАЙРШИЛ",
    title: ["Хамгийн ойрын", "сандлаа ол."],
    intro: "Баталгаажсан байршил, ажиллах цаг, үнэ, үйлчилгээний төлөв. Нээлттэй болон удахгүй нээгдэх байршлыг ялгаж харуулна.",
    places: {
      airport: { name: "Чингис хаан олон улсын нисэх буудал", area: "Улаанбаатар · Терминал", type: "АЯЛАЛ" },
      cbd: { name: "Улаанбаатар — CBD", area: "Сүхбаатарын талбай орчим · Оффис", type: "АЖИЛ" },
    } as Record<string, { name: string; area: string; type: string }>,
    status: { open: "Нээлттэй", soon: "Удахгүй", maintenance: "Засвартай" },
    priceSoon: "Үнэ удахгүй",
    directions: "ЗАМЧЛАХ ↗",
  },
  standard: {
    label: "МАНАЙ СТАНДАРТ",
    marker: "03 — СТАНДАРТ",
    title: ["Бүх байршилд", "нэг стандарт."],
    intro: "Сандлын технологи, цэвэрлэгээ, төлбөр — хаана ч суусан адилхан 30 минут.",
    chair: {
      label: "САНДАЛ", marker: "01 — САНДАЛ", title: ["Сандлын", "онцлог."], text: "Дэлхийн стандартын массажны сандал — 10 онцлог, нэг 30 минут.",
      features: [["VOICE", "Дуут заавар"], ["SONIC", "2D Sonic механизм"], ["CHARGE", "Утасгүй цэнэглэгч"], ["SENSOR", "Хамгаалалтын мэдрэгч"], ["KEYS", "Түшлэгийн товчлуур"], ["GRAVITY", "Бүрэн хэвтэх"], ["SPACE", "Тэг зай"], ["CALF", "Шилбэний иллэг"], ["QR", "QR төлбөр"], ["SHIELD", "Нарны бүрхүүл"]],
    },
    cleaning: {
      label: "ЦЭВЭРЛЭГЭЭНИЙ ПРОЦЕСС", marker: "02 — ЦЭВЭРЛЭГЭЭ", title: ["Сандлын", "цэвэрлэгээний процесс."], text: "Хэрэглэгч бүрийн дараа, 3 цаг тутамд — дөрвөн алхамт нэг стандарт.",
      steps: [["1", "Гадаргууг ариутгана", "Хэрэглэгч бүрийн дараа хүрэлцэх гадаргууг аюулгүй цэвэрлэгээний бодисоор ариутгана."], ["2", "Нарийвчилсан цэвэрлэгээ", "Сандлын суудал, түшлэг, гарын түшлэг, хөлийн хэсгийг нэмэлт арчиж цэвэрлэнэ."], ["3", "Бүрэн хатаана", "Цэвэрлэсний дараа сандлыг бүрэн хатааж, шинэ хэрэглэгчид бэлднэ."], ["4", "Чанарын хяналт", "Цэвэр байдал, бүрэн бүтэн байдал, орчны эмх цэгцийг тогтмол шалгаж, тэмдэглэнэ."]],
    },
    pay: {
      label: "ХЯЛБАР ТӨЛБӨР", marker: "03 — ТӨЛБӨР", title: ["Төлбөр —", "нэг QR, 30 секунд."], text: "Апп татах, бүртгүүлэх, карт оруулах шаардлагагүй. QPay-тэй дурын банкны апп хангалттай.",
      steps: [["01", "scan", "Уншуул", "Сандлын дэргэдэх QR кодыг утасныхаа камераар эсвэл банкны аппаар уншуулна."], ["02", "pay", "Төл", "QPay-ээр 30 минутын төлбөрөө баталгаажуулна. Карт, бэлэн мөнгө, бүртгэл шаардлагагүй."], ["03", "start", "Эхэл", "Төлбөр орсон даруйд сандал автоматаар эхэлнэ. Баримт QPay дээр хадгалагдана."]],
      art: { scan: "УНШУУЛЖ ЭХЭЛ", amount: "30 MIN · 30 МИН", pay: "ТӨЛӨХ", pills: ["КАРТ", "АПП", "БҮРТГЭЛ", "БЭЛЭН"], minutes: "МИНУТ", auto: "АВТОМАТ ЭХЛЭЛ" },
    },
  },
  legal: {
    updated: "Сүүлд шинэчилсэн",
    questions: "Асуулт байвал",
    privacy: {
      title: "Нууцлалын бодлого", updated: "2026-10-27",
      sections: [
        ["1. Бид ямар мэдээлэл цуглуулдаг вэ", "Бидэнтэй и-мэйл, утсаар холбогдоход таны холбоо барих мэдээлэл болон мессеж бидэнд ирнэ. Үйлчилгээний цэг дээр QR уншуулж төлбөр төлөхөд төлбөрийн үйлчилгээ үзүүлэгч (QPay) өөрийн нөхцөлийн дагуу гүйлгээний мэдээллийг боловсруулна."],
        ["2. Мэдээллийг хэрхэн ашигладаг вэ", "Бид таны мэдээллийг зөвхөн таны хүсэлтэд хариу өгөх, үйлчилгээ үзүүлэх, сайтын ажиллагааг сайжруулах зорилгоор ашиглана. Гуравдагч этгээдэд зарж, түрээслэхгүй."],
        ["3. Аналитик", "Сайтын ачаалал, хуудасны үзэлт, товчны дарагдсан тоо зэрэг хувь хүнийг тодорхойлохгүй статистикийг цуглуулна. Cookie ашигласан тохиолдолд зөвхөн сайтын ажиллагаанд шаардлагатай хэмжээнд ашиглана."],
        ["4. Хадгалалт ба аюулгүй байдал", "Таны мэдээллийг зорилгод шаардлагатай хугацаанд л хадгалж, зохих техникийн болон зохион байгуулалтын арга хэмжээгээр хамгаална."],
        ["5. Таны эрх", "Та өөрийн мэдээллийг харах, засуулах, устгуулах хүсэлтийг доорх и-мэйлээр илгээж болно."],
      ],
    },
    terms: {
      title: "Үйлчилгээний нөхцөл", updated: "2026-10-27",
      sections: [
        ["1. Үйлчилгээ", "30 MIN нь олон нийтийн болон бизнесийн орон зайд байрлах массажны сандлаар 30 минутын амралтын үйлчилгээ үзүүлнэ. Үйлчилгээг QR код уншуулж, төлбөр төлсний дараа ашиглана."],
        ["2. Төлбөр", "Төлбөрийг QPay-ээр төлнө. Үнийн мэдээлэл байршил бүрийн хуудсанд болон сандлын дэргэд байрлана. Эхэлсэн сессийг цуцлах, буцаан олголт хийх журмыг байршил дээрх зааварт тусгана."],
        ["3. Аюулгүй, зөв хэрэглээ", "Сандлыг зааврын дагуу, бусдад саад болохгүйгээр ашиглана уу. Эрүүл мэндийн онцгой нөхцөлтэй (жирэмсэн, зүрх судасны өвчин, саяхан мэс засал хийлгэсэн г.м.) хэрэглэгч эмчтэйгээ зөвлөлдсөний дараа ашиглахыг зөвлөж байна."],
        ["4. Хариуцлага", "Зааврыг зөрчсөнөөс үүдсэн хохирлыг 30 MIN хариуцахгүй. Тоног төхөөрөмжийн гэмтэл, саатлын талаар холбоо барих хаягаар мэдэгдэнэ үү."],
        ["5. Өөрчлөлт", "Бид энэхүү нөхцөлийг шинэчилж болох бөгөөд шинэчилсэн огноог энэ хуудсанд тусгана."],
      ],
    },
  },
};

const en: typeof mn = {
  meta: {
    title: "30 MIN Global Wellness — Your reset between everything",
    description: "Smart wellness, wherever you are. Premium 30-minute massage chair reset spaces, born in Mongolia and built for the world.",
    experience: "The 30 MIN Experience",
    locations: "Find Your Nearest Chair",
    standard: "Standard",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
  brand: { tagline: "RECHARGE YOURSELF.", message: ["YOUR RESET", "BETWEEN EVERYTHING."], support: "SMART WELLNESS. WHEREVER YOU ARE." },
  nav: [["/", "HOME"], ["/experience", "EXPERIENCE"], ["/locations", "LOCATIONS"], ["/standard", "STANDARD"]],
  cta: { find: "FIND A CHAIR" },
  chrome: {
    menu: "Toggle menu",
    homeMarker: "00 — HOME",
    contactMarker: "— CONTACT",
    contact: "CONTACT",
    social: "SOCIAL",
    language: "LANGUAGE",
    address: "Ulaanbaatar, Mongolia",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
  home: {
    hero: { lines: ["For a better", "tomorrow"], pre: "— ", post: " minutes.", caption: "PREMIUM MASSAGE · 30 MIN", badge: "RELAX · RESET · RECHARGE · RELAX · RESET · RECHARGE ·", scroll: "SCROLL" },
    marquee: ["RECHARGE YOURSELF", "30 minutes", "SMART WELLNESS", "Wherever you are", "SCAN · SIT · RELAX", "Slow down", "YOUR RESET BETWEEN EVERYTHING", "Recharge"],
    benefits: {
      marker: "01 — BENEFITS",
      title: ["What 30 minutes", "does for you."],
      items: [["01", "Better sleep quality", "Reduces sleep disorders and restless nights."], ["02", "Relieves fatigue and weakness", "Eases the symptoms of sub-health conditions."], ["03", "Activates microcirculation", "Improves the oxygen supply to body tissues."], ["04", "Relieves muscle pain and fatigue", "Loosens tight muscles and removes stiffness."], ["05", "Breaks down lactic acid", "Flushes lactic acid from the blood and speeds up recovery."]],
    },
    index: {
      marker: "02 — EXPLORE",
      rows: [["01", "The 30 MIN Experience", "Scan → Sit → Relax → Recharge. One QR, 30 minutes.", "/experience"], ["02", "Find Your Nearest Chair", "Locations, hours, pricing and service status.", "/locations"], ["03", "Standard", "The chair, cleaning and QPay — one standard in every location.", "/standard"]],
      ready: "Ready to start?",
      figcaption: "30 MIN · RETAIL SPACE CONCEPT",
      figalt: "A 30 MIN space inside a shopping mall: massage chairs, plants and soft light",
    },
  },
  experience: {
    label: "THE 30 MIN EXPERIENCE",
    marker: "01 — EXPERIENCE",
    title: ["One QR.", "30 minutes."],
    intro: "A small, smart space that gives you your energy back in the middle of a busy day.",
    groups: [{ n: "01", label: "ON THE MOVE", title: ["On the move,", "at rest."] }, { n: "02", label: "AT WORK & IN CARE", title: ["At work,", "in care."] }],
    spaces: [
      { n: "01", title: "TRAVEL", where: "Airport · Terminal · Station", image: "/images/space-travel.jpg", text: "Between flights, before or after a long journey. Put your bag beside you and fully recharge in 30 minutes." },
      { n: "02", title: "RELAX", where: "Shopping mall · Lifestyle", image: "/images/space-relax.jpg", text: "A break between shops or after a meal. A calm, well-lit space in the middle of the mall." },
      { n: "03", title: "WORK", where: "Office · Business district", image: "/images/space-work.jpg", text: "Between meetings, after lunch. 30 minutes in the middle of the workday brings back your afternoon focus." },
      { n: "04", title: "CARE", where: "Hospital · Wellness center", image: "/images/space-care.jpg", text: "While waiting for an appointment or recovering after treatment. In the calm of a clinic or wellness center." },
    ],
    outro: ["Find your", "nearest chair."],
  },
  locations: {
    label: "FIND YOUR NEAREST CHAIR",
    marker: "02 — LOCATIONS",
    title: ["Find your", "nearest chair."],
    intro: "Verified locations, opening hours, pricing and service status. Open and upcoming locations are shown separately.",
    places: {
      airport: { name: "Chinggis Khaan International Airport", area: "Ulaanbaatar · Terminal", type: "TRAVEL" },
      cbd: { name: "Ulaanbaatar — CBD", area: "Near Sükhbaatar Square · Office", type: "WORK" },
    },
    status: { open: "Open", soon: "Coming soon", maintenance: "Maintenance" },
    priceSoon: "Pricing soon",
    directions: "DIRECTIONS ↗",
  },
  standard: {
    label: "OUR STANDARD",
    marker: "03 — STANDARD",
    title: ["One standard", "in every location."],
    intro: "Chair technology, cleaning and payment — the same 30 minutes wherever you sit.",
    chair: {
      label: "THE CHAIR", marker: "01 — THE CHAIR", title: ["The chair's", "features."], text: "A world-standard massage chair — 10 features, one 30 minutes.",
      features: [["VOICE", "Voice prompts"], ["SONIC", "2D Sonic massage mechanism"], ["CHARGE", "Wireless phone charging"], ["SENSOR", "Anti-occupancy safety sensor"], ["KEYS", "Handrail shortcut keys"], ["GRAVITY", "Full recline"], ["SPACE", "Zero-space design"], ["CALF", "Calf rubbing & scraping"], ["QR", "QR code payment"], ["SHIELD", "Privacy shade shield"]],
    },
    cleaning: {
      label: "OUR CLEANING PROCESS", marker: "02 — CLEANING", title: ["Our chair", "cleaning process."], text: "After every guest and every 3 hours — one four-step standard.",
      steps: [["1", "Surface disinfection", "After every guest, every touch surface is disinfected with a safe cleaning agent."], ["2", "Detailed cleaning", "The seat, backrest, armrests and leg section are wiped down in detail."], ["3", "Full drying", "The chair is dried completely and prepared for the next guest."], ["4", "Quality check", "Cleanliness, condition and the tidiness of the space are checked and logged regularly."]],
    },
    pay: {
      label: "EASY PAYMENT", marker: "03 — EASY PAYMENT", title: ["Payment —", "one QR, 30 seconds."], text: "No app to download, no sign-up, no card to enter. Any banking app with QPay is enough.",
      steps: [["01", "scan", "Scan", "Scan the QR code next to the chair with your phone camera or banking app."], ["02", "pay", "Pay", "Confirm your 30-minute payment via QPay. No card, cash or sign-up needed."], ["03", "start", "Start", "The chair starts automatically once payment is received. Your receipt is saved in QPay."]],
      art: { scan: "SCAN TO START", amount: "30 MIN · 30 MIN", pay: "PAY", pills: ["CARD", "APP", "SIGN-UP", "CASH"], minutes: "MINUTES", auto: "AUTO START" },
    },
  },
  legal: {
    updated: "Last updated",
    questions: "Questions?",
    privacy: {
      title: "Privacy Policy", updated: "2026-10-27",
      sections: [
        ["1. What information we collect", "When you contact us by email or phone, we receive your contact details and your message. When you scan a QR code and pay at a service point, the payment provider (QPay) processes the transaction data under its own terms."],
        ["2. How we use it", "We use your information only to respond to your request, provide the service and improve how the site works. We do not sell or rent it to third parties."],
        ["3. Analytics", "We collect non-identifying statistics such as site traffic, page views and button clicks. Where cookies are used, they are limited to what the site needs to function."],
        ["4. Storage and security", "We keep your information only as long as its purpose requires and protect it with appropriate technical and organisational measures."],
        ["5. Your rights", "You may ask to view, correct or delete your information by writing to the email below."],
      ],
    },
    terms: {
      title: "Terms of Service", updated: "2026-10-27",
      sections: [
        ["1. The service", "30 MIN provides 30-minute relaxation sessions on massage chairs located in public and business spaces. The service is used by scanning a QR code and paying."],
        ["2. Payment", "Payment is made via QPay. Pricing is shown on each location's page and next to the chair. The rules for cancelling a started session and for refunds are set out in the instructions at the location."],
        ["3. Safe and proper use", "Please use the chair as instructed and without disturbing others. Guests with specific health conditions (pregnancy, cardiovascular disease, recent surgery, etc.) are advised to consult a doctor first."],
        ["4. Liability", "30 MIN is not liable for damage resulting from a breach of the instructions. Please report equipment faults or interruptions via the contact details."],
        ["5. Changes", "We may update these terms; the date of the latest update is shown on this page."],
      ],
    },
  },
};

export const dict: Record<Lang, typeof mn> = { mn, en };
export type Dict = typeof mn;

// Title plus hreflang alternates for one page, so search engines pair the two language versions.
export function pageMeta(lang: Lang, title: string, path: string): Metadata {
  return { title, alternates: { canonical: href(lang, path), languages: { mn: href("mn", path), en: href("en", path), "x-default": href("mn", path) } } };
}
