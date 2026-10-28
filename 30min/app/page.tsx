"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { track } from "@vercel/analytics";
import { brand } from "./data";
import { Cta, countUp } from "./ui";

const marqueeItems = ["RECHARGE YOURSELF", "30 минут", "SMART WELLNESS", "Хаана ч", "SCAN · SIT · RELAX", "Удаашир", "YOUR RESET BETWEEN EVERYTHING", "Сэргэ"];
const index = [
  ["01", "The 30 MIN Experience", "Scan → Sit → Relax → Recharge. Нэг QR, 30 минут.", "/experience"],
  ["02", "Find Your Nearest Chair", "Байршил, цаг, үнэ, үйлчилгээний төлөв.", "/locations"],
  ["03", "Trust & Technology", "QPay, аюулгүй байдал, цэвэрлэгээ, стандарт.", "/trust"],
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  // Hero: count the "30" up once the curtain lifts, tilt the chair towards the pointer.
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => heroRef.current?.querySelectorAll("[data-count]").forEach((el) => countUp(el)), reduced ? 0 : 1300);
    const hero = heroRef.current, visual = visualRef.current;
    if (!hero || !visual || reduced) return () => clearTimeout(timer);
    // Photo drifts up slower than the page and the copy fades as the hero scrolls away.
    const onScroll = () => { const y = Math.min(window.scrollY, hero.offsetHeight); hero.style.setProperty("--py", (y * 0.25).toFixed(1) + "px"); hero.style.setProperty("--pf", (1 - y / hero.offsetHeight * 1.4).toFixed(3)); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!matchMedia("(pointer: fine)").matches) return () => { clearTimeout(timer); window.removeEventListener("scroll", onScroll); };
    const onMove = (e: MouseEvent) => {
      const r = hero.getBoundingClientRect();
      visual.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      visual.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    };
    const onLeave = () => { visual.style.setProperty("--mx", "0"); visual.style.setProperty("--my", "0"); };
    hero.addEventListener("mousemove", onMove);
    hero.addEventListener("mouseleave", onLeave);
    return () => { clearTimeout(timer); window.removeEventListener("scroll", onScroll); hero.removeEventListener("mousemove", onMove); hero.removeEventListener("mouseleave", onLeave); };
  }, []);

  return <main>
    <section className="hero" id="home" ref={heroRef} data-marker="00 — HOME">
      <div className="hero-inner container">
        <div className="hero-content">
          <p className="eyebrow">{brand.support}</p>
          <h1><span className="line"><span>Илүү сайн</span></span><span className="line"><span>маргаашийн төлөө</span></span><span className="line"><em>— <b data-count="30">30</b> минут.</em></span></h1>
          <p className="hero-sub">{brand.tagline}</p>
          <div className="hero-buttons"><Cta label="FIND A CHAIR" href="/locations" /></div>
        </div>
        <div className="hero-visual" aria-hidden="true" ref={visualRef}>
          <div className="hero-frame"><Image src="/images/massage-chair-hero.jpg" alt="" fill sizes="(max-width: 1000px) 100vw, 760px" loading="eager" fetchPriority="high" /></div>
          <p className="hero-caption">PREMIUM MASSAGE · 30 MIN</p>
          <div className="hero-badge">
            <svg viewBox="0 0 120 120"><defs><path id="badge-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs><text><textPath href="#badge-circle" textLength="282">RELAX · RESET · RECHARGE · RELAX · RESET · RECHARGE ·</textPath></text></svg>
            <b>30</b>
          </div>
        </div>
      </div>
      <div className="hero-foot container"><div className="hero-note">YOUR RESET<br />BETWEEN EVERYTHING.</div><div className="scroll-hint">SCROLL <span /></div></div>
    </section>

    <div className="marquee" aria-hidden="true"><div className="marquee-track">{[0, 1].map((copy) => <span key={copy}>{marqueeItems.map((item) => <span key={item}>{/[а-яөү]/i.test(item) ? <em>{item}</em> : item}<i /></span>)}</span>)}</div></div>

    {/* Why 30 MIN: three figures that explain the service at a glance. */}
    <section className="why" data-marker="01 — WHY 30 MIN"><div className="container">
      <div className="why-heading" data-reveal=""><h2>Завгүй өдрийн дундах<br /><em>жижиг амралт.</em></h2><p>Хүлээх, ажиллах, аялах хооронд — 30 MIN бол таны дараагийн алхмын өмнөх сэргэлт. Карт, бэлэн мөнгө, захиалга шаардлагагүй.</p></div>
      <div className="why-grid">
        <article data-reveal=""><b><span data-count="30">0</span></b><h3>минут</h3><p>Нэг сесс яг 30 минут. Эхлэхэд ч, дуусахад ч хүлээлт байхгүй.</p></article>
        <article data-reveal=""><b><span data-count="1">0</span></b><h3>QR код</h3><p>Сандлын QR-ийг уншуулж, QPay-ээр төлөөд шууд эхэлнэ.</p></article>
        <article data-reveal=""><b><span data-count="4">0</span></b><h3>орчин</h3><p>Нисэх буудал, худалдааны төв, оффис, эмнэлэг — хаана ч нэг стандарт.</p></article>
      </div>
    </div></section>

    {/* Editorial index: one row per page of the site. */}
    <section className="index" data-marker="02 — EXPLORE"><div className="container">
      <div className="index-grid">
        <div className="index-col">
        <ol className="index-list">{index.map(([n, title, text, href]) => <li key={href} data-reveal=""><Link href={href} onClick={() => track("cta_click", { label: title, target: href })}><span className="index-n">{n}</span><span className="index-body"><strong>{title}</strong><span>{text}</span></span><span className="index-arrow">→</span></Link></li>)}</ol>
        <div className="index-foot"><span>Эхлэхэд бэлэн үү?</span><Cta className="secondary" label="FIND A CHAIR" href="/locations" arrow="↘" /></div>
        </div>
        <figure className="index-figure" data-reveal=""><div className="index-image"><Image src="/images/space-mall.jpg" alt="30 MIN-ийн худалдааны төв дэх орон зай: массажны сандлууд, ургамал, зөөлөн гэрэл" fill sizes="(max-width: 1000px) 100vw, 860px" /></div><figcaption>30 MIN · RETAIL SPACE CONCEPT</figcaption></figure>
      </div>
    </div></section>
  </main>;
}
