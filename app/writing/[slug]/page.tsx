import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd, PERSON_ID } from "@/components/JsonLd";
import writing from "@/content/writing.json";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => writing.map((p) => ({ slug: p.slug }));

const get = (slug: string) => writing.find((p) => p.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = get((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.lead,
    alternates: { canonical: `/writing/${p.slug}` },
    openGraph: { type: "article", url: `/writing/${p.slug}`, title: p.title, description: p.lead, images: [{ url: "/og/default.jpg", width: 1200, height: 630 }] },
  };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const p = get((await params).slug);
  if (!p) notFound();
  return (
    <article className="article">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.lead,
          author: { "@id": PERSON_ID },
          publisher: { "@id": PERSON_ID },
          mainEntityOfPage: absoluteUrl(`/writing/${p.slug}`),
          articleSection: p.category,
        }}
      />
      <Link className="back" href="/#writing">← All writing</Link>
      <p className="kicker">{p.category} · {p.date} · {p.readMinutes} min read</p>
      <h1 style={{ fontSize: "clamp(34px, 5vw, 56px)" }}>{p.title}</h1>
      <p className="lead">{p.lead}</p>
      {p.paragraphs.map((t, i) => (
        <p key={i}>{t}</p>
      ))}
    </article>
  );
}
