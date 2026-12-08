import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <article className="article">
      <p className="kicker">Privacy</p>
      <h1 style={{ fontSize: "clamp(34px, 5vw, 56px)" }}>Your privacy on this site</h1>
      <p className="lead">This site does not use cookies, does not track you for ads, and does not sell anything about you.</p>
      <h2 style={{ fontSize: 24, marginTop: 36 }}>What we collect</h2>
      <p>Nothing, unless you write to us. If you email {SITE.email}, we get your email address and whatever you choose to write. We use it only to answer you.</p>
      <h2 style={{ fontSize: 24, marginTop: 36 }}>Videos</h2>
      <p>Videos come from YouTube. Before you press play, the page shows only the video&rsquo;s preview picture, loaded from YouTube&rsquo;s image server, which sets no cookies. The player loads when you press play, and from then on YouTube&rsquo;s own privacy policy applies.</p>
      <h2 style={{ fontSize: 24, marginTop: 36 }}>Questions</h2>
      <p>Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
      <p className="muted">Last updated December 2026.</p>
    </article>
  );
}
