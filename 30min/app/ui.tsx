"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import type { ReactNode } from "react";

const icons: Record<string, ReactNode> = {
  QPAY: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /><circle cx="16" cy="14.5" r="1" /></>,
  SHIELD: <><path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6z" /><path d="M9 12l2 2 4-4" /></>,
  CLEAN: <path d="M12 3c.6 4.5 4.5 8.4 9 9-4.5.6-8.4 4.5-9 9-.6-4.5-4.5-8.4-9-9 4.5-.6 8.4-4.5 9-9z" />,
  STANDARD: <><circle cx="12" cy="12" r="9" /><path d="M8 12l3 3 5-6" /></>,
  INSTAGRAM: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  LINKEDIN: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
  FACEBOOK: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
};

export function Icon({ name }: { name: string }) {
  return <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>;
}

// Editorial section index: a number, a hairline and a small-caps label.
export function Rule({ n, label }: { n: string; label: string }) {
  return <div className="rule" aria-hidden="true"><span>{n}</span><span>{label}</span></div>;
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
