import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import Link from "next/link";
import FamilyBar from "@/components/FamilyBar";
import { JsonLd, personNode, websiteNode } from "@/components/JsonLd";
import { SITE } from "@/lib/site";
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-montserrat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Zikki Munyao: follow your excitement", template: "%s | Zikki Munyao" },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_US",
    url: "/",
    title: "Zikki Munyao: follow your excitement",
    description: "Artist and founder. One home for the art, the videos and the work.",
    images: [{ url: "/og/default.jpg", width: 1200, height: 630, alt: "Zikki Munyao" }],
  },
  twitter: { card: "summary_large_image", title: "Zikki Munyao: follow your excitement", images: ["/og/default.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0b1020", colorScheme: "dark" };

const NAV = [
  { href: "/#video", label: "Watch" },
  { href: "/#family", label: "The family" },
  { href: "/#story", label: "Story" },
  { href: "/#writing", label: "Writing" },
  { href: "/#contact", label: "Contact" },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <head>
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/family/family.css" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [personNode(), websiteNode()] }} />
        <header className="top">
          <div className="frame top-inner">
            <Link href="/" className="top-brand" aria-label="Zikki Munyao, home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/family/eye-linen.svg" alt="" width={44} height={32} />
              <span>Zikki Munyao</span>
            </Link>
            <nav aria-label="Primary" className="top-nav">
              {NAV.map((n) => (
                <a key={n.href} href={n.href}>{n.label}</a>
              ))}
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="frame foot-inner">
            <p>© {new Date().getFullYear()} Zikki Munyao · <Link href="/privacy">Privacy</Link></p>
            <ul>
              {SITE.social.map((s) => (
                <li key={s.href}><a href={s.href} rel="me noopener" target="_blank">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </footer>
        <FamilyBar />
      </body>
    </html>
  );
}
