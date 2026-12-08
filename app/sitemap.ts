import type { MetadataRoute } from "next";
import writing from "@/content/writing.json";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    ...writing.map((p) => ({ url: absoluteUrl(`/writing/${p.slug}`), changeFrequency: "yearly" as const, priority: 0.6 })),
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
