import family from "@/content/family.json";
import { BRANDS, SITE, absoluteUrl } from "@/lib/site";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

// The master identity record for Zikki. Every family site points to this same @id.
export const PERSON_ID = `${family.hub.url}/#person`;
export const WEBSITE_ID = `${family.hub.url}/#website`;

export const personNode = () => ({
  "@type": "Person",
  "@id": PERSON_ID,
  name: family.person.name,
  alternateName: [family.person.alternateName, "Nzioki \"Zikki\" Munyao"],
  description: "Artist and founder in Charlottesville, Virginia, with roots in Wamunyu, Kenya.",
  url: SITE.url,
  image: absoluteUrl("/family/munyao-logo-color.svg"),
  email: SITE.email,
  homeLocation: { "@type": "Place", name: family.person.home },
  birthPlace: { "@type": "Place", name: family.person.roots },
  sameAs: [...SITE.social.map((s) => s.href), ...family.sites.filter((s) => s.id !== "hub").map((s) => s.url), ...family.alsoLinked.flatMap((b) => (b.url ? [b.url] : []))],
  founder: BRANDS.filter((b) => b.url).map((b) => ({ "@type": "Organization", name: b.name, url: b.url })),
  knowsAbout: ["Painting", "Carbon markets", "Philanthropy", "Leadership", "Video storytelling"],
});

export const websiteNode = () => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE.url,
  name: SITE.name,
  description: SITE.description,
  publisher: { "@id": PERSON_ID },
  about: { "@id": PERSON_ID },
  inLanguage: "en",
});

export const videoNode = () => ({
  "@type": "VideoObject",
  name: SITE.video.title,
  description: "Zikki Munyao on what he did after getting laid off, and how to turn a vision into action.",
  thumbnailUrl: `https://i.ytimg.com/vi/${SITE.video.id}/maxresdefault.jpg`,
  embedUrl: `https://www.youtube-nocookie.com/embed/${SITE.video.id}`,
  contentUrl: `https://www.youtube.com/watch?v=${SITE.video.id}`,
  author: { "@id": PERSON_ID },
});
