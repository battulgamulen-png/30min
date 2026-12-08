import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Legal from "../../legal";
import { dict, pageMeta } from "../../i18n";
import { isLang } from "../../langs";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? pageMeta(lang, dict[lang].meta.privacy, "/privacy") : {};
}

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return <Legal t={dict[lang].legal} doc={dict[lang].legal.privacy} />;
}
