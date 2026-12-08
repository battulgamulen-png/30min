// Business data shown on the site. Fill in the real values here — nothing else needs to change.
// Names and labels live in i18n.ts (per language); this file holds the facts that are the same in every language.

export const brand = { name: "30 MIN Global Wellness" };

export type LocationStatus = "open" | "soon" | "maintenance";

export const locations = [
  {
    id: "airport",
    status: "soon" as LocationStatus, // "open" болгохоос өмнө хаяг, цаг, үнийг баталгаажуул
    price: "", // жишээ: "15 000₮ / 30 мин" — хоосон бол "Үнэ удахгүй" гэж харагдана
    hours: "", // жишээ: "06:00 – 23:00"
    mapQuery: "Chinggis Khaan International Airport",
    image: "/images/space-travel.jpg",
  },
  {
    id: "cbd",
    status: "soon" as LocationStatus,
    price: "",
    hours: "",
    mapQuery: "Sukhbaatar Square, Ulaanbaatar",
    image: "/images/space-office.jpg",
  },
];

export const contact = {
  email: "hello@30min.mn", // TODO: жинхэнэ и-мэйл
  phone: "+976 0000 0000", // TODO: жинхэнэ утас
  company: "30 MIN Global Wellness", // TODO: хуулийн этгээдийн нэр (ХХК г.м.)
  instagram: "https://instagram.com/", // TODO
  linkedin: "https://linkedin.com/", // TODO
  facebook: "https://facebook.com/", // TODO
};
