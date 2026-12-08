import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "../../page-hero";
import PayArt from "../../pay-art";
import { dict, pageMeta } from "../../i18n";
import { isLang } from "../../langs";
import { Icon, Rule, Split } from "../../ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/standard">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? pageMeta(lang, dict[lang].meta.standard, "/standard") : {};
}

// Cleaning photos: replace clean-1..4.jpg with the high-resolution originals when available.
export default async function Standard({ params }: PageProps<"/[lang]/standard">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang].standard;

  return <main>
    <PageHero n="03" label={t.label} marker={t.marker} title={<Split t={t.title} />} intro={t.intro} />
    <section className="features" data-marker={t.chair.marker}><div className="container">
      <Rule n="01" label={t.chair.label} />
      <div className="features-heading" data-reveal=""><h2><Split t={t.chair.title} /></h2><p>{t.chair.text}</p></div>
      <ul className="features-grid">{t.chair.features.map(([icon, title]) => <li key={icon} data-reveal=""><span className="feature-icon"><Icon name={icon} /></span><span><strong>{title}</strong></span></li>)}</ul>
    </div></section>

    <section className="cleaning" data-marker={t.cleaning.marker}><div className="container">
      <Rule n="02" label={t.cleaning.label} />
      <div className="cleaning-heading" data-reveal=""><h2><Split t={t.cleaning.title} /></h2><p>{t.cleaning.text}</p></div>
      <div className="cleaning-grid">{t.cleaning.steps.map(([n, title, text]) => <article key={n} data-reveal=""><div className="cleaning-image"><Image src={`/images/clean-${n}.jpg`} alt={title} fill sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 300px" /><span>{n}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>

    <section className="pay" data-marker={t.pay.marker}><div className="container">
      <Rule n="03" label={t.pay.label} />
      <div className="pay-heading" data-reveal=""><h2><Split t={t.pay.title} /></h2><p>{t.pay.text}</p></div>
      <div className="pay-grid">{t.pay.steps.map(([n, kind, title, text]) => <article key={n} data-reveal=""><PayArt kind={kind} labels={t.pay.art} /><span className="pay-n">{n} — {title.toUpperCase()}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>
  </main>;
}
