// Business data shown on the site. Fill in the real values here — nothing else needs to change.

export const brand = {
  name: "30 MIN Global Wellness",
  tagline: "RECHARGE YOURSELF.",
  message: "YOUR RESET BETWEEN EVERYTHING.",
  support: "SMART WELLNESS. WHEREVER YOU ARE.",
};

export type LocationStatus = "open" | "soon" | "maintenance";

export const locations = [
  {
    id: "airport",
    name: "Чингис хаан олон улсын нисэх буудал",
    area: "Улаанбаатар · Терминал",
    type: "TRAVEL",
    status: "soon" as LocationStatus, // "open" болгохоос өмнө хаяг, цаг, үнийг баталгаажуул
    price: "", // жишээ: "15 000₮ / 30 мин" — хоосон бол "Үнэ удахгүй" гэж харагдана
    hours: "", // жишээ: "06:00 – 23:00"
    mapQuery: "Chinggis Khaan International Airport",
    image: "/images/space-travel.jpg",
  },
  {
    id: "cbd",
    name: "Улаанбаатар — CBD",
    area: "Сүхбаатарын талбай орчим · Оффис",
    type: "WORK",
    status: "soon" as LocationStatus,
    price: "",
    hours: "",
    mapQuery: "Sukhbaatar Square, Ulaanbaatar",
    image: "/images/space-office.jpg",
  },
];

export const statusLabel: Record<LocationStatus, string> = { open: "Нээлттэй", soon: "Удахгүй", maintenance: "Засвартай" };

export const contact = {
  email: "hello@30min.mn", // TODO: жинхэнэ и-мэйл
  phone: "+976 0000 0000", // TODO: жинхэнэ утас
  address: "Улаанбаатар, Монгол",
  company: "30 MIN Global Wellness", // TODO: хуулийн этгээдийн нэр (ХХК г.м.)
  instagram: "https://instagram.com/", // TODO
  linkedin: "https://linkedin.com/", // TODO
  facebook: "https://facebook.com/", // TODO
};
