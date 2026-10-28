"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { brand, contact } from "./data";
import { Icon, countUp } from "./ui";

const navItems = [["/", "HOME"], ["/experience", "EXPERIENCE"], ["/locations", "LOCATIONS"], ["/trust", "TRUST"]];

// Everything shared by every page: header, opening curtain (home only), side marker, footer,
// and the per-page effects (scroll reveal, section marker, count-ups).
export default function Chrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isMenuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const markerRef = useRef<HTMLElement>(null);

  // Header turns solid once scrolled; the side marker tracks progress and the current section. Re-armed on every page.
  useEffect(() => {
    const onScroll = () => {
      headerRef.current?.toggleAttribute("data-scrolled", window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      markerRef.current?.style.setProperty("--progress", (max > 0 ? window.scrollY / max : 0).toFixed(4));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const sections = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting && markerRef.current) markerRef.current.querySelector(".marker-label")!.textContent = entry.target.getAttribute("data-marker");
    }), { rootMargin: "-45% 0px -45% 0px" });
    const reveal = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.setAttribute("data-reveal", "in");
      entry.target.querySelectorAll("[data-count]").forEach((el) => countUp(el));
      reveal.unobserve(entry.target);
    }), { threshold: 0.15 });
    document.querySelectorAll("[data-marker]").forEach((el) => sections.observe(el));
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));
    return () => { window.removeEventListener("scroll", onScroll); sections.disconnect(); reveal.disconnect(); };
  }, [pathname]);

  return <div className="site" data-home={isHome || undefined}>
    <header className="site-header" ref={headerRef}>
      <nav className="nav container">
        <Link href="/" className="brand" aria-label="30 MIN home"><span className="brand-mark">30</span><span className="brand-copy">MIN<small>GLOBAL</small></span></Link>
        <div className={`nav-links ${isMenuOpen ? "open" : ""}`}>{navItems.map(([href, label]) => <Link key={href} href={href} className={pathname === href ? "active" : ""} aria-current={pathname === href ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>)}</div>
        <div className="nav-actions"><button className="lang">MN <span>⌄</span></button><button className="menu-button" onClick={() => setMenuOpen(!isMenuOpen)} aria-label="Toggle menu" aria-expanded={isMenuOpen}><i /><i /></button></div>
      </nav>
    </header>

    {isHome && <div className="loader" aria-hidden="true"><span className="loader-mark">30</span><span className="loader-line" /></div>}
    <aside className="marker" ref={markerRef} aria-hidden="true"><span className="marker-line"><i /></span><span className="marker-label">00 — HOME</span></aside>

    {children}

    <footer className="footer" data-marker="— CONTACT"><div className="container">
      <div className="footer-top"><div><div className="footer-brand"><b>30</b> MIN GLOBAL WELLNESS</div><p className="footer-tag">{brand.tagline.charAt(0) + brand.tagline.slice(1).toLowerCase()}</p></div></div>
      <div className="footer-grid">
        <div><h4>ХОЛБОО БАРИХ</h4><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a><span>{contact.address}</span></div>
        <div><h4>СОШИАЛ</h4><a href={contact.instagram} target="_blank" rel="noreferrer"><Icon name="INSTAGRAM" />Instagram</a><a href={contact.linkedin} target="_blank" rel="noreferrer"><Icon name="LINKEDIN" />LinkedIn</a><a href={contact.facebook} target="_blank" rel="noreferrer"><Icon name="FACEBOOK" />Facebook</a></div>
        <div><h4>ХЭЛ</h4><div className="lang-switch"><button className="active" aria-pressed="true">MN</button><button disabled title="Удахгүй">EN</button></div></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {contact.company}</span><span className="footer-legal"><Link href="/privacy">Нууцлалын бодлого</Link><Link href="/terms">Үйлчилгээний нөхцөл</Link></span><span>{brand.tagline}</span></div>
    </div></footer>
  </div>;
}
