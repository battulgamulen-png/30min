import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "../../page-hero";
import { dict, pageMeta } from "../../i18n";
import { href, isLang } from "../../langs";
import { Cta, Rule, Split } from "../../ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/experience">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? pageMeta(lang, dict[lang].meta.experience, "/experience") : {};
}

export default async function Experience({ params }: PageProps<"/[lang]/experience">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang].experience, find = dict[lang].cta.find, locations = href(lang, "/locations");
  // Two spaces per section: travel & lifestyle, then work & care.
  const groups = t.groups.map((g, i) => ({ ...g, items: t.spaces.slice(i * 2, i * 2 + 2) }));

  return <main>
    <PageHero n="01" label={t.label} marker={t.marker} title={<Split t={t.title} />} intro={t.intro} />

    {groups.map((g) => <section className="spaces" key={g.n} data-marker={`${g.n} — ${g.label}`}><div className="container">
      <Rule n={g.n} label={g.label} />
      <div className="locations-heading" data-reveal=""><h2><Split t={g.title} /></h2>{g.n === "01" && <Cta className="secondary" label={find} href={locations} arrow="↘" />}</div>
      <div className="space-pair">{g.items.map((s, i) => <article className="space-card" key={s.n} data-reveal="" style={{ "--d": `${i * 0.15}s` } as React.CSSProperties}>
        <div className="space-image"><Image src={s.image} alt={`30 MIN · ${s.title}`} fill sizes="(max-width: 1000px) 100vw, 520px" /></div>
        <div className="space-content"><p className="eyebrow">{s.n} · 30 MIN</p><h3>{s.title}</h3><span className="space-where">{s.where}</span><p className="space-text">{s.text}</p></div>
      </article>)}</div>
    </div></section>)}

    <section className="spaces-outro"><div className="container" data-reveal=""><h2><Split t={t.outro} /></h2><Cta label={find} href={locations} /></div></section>
  </main>;
}
