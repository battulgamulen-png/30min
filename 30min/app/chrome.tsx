"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { contact } from "./data";
import type { Dict } from "./i18n";
import { href, langs, switchPath, type Lang } from "./langs";
import { Icon, countUp } from "./ui";

const WIPE_IN = 650, WIPE_OUT = 800;

// Wraps every word of a heading in a clipped span so the words can rise into view one after another.
function splitWords(el: Element) {
  if (el.hasAttribute("data-split")) return;
  el.setAttribute("data-split", "");
  let i = 0;
  const walk = (node: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const words = node.textContent!.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      for (const w of words) {
        if (!w) continue;
        if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(" ")); continue; }
        const outer = document.createElement("span"); outer.className = "w"; outer.style.setProperty("--i", String(i++));
        const inner = document.createElement("span"); inner.textContent = w; outer.appendChild(inner); frag.appendChild(outer);
      }
      node.parentNode!.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE && !["BR", "B"].includes((node as Element).tagName)) {
      [...node.childNodes].forEach(walk);
    }
  };
  walk(el);
}

// Remembered for a year so a bare "/" visit lands on the language last chosen.
const rememberLang = (lang: Lang) => { document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`; };

// Everything shared by every page: header, opening curtain (home only), page-wipe transitions, side marker, footer,
// and the per-page effects (scroll reveal, section marker, count-ups).
export default function Chrome({ lang, nav, t, brand, children }: { lang: Lang; nav: Dict["nav"]; t: Dict["chrome"]; brand: Dict["brand"]; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const home = href(lang, "/");
  const isHome = pathname === home;
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [wipe, setWipe] = useState<"" | "in" | "out">("");
  const headerRef = useRef<HTMLElement>(null);
  const markerRef = useRef<HTMLElement>(null);
  const leaving = useRef(false);

  // Internal links play a curtain wipe before the route changes; the curtain lifts once the new page is in.
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href^='/']");
      if (!a || reduced || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || a.target === "_blank") return;
      const href = a.getAttribute("href")!;
      if (href === pathname || href.includes("#")) return;
      e.preventDefault();
      if (leaving.current) return;
      leaving.current = true;
      setMenuOpen(false);
      setWipe("in");
      router.prefetch(href);
      setTimeout(() => router.push(href), WIPE_IN);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname, router]);

  useEffect(() => {
    if (!leaving.current) return;
    leaving.current = false;
    window.scrollTo({ top: 0, behavior: "instant" });
    setWipe("out");
    const t = setTimeout(() => setWipe(""), WIPE_OUT);
    return () => clearTimeout(t);
  }, [pathname]);

  // Header: solid once scrolled, slides away when scrolling down and returns on the way up.
  // Side marker tracks progress and the current section. Reveal observer handles headings, images and counters.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY, header = headerRef.current;
      header?.toggleAttribute("data-scrolled", y > 24);
      header?.toggleAttribute("data-hidden", y > 400 && y > last + 4);
      if (y < last - 4 || y < 400) header?.removeAttribute("data-hidden");
      last = y;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      markerRef.current?.style.setProperty("--progress", (max > 0 ? y / max : 0).toFixed(4));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.querySelectorAll("[data-reveal] h2, .page-hero h1").forEach(splitWords);
    const sections = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting && markerRef.current) markerRef.current.querySelector(".marker-label")!.textContent = entry.target.getAttribute("data-marker");
    }), { rootMargin: "-45% 0px -45% 0px" });
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.setAttribute("data-reveal", "in");
      entry.target.querySelectorAll("[data-count]").forEach((el) => countUp(el));
      reveal.unobserve(entry.target);
    }), { threshold: 0.12 });
    document.querySelectorAll("[data-marker]").forEach((el) => sections.observe(el));
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));
    return () => { window.removeEventListener("scroll", onScroll); sections.disconnect(); reveal.disconnect(); };
  }, [pathname]);

  // MN | EN: the same page in the other language.
  const langSwitch = (className: string) => <div className={className}>{langs.map((l) => <Link key={l} href={switchPath(pathname, l)} className={l === lang ? "active" : ""} aria-current={l === lang ? "true" : undefined} hrefLang={l} onClick={() => rememberLang(l)}>{l.toUpperCase()}</Link>)}</div>;

  return <div className="site" data-home={isHome || undefined}>
    <header className="site-header" ref={headerRef}>
      <nav className="nav container">
        <Link href={home} className="brand" aria-label="30 MIN home"><span className="brand-mark">30</span><span className="brand-copy">MIN<small>GLOBAL</small></span></Link>
        <div className={`nav-links ${isMenuOpen ? "open" : ""}`}>{nav.map(([path, label], i) => { const to = href(lang, path); return <Link key={path} href={to} className={pathname === to ? "active" : ""} aria-current={pathname === to ? "page" : undefined} style={{ "--i": i } as React.CSSProperties} onClick={() => setMenuOpen(false)}>{label}</Link>; })}</div>
        <div className="nav-actions">{langSwitch("lang")}<button className="menu-button" onClick={() => setMenuOpen(!isMenuOpen)} aria-label={t.menu} aria-expanded={isMenuOpen}><i /><i /></button></div>
      </nav>
    </header>

    {isHome && <div className="loader" aria-hidden="true"><span className="loader-mark">30</span><span className="loader-line" /></div>}
    <div className={`wipe ${wipe}`} aria-hidden="true"><span>30</span></div>
    <aside className="marker" ref={markerRef} aria-hidden="true"><span className="marker-line"><i /></span><span className="marker-label">{t.homeMarker}</span></aside>

    {children}

    <footer className="footer" data-marker={t.contactMarker}><div className="container">
      <div className="footer-top" data-reveal=""><div><div className="footer-brand"><b>30</b> MIN GLOBAL WELLNESS</div><p className="footer-tag">{brand.tagline.charAt(0) + brand.tagline.slice(1).toLowerCase()}</p></div></div>
      <div className="footer-grid">
        <div data-reveal=""><h4>{t.contact}</h4><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a><span>{t.address}</span></div>
        <div data-reveal="" style={{ "--d": ".1s" } as React.CSSProperties}><h4>{t.social}</h4><a href={contact.instagram} target="_blank" rel="noreferrer"><Icon name="INSTAGRAM" />Instagram</a><a href={contact.linkedin} target="_blank" rel="noreferrer"><Icon name="LINKEDIN" />LinkedIn</a><a href={contact.facebook} target="_blank" rel="noreferrer"><Icon name="FACEBOOK" />Facebook</a></div>
        <div data-reveal="" style={{ "--d": ".2s" } as React.CSSProperties}><h4>{t.language}</h4>{langSwitch("lang-switch")}</div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {contact.company}</span><span className="footer-legal"><Link href={href(lang, "/privacy")}>{t.privacy}</Link><Link href={href(lang, "/terms")}>{t.terms}</Link></span><span>{brand.tagline}</span></div>
    </div></footer>
  </div>;
}
