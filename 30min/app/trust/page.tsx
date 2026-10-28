import type { Metadata } from "next";
import PageHero from "../page-hero";
import { Icon } from "../ui";

export const metadata: Metadata = { title: "Trust & Technology" };

const trust = [["QPAY", "QPay төлбөр", "1. Сандлын QR-ийг уншуул · 2. QPay-ээр төл · 3. 30 минут шууд эхэлнэ. Карт, бэлэн мөнгө шаардлагагүй."], ["SHIELD", "Аюулгүй байдал", "Хувийн, нам гүм, хяналттай орон зай. Таны мэдээлэл болон амралт хамгаалагдсан."], ["CLEAN", "Цэвэрлэгээ", "Суудал бүрт тогтмол ариутгал, цэвэрлэгээний нэгдсэн стандарт."], ["STANDARD", "Үйлчилгээний стандарт", "Хаана ч очсон нэг ижил 30 MIN туршлага. Нэг чанар, нэг стандарт."]];

export default function Trust() {
  return <main>
    <PageHero n="03" label="TRUST & TECHNOLOGY" marker="03 — TRUST" title={<>Итгэл дээр<br /><em>суурилсан.</em></>} intro="Төлбөрөөс эхлээд цэвэрлэгээ хүртэл — бүх байршилд нэг стандарт." />
    <section className="trust"><div className="container"><div className="trust-grid">{trust.map(([icon, title, text]) => <article key={icon} data-reveal=""><div className="trust-icon"><Icon name={icon} /></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
  </main>;
}
