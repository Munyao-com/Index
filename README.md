# Munyao Co. (munyao.co)

Bring your vision. We turn it into action.

A plain static site: HTML, one stylesheet and one small script. No build step and nothing to install. Netlify publishes the `site/` folder (see `netlify.toml`).

## Pages

| Page | File |
| --- | --- |
| Home | `site/index.html` |
| Share your vision (booking steps 1 and 2) | `site/start/index.html` |
| After the form | `site/start/thanks/index.html` |
| Privacy | `site/privacy/index.html` |

## Booking

1. One question to show the visitor is a person (plus a hidden spam trap).
2. They write their vision, name and email. Netlify Forms receives it (form name `vision`).
3. and 4. Pick a time, Monday to Wednesday, and pay. The invite goes out only after payment.
   Set `BOOKING_URL` in `site/assets/site.js` to the paid booking link once the tool is chosen.
   Until then the thanks page says Zikki will email a link.

No prices appear anywhere on the site.

## Privacy

- Nothing from YouTube loads before the visitor says yes. `site/privacy/consent.js` does that: use `data-yt-src` for YouTube pictures and `MunyaoPrivacy.play()` for players.
- Fonts are kept in `site/fonts/`, so pages do not contact Google.
- There is one policy, `site/privacy/index.html`. The old one at `/zikki/privacy.html` sends people there.

## Still open

- Fonts: Montserrat for now. Change `--font` in `site/assets/style.css` when the Munyao brand fonts arrive.
- Showcase: Roosevelt Washington and Just Help Africa are marked `data-consent="pending"` and show a "Preview only" label. Remove the label once each has agreed, or remove the card.
- Client emails: five emails keep clients warm (thank you, intro reminder, session recap, two-week check-in, monthly community note). The plan is on the Munyao Co. concept page. Nothing is set up or sent yet, and the email tool is still to be chosen.

## Preview locally

```bash
npx http-server site -p 8080
```
