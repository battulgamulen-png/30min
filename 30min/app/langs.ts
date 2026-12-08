// Locale helpers shared by the proxy (edge) and the app. Kept apart from the dictionaries so the proxy stays small.
export const langs = ["mn", "en"] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = "mn";

export const isLang = (s: string | undefined): s is Lang => (langs as readonly string[]).includes(s ?? "");
export const otherLang = (lang: Lang): Lang => (lang === "mn" ? "en" : "mn");

// "/experience" → "/mn/experience"; "/" → "/mn"
export const href = (lang: Lang, path: string) => `/${lang}${path === "/" ? "" : path}`;

// Same page in the other locale: "/mn/experience" → "/en/experience"
export const switchPath = (pathname: string, to: Lang) => href(to, pathname.replace(/^\/(mn|en)(?=\/|$)/, "") || "/");
