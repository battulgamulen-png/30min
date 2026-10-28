import type { Metadata } from "next";
import PageHero from "../page-hero";
import Image from "next/image";
import { Icon, Rule } from "../ui";

export const metadata: Metadata = { title: "Trust & Technology" };


// Chair features, as supplied by the manufacturer.
const features = [["VOICE", "Дуут заавар", "Voice prompt"], ["SONIC", "2D Sonic механизм", "2D sonic model"], ["CHARGE", "Утасгүй цэнэглэгч", "Phone wireless charge"], ["SENSOR", "Хамгаалалтын мэдрэгч", "Anti-occupancy design"], ["KEYS", "Түшлэгийн товчлуур", "Handrail shortcut key"], ["TRACK", "SL супер урт зам · 135 см", "SL super long track"], ["GRAVITY", "Тэг таталцал", "Zero gravity"], ["SPACE", "Тэг зай", "Zero space"], ["CALF", "Шилбэний иллэг", "Calf rubbing & scraping"], ["QR", "QR төлбөр", "Scan code payment"], ["SCREEN", "Хазайдаг мэдрэгч дэлгэц", "Tiltable touch screen"], ["SHIELD", "Нарны бүрхүүл", "Shade shield"]];
// Paying with QPay in three steps.
const payment = [["01", "Уншуул", "Сандлын дэргэдэх QR кодыг утасныхаа камераар эсвэл банкны аппаар уншуулна."], ["02", "Төл", "QPay-ээр 30 минутын төлбөрөө баталгаажуулна. Карт, бэлэн мөнгө, бүртгэл шаардлагагүй."], ["03", "Эхэл", "Төлбөр орсон даруйд сандал автоматаар эхэлнэ. Баримт QPay дээр хадгалагдана."]];
// Cleaning process, one photo per step. Replace clean-1..4.jpg with the high-resolution originals when available.
const cleaning = [["1", "Гадаргууг ариутгана", "Хэрэглэгч бүрийн дараа хүрэлцэх гадаргууг аюулгүй цэвэрлэгээний бодисоор ариутгана.", "/images/clean-1.jpg"], ["2", "Нарийвчилсан цэвэрлэгээ", "Сандлын суудал, түшлэг, гарын түшлэг, хөлийн хэсгийг нэмэлт арчиж цэвэрлэнэ.", "/images/clean-2.jpg"], ["3", "Бүрэн хатаана", "Цэвэрлэсний дараа сандлыг бүрэн хатааж, шинэ хэрэглэгчид бэлднэ.", "/images/clean-3.jpg"], ["4", "Чанарын хяналт", "Цэвэр байдал, бүрэн бүтэн байдал, орчны эмх цэгцийг тогтмол шалгаж, тэмдэглэнэ.", "/images/clean-4.jpg"]];

export default function Trust() {
  return <main>
    <PageHero n="03" label="TRUST & TECHNOLOGY" marker="03 — TRUST" title={<>Итгэл дээр<br /><em>суурилсан.</em></>} intro="Төлбөрөөс эхлээд цэвэрлэгээ хүртэл — бүх байршилд нэг стандарт." />
    <section className="features" data-marker="01 — THE CHAIR"><div className="container">
      <Rule n="01" label="THE CHAIR" />
      <div className="features-heading" data-reveal=""><h2>Сандлын<br /><em>онцлог.</em></h2><p>Дэлхийн стандартын массажны сандал — 12 онцлог, нэг 30 минут.</p></div>
      <ul className="features-grid">{features.map(([icon, title, en]) => <li key={icon} data-reveal=""><span className="feature-icon"><Icon name={icon} /></span><span><strong>{title}</strong><small>{en}</small></span></li>)}</ul>
    </div></section>

    <section className="cleaning" data-marker="02 — CLEANING"><div className="container">
      <Rule n="02" label="OUR CLEANING PROCESS" />
      <div className="cleaning-heading" data-reveal=""><h2>Сандлын<br /><em>цэвэрлэгээний процесс.</em></h2><p>Хэрэглэгч бүрийн дараа, 3 цаг тутамд — дөрвөн алхамт нэг стандарт.</p></div>
      <div className="cleaning-grid">{cleaning.map(([n, title, text, image]) => <article key={n} data-reveal=""><div className="cleaning-image"><Image src={image} alt={title} fill sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 300px" /><span>{n}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>

    <section className="pay" data-marker="03 — EASY PAYMENT"><div className="container">
      <Rule n="03" label="EASY PAYMENT" />
      <div className="pay-heading" data-reveal=""><h2>Төлбөр —<br /><em>нэг QR, 30 секунд.</em></h2><p>Апп татах, бүртгүүлэх, карт оруулах шаардлагагүй. QPay-тэй дурын банкны апп хангалттай.</p></div>
      <div className="pay-grid">{payment.map(([n, title, text]) => <article key={n} data-reveal=""><span className="pay-n">{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>

  </main>;
}
