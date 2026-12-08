import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Legal from "../../legal";
import { dict, pageMeta } from "../../i18n";
import { isLang } from "../../langs";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? pageMeta(lang, dict[lang].meta.terms, "/terms") : {};
}

export default async function Terms({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <Legal t={dict[lang].legal} doc={dict[lang].legal.terms} />;
}
