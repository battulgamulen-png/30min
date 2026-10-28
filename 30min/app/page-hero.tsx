import { Rule } from "./ui";

// Dark opening band shared by every inner page: section index, headline and a one-line intro.
export default function PageHero({ n, label, title, intro, marker }: { n: string; label: string; title: React.ReactNode; intro: string; marker: string }) {
  return <section className="page-hero" data-marker={marker}>
    <div className="container">
      <Rule n={n} label={label} />
      <div className="page-hero-inner"><h1>{title}</h1><p>{intro}</p></div>
    </div>
  </section>;
}
