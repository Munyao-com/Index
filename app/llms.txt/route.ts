// A plain-text guide to this site for AI tools (llmstxt.org).
import family from "@/content/family.json";
import writing from "@/content/writing.json";
import { BRANDS, SITE, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# Zikki Munyao",
    "",
    "> Zikki (Nzioki) Munyao is an artist and founder in Charlottesville, Virginia, with roots in Wamunyu, Kenya. This is his home site, which links all of his projects.",
    "",
    `Contact: ${SITE.email}`,
    `Main video: [${SITE.video.title}](https://www.youtube.com/watch?v=${SITE.video.id})`,
    "",
    "## Projects",
    ...BRANDS.map((b) => `- ${b.url ? `[${b.name}](${b.url})` : b.name}: ${b.text}`),
    "",
    "## Writing",
    ...writing.map((p) => `- [${p.title}](${absoluteUrl(`/writing/${p.slug}`)}): ${p.lead}`),
    "",
    "## Social",
    ...SITE.social.map((s) => `- [${s.label}](${s.href})`),
    "",
    `The home address will move from ${family.hub.url} to ${family.hub.futureUrl}.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
