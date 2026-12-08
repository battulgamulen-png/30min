import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "../../page-hero";
import Finder from "../../finder";
import { dict, pageMeta } from "../../i18n";
import { isLang } from "../../langs";
import { Split } from "../../ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/locations">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? pageMeta(lang, dict[lang].meta.locations, "/locations") : {};
}

export default async function Locations({ params }: PageProps<"/[lang]/locations">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang].locations;
  return <main>
    <PageHero n="02" label={t.label} marker={t.marker} title={<Split t={t.title} />} intro={t.intro} />
    <Finder t={t} />
  </main>;
}
