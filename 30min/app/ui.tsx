"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import type { ReactNode } from "react";

const icons: Record<string, ReactNode> = {
  VOICE: <><path d="M4 10v4h3l4 4V6L7 10z" /><path d="M15 9a4 4 0 0 1 0 6M17.5 6.5a7.5 7.5 0 0 1 0 11" /></>,
  SONIC: <><path d="M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0" /><path d="M3 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0" opacity=".5" /></>,
  CHARGE: <><rect x="7" y="4" width="10" height="17" rx="2" /><path d="M10 2h4M12.5 9l-2 4h3l-2 4" /></>,
  SENSOR: <><circle cx="12" cy="12" r="2" /><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.5 5.5a9 9 0 0 0 0 13M18.5 5.5a9 9 0 0 1 0 13" /></>,
  KEYS: <><rect x="3" y="7" width="18" height="10" rx="2" /><path d="M7 11h2M11 11h2M15 11h2M7 14h10" /></>,
  TRACK: <><path d="M4 6c0 5 3 5 5 8s2 6 7 6" /><path d="M4 6l2-2M4 6l2 2M16 20l2-2M16 20l-2 2" /></>,
  GRAVITY: <><path d="M3 15c3 0 4-4 7-4s4 3 7 3 3-2 4-2" /><circle cx="18" cy="8" r="1.5" /><path d="M3 19h18" opacity=".5" /></>,
  SPACE: <><path d="M4 4v16h16" /><path d="M8 16c0-4 2-7 6-7s4 3 4 7" /><path d="M8 16h10" /></>,
  CALF: <><path d="M8 4c0 5 1 8 4 10s4 4 4 6" /><path d="M5 9c2 0 3 1 3 3M5 13c2 0 3 1 3 3" /><path d="M17 8c-2 0-3 1-3 3M17 12c-2 0-3 1-3 3" /></>,
  QR: <><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /><path d="M9 12h6M12 9v6" /></>,
  SCREEN: <><rect x="4" y="4" width="16" height="11" rx="1.5" transform="rotate(-6 12 9.5)" /><path d="M12 16v4M8 20h8" /></>,
  SHIELD: <><path d="M4 14a8 8 0 0 1 16 0" /><path d="M4 14h16M12 6V4M7 7.5 6 6M17 7.5 18 6" /></>,
  INSTAGRAM: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  LINKEDIN: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
  FACEBOOK: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
};

export function Icon({ name }: { name: string }) {
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}

// Editorial section index: a number, a hairline and a small-caps label.
export function Rule({ n, label }: { n: string; label: string }) {
  return <div className="rule" aria-hidden="true" data-reveal=""><span>{n}</span><span>{label}</span></div>;
}

// A tracked call-to-action link. Every CTA on the site goes through here so analytics stay consistent.
export function Cta({ label, href, className = "primary", arrow = "→", children }: { label: string; href: string; className?: string; arrow?: string; children?: ReactNode }) {
  return <Link href={href} className={className} onClick={() => track("cta_click", { label, target: href })}>{children ?? label} <span>{arrow}</span></Link>;
}

// Rolls a number from 0 up to its target with an ease-out curve.
export function countUp(el: Element, ms = 1600) {
  const to = Number(el.getAttribute("data-count"));
  const start = performance.now();
  const frame = (now: number) => {
    const p = Math.min(1, (now - start) / ms);
    el.textContent = String(Math.round((1 - (1 - p) ** 3) * to));
    if (p < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
