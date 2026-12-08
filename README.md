# Munyao hub (munyao.co, later munyao.com)

Zikki Munyao's home site. It brings every Munyao family brand together. Fully static Next.js, hosted on Netlify (site `munyao55`).

```bash
npm run dev     # local preview at http://localhost:3000
npm run build   # static site in out/
```

## Change content

| What | Where |
| --- | --- |
| Brand cards | `lib/site.ts` (`BRANDS`) |
| Main video | `lib/site.ts` (`SITE.video`) |
| Writing posts | `content/writing.json`: one entry per post |
| Family links and site addresses | `content/family.json`, copied in from the brand pack. Do not edit here. |

## Brand pieces

`public/family/`, `content/family.json` and `components/FamilyBar.tsx` come from the Munyao brand pack (`scripts/sync.mjs hub <this repo>`).

- `node scripts/icons.mjs`: favicons from the eye
- `CHROME_PATH=... node scripts/og.mjs`: the link-preview card

## Moving to munyao.com

Change the hub address in the brand pack's `family.json`, run sync, rebuild, and point munyao.com at Netlify. munyao.co then redirects page for page.
