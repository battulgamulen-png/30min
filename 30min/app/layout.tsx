import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Chrome from "./chrome";
import "./globals.css";

// cyrillic-ext is required for the Mongolian letters Ө and Ү.
const display = Cormorant_Garamond({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const sans = Manrope({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: { default: "30 MIN Global Wellness — Your reset between everything", template: "%s — 30 MIN Global Wellness" },
  description: "Smart wellness, wherever you are. Premium 30-minute massage chair reset spaces, born in Mongolia and built for the world.",
  openGraph: { title: "30 MIN Global Wellness", description: "Your reset between everything. Premium 30-minute massage chair spaces.", images: [{ url: "/images/massage-chair-hero.jpg", width: 2400, height: 1350 }] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="mn" className={`${display.variable} ${sans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Chrome>{children}</Chrome>
        <noscript><style>{"[data-reveal]{opacity:1}"}</style></noscript>
        <Analytics />
      </body>
    </html>
  );
}
