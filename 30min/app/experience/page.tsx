import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "../page-hero";
import { Cta, Rule } from "../ui";

export const metadata: Metadata = { title: "The 30 MIN Experience" };

const steps = [["01", "Уншуул", "Сандлын дэргэдэх QR кодыг утсаараа уншуулна. Апп татах, бүртгүүлэх шаардлагагүй."], ["02", "Төл", "QPay-ээр 30 минутын төлбөрөө төлнө. Карт, бэлэн мөнгө хэрэггүй."], ["03", "Амар", "Сандал шууд эхэлнэ. Дуу чимээг намсгаж, 30 минутын дараа сэргэсэн гар."]];
const spaces = [["TRAVEL", "Нисэх буудал · Терминал · Вокзал", "01", "/images/space-travel.jpg"], ["RELAX", "Худалдааны төв · Lifestyle", "02", "/images/space-relax.jpg"], ["WORK", "Оффис · Бизнес дүүрэг", "03", "/images/space-work.jpg"], ["CARE", "Эмнэлэг · Wellness center", "04", "/images/space-care.jpg"]];

export default function Experience() {
  return <main>
    <PageHero n="01" label="THE 30 MIN EXPERIENCE" marker="01 — EXPERIENCE" title={<>Нэг QR.<br /><em>30 минут.</em></>} intro="Завгүй өдрийн дундуур таны эрч хүчийг эргүүлэн өгөх жижигхэн, ухаалаг орон зай." />

    <section className="how" data-marker="01 — HOW IT WORKS"><div className="container">
      <Rule n="01" label="HOW IT WORKS" />
      <div className="how-grid">{steps.map(([n, title, text]) => <article key={n} data-reveal=""><span className="how-n">{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>

    <section className="locations-section" data-marker="02 — SPACES"><div className="container"><Rule n="02" label="WHERE YOU CAN RECHARGE" /><div className="locations-heading" data-reveal=""><h2>Таны өдөрт<br /><em>ойрхон.</em></h2><Cta className="secondary" label="FIND A CHAIR" href="/locations" arrow="↘" /></div><div className="space-grid">{spaces.map(([title, subtitle, number, image]) => <article className="space-card" key={title} data-reveal=""><div className="space-image"><Image src={image} alt={`30 MIN · ${title}`} fill sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 320px" /></div><div className="space-content"><p>{number} · 30 MIN</p><h3>{title}</h3><span>{subtitle}</span></div></article>)}</div></div></section>
  </main>;
}
