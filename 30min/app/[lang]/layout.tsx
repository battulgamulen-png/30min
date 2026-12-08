import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Chrome from "../chrome";
import { dict } from "../i18n";
import { href, isLang, langs } from "../langs";
import "../globals.css";

// cyrillic-ext is required for the Mongolian letters Ө and Ү.
const display = Cormorant_Garamond({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const sans = Manrope({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-sans",
});

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = dict[lang].meta;
  return {
    metadataBase: new URL("https://30minglobal.com"),
    title: { default: t.title, template: "%s — 30 MIN Global Wellness" },
    description: t.description,
    alternates: { canonical: href(lang, "/"), languages: { mn: "/mn", en: "/en", "x-default": "/mn" } },
    openGraph: { title: "30 MIN Global Wellness", description: t.description, locale: lang === "mn" ? "mn_MN" : "en_US", images: [{ url: "/images/massage-chair-hero.jpg", width: 2400, height: 1350 }] },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang];
  return (
    <html lang={lang} className={`${display.variable} ${sans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Chrome lang={lang} nav={t.nav} t={t.chrome} brand={t.brand}>{children}</Chrome>
        <noscript><style>{"[data-reveal]{opacity:1}"}</style></noscript>
        <Analytics />
      </body>
    </html>
  );
}
