import { notFound } from "next/navigation";
import Home from "../home";
import { dict } from "../i18n";
import { isLang } from "../langs";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang];
  return <Home lang={lang} t={t.home} brand={t.brand} find={t.cta.find} marker={t.chrome.homeMarker} />;
}
