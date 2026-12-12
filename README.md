# Palacio Bela Vista

Static website for **Palacio Bela Vista**, a Pombaline palace at **Rua do Ataíde 9, 1200-034 Lisboa**, parish of Misericórdia.

- **Live:** https://palaciobelavista.com/
- **Repository:** https://github.com/fernangz/palaciobelavista.com
- **Previous full site:** https://palaciobelavista.com/archive/
- **Enquiries:** palaciobelavista@gmail.com (mailto links only)

> The public name is **Palacio Bela Vista** (two words). The new visual lockup uses the Portuguese spelling **Palácio Bela Vista**. The domain, repository and email address keep the compact `palaciobelavista.com` form; the video and VTT filenames also keep the hyphenated form.
>
> **New version.** The root now serves a single-screen landing page with the entrance-hall film still, a video button, the emblem/wordmark, sale status, Contact and the footer bottom (no Back to top). The previous full site — gallery, Overview, Contact and map — is preserved at `/archive/` with its own assets.

> **Hosting note.** The site is published on GitHub Pages at the repository URL while the final domain is arranged. GitHub Pages deploys after a push to `main`; the build and CDN usually update within 1–10 minutes, occasionally longer. A hard refresh or a fresh `curl -I` is the quickest way to confirm the new `last-modified` header. Canonical, hreflang, Open Graph and JSON-LD URLs currently use the GitHub Pages address, not the future domain.
>
> **Indexing is disabled.** `robots.txt` disallows all crawlers, every page has `noindex`, and `sitemap.xml` is absent. This is not access control: the GitHub Pages site and the repository are still public.

## 1. Project overview

A private Pombaline residence in Lisbon, presented through a film, a full-screen entrance-hall image, the emblem/wordmark, sale status and a direct Contact button. The previous gallery/Overview site is archived at `/archive/`.

| Field | Value |
| --- | --- |
| Name | Palacio Bela Vista |
| Street | Rua do Ataíde 9 |
| Postal code | 1200-034 |
| City / parish | Lisboa / Misericórdia |
| Country | Portugal |
| Coordinates | 38.7086386, -9.1443863 |
| Email | palaciobelavista@gmail.com (mailto only) |

The Google Maps link was removed. The map is a static, cookie-free image.

## 2. Repository contents

The root contains the new landing page, `landing.css`, `landing.js`, shared assets and eleven locale folders. `archive/` contains the previous full site and its duplicated asset set so it remains browsable as-is.

```text
index.html                  English (site root)
zh/index.html               Chinese (Simplified)
hi/index.html               Hindi
es/index.html               Spanish
ar/index.html               Arabic (RTL)
fr/index.html               French
pt/index.html               Portuguese
ru/index.html               Russian
de/index.html               German
ja/index.html               Japanese
it/index.html               Italian

app.js                      Menu, gallery, lightbox, film
assets/img/                 Responsive AVIF/WebP/JPEG, map, icons, OG card
assets/video/               Film, poster, English VTT
qr/                         Video QR assets (SVG + high-resolution PNG)
favicons, site.webmanifest, robots.txt, _headers, vercel.json, .nojekyll
README.md
FONT-LICENSES.md
POSTCARD-DESIGN-CHANGES.md
```

- **URLs:** `/` (English), `/fr/`, `/pt/`, `/es/`, `/de/`, `/it/`, `/ja/`, `/zh/`, `/ar/`, `/ru/`, `/hi/`.
- The old `/fr.html`, `/pt.html`, `/es.html`, `/de.html` and `/it.html` URLs were removed, not redirected. GitHub Pages serves `folder/index.html` at the folder URL; there is no server-side redirect layer.
- CSS is inlined in each HTML page; Noto Serif, Noto Sans and the script-specific Noto WOFF2 subsets are inlined as base64. Source masters and build scripts live outside this publishing repo.
- Local preview: `python3 -m http.server 8000`, then open `http://127.0.0.1:8000/`, `http://127.0.0.1:8000/fr/`, and so on. Opening a locale folder directly from disk also works, but a local server is closer to production.

## 3. Design decisions

### Client corrections

The 21 November 2026 French review document and the confirmed decisions are recorded in [CORRECTIONS-TO-APPLY.md](CORRECTIONS-TO-APPLY.md). No corrections have been applied yet.

### Postcard design reference

The supplied postcard is now the site’s visual system: cream stock, split photo/text panels, the supplied engraved emblem, a two-line uppercase wordmark, thin brass rules, serif body copy and deep-ink gallery/footer contrast. The gap analysis and implementation record are in [POSTCARD-DESIGN-CHANGES.md](POSTCARD-DESIGN-CHANGES.md). Resolved: the name stays **Palacio Bela Vista**; the supplied engraved emblem is the primary logo; the gallery stays dark; the sale wording is **“Private residence available to purchase”**; the postcard QR points to `/?play`; there is no downloadable postcard. The typefaces remain Noto Serif and Noto Sans.

### Direction

- **Private residence, not a hotel or estate listing.** No price panels, badges, stock photography or glossy marketing cards; the house is the subject.
- **Editorial, quiet, confident.** Generous cream space, thin brass rules, muted colour, a few strong typographic moments. Brass is an accent, never a wash.
- **One atmosphere, changing temperature.** Cream postcard panels for reading, a dark gallery for photographic contrast, and a dark footer as the closing block.
- **Craft in the interface.** Precise spacing, letter-spaced labels, fine borders and the supplied engraved emblem instead of generic UI chrome.

### Typography

| Role | Typeface | Treatment |
| --- | --- | --- |
| Display | **Noto Serif** | Uppercase two-line wordmark and key headings; italic emotional lines |
| Body | **Noto Serif** | Regular editorial prose, 1.06–1.09rem, 1.7 line-height |
| Labels | Noto Sans | Uppercase, 1rem, wide tracking, brass-deep |
| Navigation/buttons | Noto Sans | Uppercase, 1rem, tracked, thin rules |

- Noto Serif + Noto Sans were chosen for complete script coverage and a coherent editorial voice across all eleven languages; the serif keeps old-house authority, while the sans keeps labels quiet and legible.
- Postcard H1: `clamp(2.4rem, 4.4vw, 4rem)`, forced to two lines; section H2s use fluid clamps, with property/characteristics capped at 4.4rem so long translations fit at 320px.
- Body: `1.0625rem` mobile, `1.09rem` desktop, 1.7 line-height.
- **Every label, caption, nav item and footer line has a 1rem/16px floor.**
- Overview labels and contact metadata use the 1rem floor; values use the serif body size.
- Italic lines carry the emotional register, led by the home signature “A palace with a past. A future of your own.”
- Menu/gallery numerals use tracked Noto Sans as editorial folios, not UI counters.
- **Script coverage:** Noto Serif and Noto Sans carry Latin and Cyrillic, so Russian uses the same serif/sans pairing as the Latin pages, with Cyrillic glyphs included in the embedded subsets.
- All pages use the same two CSS families, `Noto Serif` and `Noto Sans`. Script-specific faces are registered under those same family names with `unicode-range`, so there are no per-language font stacks or duplicated font-family rules.
- Japanese, Simplified Chinese, Arabic and Hindi use embedded Noto faces, subset to the characters actually used on that page:
  - Japanese: Noto Serif JP 400 for display and body; variable Noto Sans JP for labels and UI.
  - Chinese: Noto Serif SC 400 for display and body; variable Noto Sans SC for labels and UI.
  - Arabic: Noto Naskh Arabic 400 for display and body; variable Noto Sans Arabic for labels and UI.
  - Hindi: Noto Serif Devanagari 400 for display and body; variable Noto Sans Devanagari for labels and UI.
- Every page also embeds tiny native-name subsets for `中文`, `हिन्दी`, `العربية`, `Русский`, `日本語` plus arrow and prime subsets, all registered as additional `Noto Sans` faces with exact `unicode-range` values. The language list therefore renders consistently without a separate CSS class.
- Local system fonts remain as a final fallback, but they are no longer the primary source for any script.
- No external font request is introduced: all faces are inline WOFF2 data URIs. The trade-off is page weight — Japanese, Chinese and Hindi pages are roughly 0.5–0.6 MB of HTML (Chinese just over 0.6 MB) because the embedded subsets are larger.
- Font licences and copyright notices are in `FONT-LICENSES.md`.

### Colour tokens

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#1b1a17` | Gallery, footer, dark UI |
| `--ink-2` | `#24221d` | Image placeholders |
| `--forest` | `#2a2a24` | Deep neutral support |
| `--paper` | `#fcf3e4` | Postcard stock / primary background |
| `--paper-2` | `#f6ead8` | Characteristics / alternate cream |
| `--mount` | `#dbc9bb` | Outer mount around the cover panel |
| `--stone` | `#eadcc7` | Warm neutral support |
| `--gold` | `#9a8468` | Brass rules and accents |
| `--gold-2` | `#c8b08a` | Brass on ink |
| `--gold-deep` | `#6e5b43` | Accessible brass text on cream |
| `--wine` | `#6a2228` | Rare editorial accent |
| `--text` | `#2b2924` | Body copy |
| `--muted` | `#6b6255` | Secondary copy |

- Brass-deep for labels on cream; brass-2 on ink for contrast. Cream-on-ink is the primary pairing in the gallery and footer.
- No pure black/white: darkest is warm near-black ink, lightest is postcard cream.
- Section colour changes are structural: cream postcard panels for reading, a dark gallery for photographic contrast, and a dark footer.

### Layout and spacing

- Mobile-first; desktop enlarges the same hierarchy rather than redesigning it.
- Shell `min(100% - 2 × gutter, 1480px)`; gutter `clamp(1.25rem, 4.2vw, 4.5rem)`.
- Section rhythm `clamp(5rem, 11.5vw, 10.5rem)`.
- Asymmetric editorial grids; section intros split a large serif heading with a short standfirst.
- Body measures 33–46rem; images may break the grid and run full-bleed; text stays in the shell.
- Rules are 1px, translucent ink or ivory; no heavy dividers.

### Responsive rules

| Breakpoint | Changes |
| --- | --- |
| `< 22rem` | Wordmark hidden; emblem remains |
| `36rem` | Characteristics 2 columns; gallery 2-column grid; facts 3 columns |
| `48rem` | Editorial grids; chapter layouts; 2-column footer |
| `68rem` | Full desktop nav + header CTA; gallery 3-column grid |
| `90rem` | 3-column footer; maximum display scale |

- Navigation enters the full-screen menu below 68rem; it never wraps or crowds on tablets.
- Footer stays 2-column until 90rem so translated labels fit.
- Gallery: justified row masonry — full-width rows, horizontal images wider and portrait images narrower — under a full-width title, with a snap carousel on mobile.
- Buttons use `0.12em` tracking at 16px to avoid unnecessary wrapping.
- German compounds hyphenate; footer headings are non-breaking.
- No horizontal overflow at 320, 360, 390, 412, 768, 960, 1024, 1280 or 1440px in the Latin locales.
- Arabic is RTL: the page sets `dir="rtl"`, mirrors flex/margin direction, flips the select arrow, lightbox arrows and film label, and disables letter-spacing for connected Arabic script. Arabic line-height is increased to 1.95.
- CJK and Devanagari body line-height is increased to 1.85–1.9 for readability.

### Header and menu

- Header is permanently cream with ink text, a hairline rule, 14px blur and the supplied emblem. It keeps a compact 4.5rem height from first paint; there is no scroll-driven resize or colour change.
- Fixed header is shallow; a scroll-padding offset keeps anchors clear; state restores on reload/direct anchors.
- Desktop nav is three quiet links — Video, Gallery, Overview — plus the outlined Contact button. Contact is also available in the full-screen menu on mobile.
- Mobile uses a two-line toggle and full-screen dialog, not a cramped drawer.
- Menu is cream with 22px blur, numbered 01–04, Noto Serif links, address and language switcher at the foot. Native `showModal()`, Escape, backdrop click and focus return.

### Page structure

The page is ordered for a real-estate reader rather than an editorial one:

**Header → Video → Gallery → Overview → Contact → Footer.**

- **Video** opens with a postcard cover panel: framed 1:1 entrance-hall film poster beside a cream text panel with the supplied emblem, two-line wordmark, location, promise, sale line and an editorial play plaque. Contact and Gallery links sit below the panel.
- **Gallery** follows immediately: 20 photographs, a full-width title, no visible captions and a lightbox.
- **Contact** gives a private-viewing button and the static antique area map with a large decorative circle; the viewing-enquiries line, street address block, coordinates and price are removed.
- **Overview** carries the new presentation copy — “A Private Palace for Sale in Lisbon” — with the Misericórdia/Chiado introduction, the expanded history of royalty, nobility and international figures including Aristotle Onassis, Jacqueline Kennedy Onassis, Calouste Gulbenkian, Maria Callas, Amália Rodrigues and Ian Fleming, and the heritage closing line. It uses an eleven-field grid: property type, nearest metro, reported area, reported plot area, rooms, bedrooms, sanitary spaces (8; the source note “VC Bathrooms 8” does not specify bathrooms, WC or total, so it is not split), build year, construction materials, structural features and outdoor spaces (garden, stone fountain and terraces). The introduction also names the stone fountain. The reported area is approximate: Environ 1 037 m² / Approx. 1,037 m². The generic verification note and the sustainability field are removed; the full-dossier button now sits below the grid.
- The former Craft section is removed; its six photographs already live in the gallery, and the craft detail remains in the captions and Overview facts.
- **Contact** has no form and no visible email address. It opens with the italic **Discover the Palacio**, followed by a large **Request a private viewing** button whose `mailto:` goes to `palaciobelavista@gmail.com` with a prefilled localized subject and body, and a small antique-style area map.
- **Footer** carries the supplied emblem, an uppercase two-line wordmark, a minimal copyright line, Back to Top and the eleven-language selector.

### Photography, gallery and lightbox

- Only palace photography; no stock. Crops favour symmetry, doorways, ceiling roundels and garden depth; natural colour, no heavy filters.
- The gallery remains full-bleed on dark ink; craft images sit as framed plates on a cream mount; explicit dimensions and responsive AVIF/WebP/JPEG.
- Video poster and below-fold images use native lazy loading; the contact map is eager-loaded and uses the pre-styled antique area artwork.
- Visible third-party watermarks were removed by seam-cropping quiet areas and blending, not painting over architecture.
- Gallery: justified row masonry — full-width rows, horizontal images wider and portrait images narrower — with an 84%-viewport snap carousel mobile. One gallery, no filters, no photograph count and no visible captions; 20 images remain after removing the lantern, balcony, garden elevation, recital and painted-ceiling plates; they are ordered façade, entry, living rooms, views, main staircase, roof details, garden, azulejos.
- Hover/focus: soft brass radial light + thin inset frame; captions over a bottom gradient.
- Lightbox: near-black blurred backdrop, large image, count, arrows, keyboard/swipe, no title/category caption and no thumbnail strip; selects a viewport-appropriate variant instead of upscaling.

### Video, Overview and map

- Video is the first content section: a 1:1 entrance-hall poster with a cream-and-brass play plaque, never autoplaying; it opens a native-control dialog with captions. Runtime 42 seconds.
- Contact carries a private-viewing button and a small **static map image** styled as a closer antique area view, with a large decorative circle on the palace location, slightly off-centre; the river occupies much less of the frame. The map is not an iframe: no cookies and no third-party JS. The contact address, coordinates and asking price are removed.
- The architecture plan drawing is no longer a separate section; the essential structural facts are carried in Overview and the gallery captions.

### Contact, footer and languages

- **No contact form.** The contact section gives the email address and a single **Request the full dossier** button.
- The button is a `mailto:` link with a prefilled, localized subject and body asking for more information about the property and the full dossier.
- Footer: dark ink, supplied emblem, uppercase two-line Noto Serif wordmark with brass “Bela Vista”, a minimal copyright line with a privacy-request link, Back to Top and the eleven-language selector. The old Visit/Discover/Contact columns and descriptive/contact texts are removed.
- Language switcher in footer and menu, not header: visible two-letter codes, native-language accessible names, active brass rule. It lists eleven languages in speaker order.
- Back-to-top is a plain text arrow link, not a floating button.

### Motion and performance trade-offs

- Restrained motion: image scale, brass gallery light, dialog fades, arrow shifts. No scroll reveals, parallax or clip-path entrances.
- Scroll reveals were removed because they delayed LCP, blocked native lazy loading and caused ghosting.
- Anchor navigation is instant; `prefers-reduced-motion` disables transitions/animations/smooth scrolling.
- Fonts inlined as per-script subset WOFF2 data URIs; critical CSS inlined; one deferred vanilla JS file; no framework hydration.
- Map is an image; film is click-to-load; no third-party requests.
- Section `content-visibility` was removed because placeholder heights caused anchor/layout jumps at tablet widths.
- Explicit image dimensions/aspect ratios prevent CLS.
- The new locale pages reuse the same CSS, imagery and JS; they add no network requests beyond the shared page assets. The embedded CJK/Devanagari subsets make those HTML files heavier, but they are cached as part of the document.

### Accessibility-driven visual decisions

- The 16px floor changed the scale: labels, captions and nav are larger and the layout was re-spaced around them.
- Header is permanently cream with ink text and a hairline, so it belongs to the same paper system as the page and never changes form on scroll.
- Language switchers moved out of the header so 16px labels would not crowd primary navigation.
- Footer reflows earlier; German compounds hyphenate; long email addresses wrap safely.
- Icon-only controls have accessible names; text controls stay text; brass is darkened to brass-deep on light paper.
- Body copy, headings and contact text remain selectable; media, navigation, buttons and UI labels use `user-select:none`. Links and buttons use `pointer`, gallery images use `zoom-in`, disabled controls use `not-allowed`, and body text keeps the normal text cursor.
- New locales translate `alt`, `aria-label`, gallery category labels, contact copy and the film close controls.
- Arabic keeps native RTL reading order; focus order follows the DOM.

### Rejected directions

- Google Maps iframe/embed — privacy, performance, visual control.
- Third-party fonts, analytics, heatmaps, cookie banner, chat widget — omitted entirely.
- Autoplaying video — performance and tone.
- Scroll-reveal/parallax and section `content-visibility` — LCP, ghosting and layout jumps.
- Tiny 10–12px luxury captions — inaccessible; 16px floor.
- Header language dropdown — moved to menu/footer.
- Rounded pills, heavy cards, drop shadows — replaced by thin rules, flat planes, editorial type.
- Stock palace imagery — replaced by photography of the actual house.
- `.html` locale files at the root — replaced by folder URLs with `index.html`.

## 4. Accessibility specification

The site targets **WCAG 2.2 AA** and was audited with Lighthouse plus manual checks; Lighthouse is a baseline, not a certification.

- **No text below 1rem/16px.** Overview values and contact details are set in Noto Serif at readable sizes.
- Body copy has generous line-height and readable measures.
- German compounds use `hyphens: auto`; footer headings are non-breaking; overflow checked at all listed widths in the Latin locales.
- Header: permanent cream, ink text and a hairline; 14px blur; fixed 4.5rem height.
- `:focus-visible`: 2px brass outline, 4px offset. Skip link moves focus to `main`.
- Minimum **44px** targets for nav, buttons, language and footer links.
- Native `<dialog>` menu with `showModal()`, Escape, backdrop click, focus restoration.
- Lightbox: arrow keys, Escape, focus return, labelled prev/next.
- Film dialog: native controls, labelled close.
- `prefers-reduced-motion` disables animation, transitions and smooth scroll.
- Semantic landmarks/headings; one H1 per page (the property name in the video section); correct `<html lang>`; localized alt text; descriptive map alt.
- Arabic pages set `dir="rtl"` and keep logical reading order; CJK/Hindi pages declare the correct language subtag.
- Known limits: published VTT captions are English in every locale (the standalone French export has French VTT); the reported areas, rooms and 1783 date still require documentary verification, and the bathroom schedule and floor count are unconfirmed; noindex is not privacy; the new translations should receive a native-speaker review before launch.

## 5. Internationalisation

| Language | URL | `lang` | Speakers (total, Ethnologue 2026) |
| --- | --- | --- | ---: |
| English | `/` | `en` | ~1,493M |
| Chinese (Mandarin, Simplified) | `/zh/` | `zh-CN` | ~1,183M |
| Hindi | `/hi/` | `hi` | ~611M |
| Spanish | `/es/` | `es` | ~561M |
| Arabic (Modern Standard) | `/ar/` | `ar` | ~335M |
| French | `/fr/` | `fr` | ~334M |
| Portuguese | `/pt/` | `pt` | ~269M |
| Russian | `/ru/` | `ru` | ~210M |
| German | `/de/` | `de` | ~133M |
| Japanese | `/ja/` | `ja` | ~126M |
| Italian | `/it/` | `it` | ~66M |

The language selector is sorted by **total number of speakers worldwide**, using the Ethnologue 2026 estimates summarised in [Wikipedia’s list of languages by total number of speakers](https://en.wikipedia.org/wiki/List_of_languages_by_total_number_of_speakers). Arabic and French are effectively tied (335M vs 334M); the table follows the published order. Counts are estimates, not exact census figures. The selector codes are `EN · ZH · HI · ES · AR · FR · PT · RU · DE · JA · IT`.

Every locale has localized copy, navigation, Overview, contact copy, footer, title/description, OG/Twitter metadata, JSON-LD (`inLanguage`, descriptions, amenity names, image captions), gallery captions and the prefilled dossier mailto, plus hreflang alternates including `x-default`.

The gallery count and filter counts use locale-aware plural forms: Arabic (1 / 2 / 3–10 / 11+), Russian (1 / 2–4 / 5+), Hindi (1 / plural), and invariant forms for Chinese and Japanese.

## 6. SEO, canonical URLs and indexing

Pages include canonical URLs, OG/Twitter cards, JSON-LD (`Organization`, `WebSite`, `WebPage`, `Place`, `BreadcrumbList`), hreflang, descriptive metadata and image alt text.

- **Current base URL:** `https://fernangz.github.io/palaciobelavista.com`
- **Current canonical URLs:** root `/`, locale `/{code}/`.
- `hreflang` alternates use the same 11 URLs, with `x-default` pointing at the English root.
- `og:url`, `og:image`, Twitter image and all JSON-LD URLs use the same GitHub Pages base.
- When the final domain is connected, replace the base in all 11 pages and in JSON-LD (canonical, hreflang, OG, Twitter, schema). A project-wide search for `https://fernangz.github.io/palaciobelavista.com` is the complete checklist.

**Indexing is intentionally disabled:** `robots.txt` disallows all; every page has `noindex, nofollow, noarchive, nosnippet, noimageindex`; explicit googlebot/bingbot meta; `X-Robots-Tag` in `_headers`/`vercel.json`; sitemap absent. To re-enable: allow crawlers, replace noindex on all eleven pages, remove `X-Robots-Tag`, and restore a sitemap.

## 7. Last-modified metadata

Every page carries a visible-to-machines timestamp in the head:

```html
<meta name="lastmod" content="2026-11-21T12:54:00+01:00">
```

- It records the **publish time of the current push**, in ISO 8601 with the `Europe/Lisbon` offset.
- It is not generated automatically. Update it on every publish, ideally to the commit/push time, and keep all eleven pages in sync.
- GitHub Pages also returns its own `last-modified` response header. The meta tag is for page-level metadata; the header reflects the deployed file.
- JSON-LD `dateModified` is set to the same calendar date.

## 8. Lighthouse results

Final **pre-noindex, pre-restructure** audit (Chrome 142, Lighthouse 13.6, mobile emulation, `--disable-gpu`), on the six-locale version:

| Category | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | **100** | **100** |
| Accessibility | **100** | **100** |
| Best practices | **100** | **100** |
| SEO | **100** | **100** |

| Metric | Mobile | Desktop |
| --- | ---: | ---: |
| FCP | 1.1 s | 0.3 s |
| LCP | 1.1 s | 0.3 s |
| TBT | 20 ms | 0 ms |
| CLS | 0 | 0.015 |
| Speed Index | 1.1 s | — |

The eleven-locale, folder-based version has **not** been re-audited. The new pages reuse the same CSS, images and JS, but embedded CJK/Devanagari subsets and RTL layout change text metrics and document weight. Re-run Lighthouse on at least `/`, `/fr/`, `/ar/`, `/ja/` and `/hi/` before launch. A fresh SEO run may flag `is-crawlable` because noindex is intentional.

Reproduce:

```bash
npx lighthouse https://fernangz.github.io/palaciobelavista.com/ \
  --chrome-flags="--headless=new --no-sandbox --disable-gpu" \
  --output=html --output-path=./lighthouse-mobile.html
npx lighthouse https://fernangz.github.io/palaciobelavista.com/ \
  --preset=desktop \
  --chrome-flags="--headless=new --no-sandbox --disable-gpu" \
  --output=html --output-path=./lighthouse-desktop.html
```

**Improvements retained:** responsive AVIF/WebP/JPEG with dimensions; poster/image preload where useful; inline subset fonts; static map (no iframe); click-to-load film; single small vanilla JS; no analytics/third-party; removed reveal/clip effects and `content-visibility`; stable aspect ratios; reduced TBT/CLS. On macOS headless, `--disable-gpu` avoids a spurious GPU-teardown long task.

## 9. Assets

- 20 gallery photographs in AVIF/WebP/JPEG at multiple widths, regenerated from the clean sources supplied in `assets/pictures/` (source folder kept out of the published repo). The garden-walk image was already clean and has no matching source file, so it was retained. Five photographs were removed in the 28 November review.
- Original clean source photography lives in `assets/pictures/` and is kept out of the published repo; only the responsive derivatives are committed.
- Film `assets/video/palacio-belavista.mp4`, 42 s H.264 fast-start; 1:1 entrance-hall poster in AVIF/WebP/JPEG; `palacio-belavista-en.vtt`.
- Static sepia-toned antique area map in JPEG at three widths with a large decorative circle above the centre, not centred on the palace.
- OG card `assets/img/og-image.jpg` (1200×630) in the postcard system with the supplied emblem; favicon, Apple touch and PWA icons derived from the same emblem.
- Video QR in `qr/palacio-belavista-play-qr.svg` and high-resolution `.png`, black on white with the caption “SCAN TO DISCOVER THE PALACE”, pointing to `https://palaciobelavista.com/?play`. The QR decodes correctly; the custom domain must resolve before the file is sent to print.
- Fonts are embedded as subsets; `FONT-LICENSES.md` records the Noto licences.
- Unused wide hero image variants and the duplicate `favicon-48.png` were removed after the page restructure; the remaining asset set is fully referenced. The supplied postcard artwork stays outside the published assets.
- Original masters/build pipeline are outside this publishing repo.

## 10. Contact and dossier

There is no contact form and no visible email address. The contact section gives the address, appointment note, small area map and a **Request the full dossier** button. The button is a `mailto:palaciobelavista@gmail.com` link with a prefilled subject and body, localized per page, that asks for more information about the property and the full dossier. No analytics or tracking.

> The email domain depends on `palaciobelavista.com`, which is not yet registered or delegated. Until it is, the mailto link cannot deliver mail even though it opens correctly.

## 11. Deployment

### GitHub Pages, for now

- Source: `main` / repository root; `.nojekyll` present.
- Live: https://fernangz.github.io/palaciobelavista.com/
- Folder URLs `/fr/`, `/ja/`, `/ar/`, etc. are served by GitHub Pages from each `index.html`.
- **Propagation:** after `git push origin main`, GitHub Pages builds the site and the Fastly CDN refreshes. Expect roughly 1–10 minutes. The response header `last-modified` and a hard refresh/incognito window are the reliable checks. `Cache-Control` on HTML is `max-age=600`, so an edge or browser cache can hold the previous page for up to ten minutes after the build.
- `lastmod` is a static meta value, not an automatic deployment signal. Update it when publishing.
- GitHub Pages ignores `_headers` and `vercel.json`; noindex meta + `robots.txt` are the effective controls there. `X-Robots-Tag`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy` only take effect on a host that reads those files (Netlify/Vercel).
- `CNAME` is absent and no custom domain is configured in Pages yet.

### Moving to the final domain

1. Register `palaciobelavista.com` and configure DNS (GitHub Pages apex A/AAAA records or an ALIAS/ANAME; `www` as a CNAME).
2. Add a `CNAME` file containing `palaciobelavista.com`.
3. Enable the custom domain in the repository’s Pages settings and wait for the TLS certificate.
4. Replace `https://fernangz.github.io/palaciobelavista.com` with `https://palaciobelavista.com` in all eleven pages: canonical, hreflang, `og:url`, `og:image`, Twitter image, JSON-LD URLs and `@id` values.
5. Confirm the Gmail mailbox is monitored, then test the dossier mailto link end-to-end.
6. Re-test old links, the language switcher and the canonical/hreflang set after the domain switch.

## 12. Task recap

1. Audited supplied palace photography/film; selected the gallery set.
2. Removed visible third-party watermarks via seam-crop/blend; produced AVIF/WebP/JPEG derivatives.
3. Compressed film to H.264, generated poster and VTT.
4. Art direction: Noto Serif + Noto Sans, cream/ink/brass, mobile-first editorial layout.
5. Built the original editorial sections: hero, palace, architecture, interiors, craft, garden, film, gallery, private viewings, map, FAQ and form.
6. Gallery: masonry/carousel, filters, hover light, lightbox, keyboard/swipe, responsive variants.
7. Film: poster/play treatment, native video dialog, captions.
8. Replaced Google Maps with a static map plan and brass pin.
9. Form: accessible fields, consent, honeypot, mailto fallback/static endpoint (later removed in favour of the dossier mailto).
10. SEO: canonical, OG/Twitter, JSON-LD, image metadata, hreflang, sitemap.
11. Accessibility: 16px floor, contrast, 44px targets, skip link, focus, landmarks, keyboard dialogs, reduced motion.
12. Header: permanent cream over the postcard cover; hairline rule; fixed compact height.
13. Added French, Portuguese, Spanish, German and Italian with localized metadata/JSON-LD/switchers.
14. Responsive fixes: tablet footer, German hyphenation, no overflow, localized counts/hints.
15. Performance: inline fonts, optimized images, deferred JS, static map, no third-party; Lighthouse 100s.
16. Renamed Boavista → Belavista → **Palacio Bela Vista**, including social card/schema/translations. The domain, repository and email retain the compact `palaciobelavista.com` form because DNS names and local-parts cannot contain spaces.
17. Produced a single-file French export with images/film/captions/fonts/map/icons embedded (kept outside this publishing repo).
18. Full-page desktop/mobile screenshots stitched to avoid Chrome’s 16k duplication.
19. Moved only the final site contents into this repo; committed and pushed.
20. Disallowed all crawlers, added noindex to every page, removed the sitemap, enabled GitHub Pages.
21. Moved every locale from root `xx.html` to `xx/index.html`; updated assets, JS, favicons, manifest, canonicals and hreflang.
22. Added Japanese, Simplified Chinese, Arabic, Russian and Hindi pages with localized metadata, body copy, gallery captions, contact copy and JSON-LD.
23. Sorted the language selector by total speakers (Ethnologue 2026): EN, ZH, HI, ES, AR, FR, PT, RU, DE, JA, IT.
24. Added RTL layout support and script-specific Noto fonts for Arabic, CJK, Devanagari and Cyrillic.
25. Added `<meta name="lastmod">` to every page and documented the GitHub Pages propagation window and eventual custom-domain migration.
26. Switched the whole site to Noto Serif + Noto Sans, with script-specific Noto faces and regenerated subsets for all eleven locales and the OG card.
27. Restructured every locale into Header → Video → Gallery → Property identity → Characteristics → Craft → FAQs → Contact → Footer; removed the form and added the localized full-dossier mailto.
28. Removed unused wide hero image variants and `favicon-48.png`, and rechecked every remaining asset against the published references.
29. Implemented the postcard design system: engraved emblem, cream split panels, serif body copy, brass rules, two-line wordmark, “Private residence available to purchase”, and a dark gallery/footer contrast.
30. Added the `/?play` postcard QR deep link and regenerated the OG card and favicons in the postcard system.
31. Updated the property facts from dossier v04: 1,036.68 m² reported area, 488.49 m² plot, 25 rooms, 12 bedrooms, 1783, garden and two terraces, price upon request; documented the unconfirmed bathroom schedule and floor count.
32. Replaced the portrait video poster with a 1:1 entrance-hall crop and redesigned the play control as a cream-and-brass editorial plaque; on mobile the poster now leads the cover.
33. Removed the scroll-driven header state so the navigation and menu control keep the same height and treatment from first paint.
34. Added a selection and cursor policy: UI chrome/media are non-selectable, body copy stays selectable, and interactive elements carry pointer, zoom-in or disabled cursors.
35. Applied the confirmed review: Video → Gallery → Overview → Contact; removed Property, Craft and FAQ; removed gallery filters/count; replaced the mark with the supplied SVG emblem; moved the map to Contact as an antique area view without a pin; removed visible email, coordinates and price; switched mailto to `palaciobelavista@gmail.com`; simplified the footer and kept all eleven languages.
36. Reduced the header/menu emblem, enlarged the cover emblem, and regenerated the favicon, Apple touch and PWA icons from the supplied SVG.
37. Replaced the gallery, poster and OG photography with derivatives made from the clean watermark-free sources in `assets/pictures/`; kept the original sources outside the published repo.
38. Applied the 28 November French review: new home signature; three-line gallery note; removed five gallery photographs and visible captions; new property presentation and eleven-field Overview; moved and enlarged the dossier CTA; removed the contact address and dossier button; added the private-viewing CTA and map target; generated the black-and-white video QR in SVG and PNG.
39. Added the expanded palace history to the property presentation and reordered the 20 gallery images: façade, entry, living rooms, views, main staircase, roof details, garden, azulejos.
40. Increased the Overview paragraph size to 1.2rem, removed the documentation caveat and set the desktop title on one line.
41. Changed the gallery from column-flow masonry to a row-major square grid, so images read 1-2-3 then 4-5-6.
42. Swapped the music room ahead of the drawing room in the gallery sequence.
43. Removed the 8-14ch heading caps so section titles use their full text column.
44. Scoped the full-width rule to h2-h4 so the two-line “Palacio / Bela Vista” H1 remains unchanged.
45. Rebuilt the contact map from the requested z15 view in a sepia old-map style, with a large decorative circle above the centre and no location pin.
46. Restored the variable-height masonry gallery and distributed items round-robin across columns, so the sequence reads left-to-right. Fixed the desktop gallery title to the full column width.
47. Removed the lightbox title and detail caption, leaving the image, count and navigation.
48. Set the antique map caption to 1rem padding with zero margin.
49. Removed the “Viewing enquiries.” line from Contact.
50. Added the stone fountain to the property introduction and specifications.
51. Removed the “History. Beauty. A home like no other.” line and set the home signature in italic.
52. Removed the decorative dot from the Gallery and Contact eyebrow labels.
53. Changed the Gallery eyebrow to the direct label without the article in every locale.
54. Removed the three-line gallery note and let the title occupy the full width.
55. Replaced the column masonry with justified rows: horizontal images receive wider slots, portrait images narrower slots, and each row fills the width.
56. Folded the fountain into the Outdoor spaces value and removed the separate Fountain row.
57. Tightened the contact map to a closer view, reduced the river, and moved the large circle onto the palace location slightly off-centre.
58. Removed the address line from the menu footer, leaving the language selector.
59. Matched the reference first section: horizontal emblem/wordmark lockup, wider panel, larger photo, left-aligned copy and a tighter signature line.
60. Made the `?play` deep link close the film dialog automatically when the video ends; normal playback is unchanged.
61. Hid the fixed site header below 1080px and removed its reserved top spacing.
62. On the `?play` deep link, closing the film now scrolls back to the `.postcard-mark` emblem.
63. Removed the film section’s block padding below 1080px and simplified the mobile brand rules; the title now scales fluidly at narrow widths.
64. Added `play-mode` for `?play`; below 1080px it permanently hides only the film poster button, leaving the section and emblem visible. Closing the film still scrolls to the emblem.
65. Set the sub-1080 film section to 1.5rem block padding and removed the extra page-video offset.
66. Below 1080px in `?play` mode, hid the entire poster column, leaving the copy-only section; it stays hidden after closing.
67. Marked the reported area as approximate in every locale.
68. Relabelled Rooms as Rooms / spaces (25); Bedrooms remains 12.
69. Restored Rooms/Pièces and Bedrooms/Chambres, rounded the area to 1,037 m², and simplified Outdoor spaces to “Garden, stone fountain and terraces” / “Jardin en terrasses avec fontaine en pierre.”
70. Archived the previous full site under `/archive/` and launched the new landing version with the entrance-hall image, film, centred brand lockup, sale status, Contact and footer bottom without Back to top.
71. On mobile, placed the brand/copy block above the film image.
72. Changed the landing background to #dac6bc.
73. Added a Contact dialog with the Web3Forms first-name, last-name, phone, email and message fields, localized labels and inline success/error feedback.
74. Versioned `landing.css`/`landing.js` query strings to bypass stale CDN copies of the contact script.
75. Unified the video and contact dialog styling, removed the film label and fitted the video dialog to the portrait film.
76. Restored matching dialog titles: “Video” on the film dialog and “Contact” on the form dialog.

## 13. Credits

Photography/film from the palace archive. **Noto Serif**, **Noto Sans** and the script-specific Noto families under SIL OFL; see `FONT-LICENSES.md`. No third-party analytics/advertising/cookies/tracking. Website copy, photography and film remain property of Palacio Bela Vista; code not licensed for reuse without permission.
