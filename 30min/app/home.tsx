"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { track } from "@vercel/analytics";
import type { Dict } from "./i18n";
import { href, type Lang } from "./langs";
import { Cta, Split, countUp } from "./ui";

export default function Home({ lang, t, brand, find, marker }: { lang: Lang; t: Dict["home"]; brand: Dict["brand"]; find: string; marker: string }) {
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

  const locations = href(lang, "/locations");

  return <main>
    <section className="hero" id="home" ref={heroRef} data-marker={marker}>
      <div className="hero-inner container">
        <div className="hero-content">
          <p className="eyebrow">{brand.support}</p>
          <h1><span className="line"><span>{t.hero.lines[0]}</span></span><span className="line"><span>{t.hero.lines[1]}</span></span><span className="line"><em>{t.hero.pre}<b data-count="30">30</b>{t.hero.post}</em></span></h1>
          <p className="hero-sub">{brand.tagline}</p>
          <div className="hero-buttons"><Cta label={find} href={locations} /></div>
        </div>
        <div className="hero-visual" aria-hidden="true" ref={visualRef}>
          <div className="hero-frame"><Image src="/images/massage-chair-hero.jpg" alt="" fill sizes="(max-width: 1000px) 100vw, 760px" loading="eager" fetchPriority="high" /></div>
          <p className="hero-caption">{t.hero.caption}</p>
          <div className="hero-badge">
            <svg viewBox="0 0 120 120"><defs><path id="badge-circle" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs><text><textPath href="#badge-circle" textLength="282">{t.hero.badge}</textPath></text></svg>
            <b>30</b>
          </div>
        </div>
      </div>
      <div className="hero-foot container"><div className="hero-note">{brand.message[0]}<br />{brand.message[1]}</div><div className="scroll-hint">{t.hero.scroll} <span /></div></div>
    </section>

    <div className="marquee" aria-hidden="true"><div className="marquee-track">{[0, 1].map((copy) => <span key={copy}>{t.marquee.map((item, i) => <span key={item}>{i % 2 ? <em>{item}</em> : item}<i /></span>)}</span>)}</div></div>

    {/* What 30 minutes in the chair does for the body. Benefits as stated by the chair's manufacturer. */}
    <section className="why" data-marker={t.benefits.marker}><div className="container">
      <div className="why-heading" data-reveal=""><h2><Split t={t.benefits.title} /></h2></div>
      <ol className="benefits">{t.benefits.items.map(([n, title, text]) => <li key={n} data-reveal=""><span className="benefit-n">{n}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
    </div></section>

    {/* Editorial index: one row per page of the site. */}
    <section className="index" data-marker={t.index.marker}><div className="container">
      <div className="index-grid">
        <div className="index-col">
        <ol className="index-list">{t.index.rows.map(([n, title, text, path]) => <li key={path} data-reveal=""><Link href={href(lang, path)} onClick={() => track("cta_click", { label: title, target: path })}><span className="index-n">{n}</span><span className="index-body"><strong>{title}</strong><span>{text}</span></span><span className="index-arrow">→</span></Link></li>)}</ol>
        <div className="index-foot"><span>{t.index.ready}</span><Cta className="secondary" label={find} href={locations} arrow="↘" /></div>
        </div>
        <figure className="index-figure" data-reveal=""><div className="index-image"><Image src="/images/space-mall.jpg" alt={t.index.figalt} fill sizes="(max-width: 1000px) 100vw, 860px" /></div><figcaption>{t.index.figcaption}</figcaption></figure>
      </div>
    </div></section>
  </main>;
}
