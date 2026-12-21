<!-- MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. -->
# Momentra — reimagined event booking website


> **Owned by [Manav Portfolio](https://manavportfolio.in)** — published under the
> manavportfolio.in domain. Personal project by Manav Tyagi. Educational and
> inspirational viewing is welcome; any other use requires prior written
> permission — contact [contact@manavportfolio.in](mailto:contact@manavportfolio.in) first.

A fresh, elegant one-page site for **Momentra**: event design and booking for weddings,
private celebrations, corporate events and cultural evenings.

> **Property of [manavportfolio.in](https://manavportfolio.in)** · Designed and built by Manav Tyagi.

> **Skills:** managed from the central book `MP-Design-Rull-Book` — the source of truth for every skill. Don't edit `skills/` here; update the book and run `node scripts/sync-skills.mjs --apply`.

The section structure follows the supplied reference (hero, about, occasions, signature
themes, gallery, testimonial, enquiry, footer), but the design is entirely new:

- **Colours** — Champagne Gold: near-black chocolate (`#2E1A05`), cocoa (`#5C3311`), bronze (`#A66B2E`), champagne gold (`#D1A450`), pale gold (`#F2D7A4`) and cream (`#FFF5E1`). Gold is reserved for actions; chocolate carries text and dark surfaces.
- **Typography** — Fraunces (elegant serif display) paired with Manrope for interface text.
- **Signature** — an arch motif used in the logo, hero/about photo crops, and the builder floor plan.
- **Custom planner** — everything is customisable: occasion, theme, floor plan (ballroom, garden lawn, terrace, banquet, conference), flowers and floral density, entry gate (floral arch, carved royal, light tunnel, greenery, marigold toran), stage and backdrop (classic, floral arch, LED screen, lounge — optionally personalised with your names), floor seating (round tables, long banquet, theatre rows, lounge clusters), lighting, table and linen styling, guest count and add-ons. The floor-plan diagram redraws for your seating, stage style and gate; the palette, written summary, indicative estimate and itemised breakdown update live and flow into the enquiry form. Every choice can also be deep-linked, for example `builder.html?theme=royal&entry=carved&stage=led&seating=lounge&name=Aarav%20%26%20Meera`.

## Pages

The site is a small multi-page website. Every page shares the same header/footer
(`assets/css/styles.css` and `assets/js/app.js`), and the current page is marked in
the nav with `aria-current="page"`. Layout containers are split by section: the hero, header and footer run at a full
1950px width for immersion, while every other section uses a tighter 1350px measure
(comfortable margins on very wide screens).

The home hero is a full-viewport film (muted autoplay, poster and photo
fallback underneath, parallax on scroll, paused for reduced-motion) with the
reference-style centred layout: transparent overlay navbar with the logo centred
above the nav row, floating arch portrait photos, a date-style line and the headline
bleeding off the bottom edge. The hero alternates two Pexels clips as a two-scene
film; each scene crossfades in with its own headline and supporting line, and a small
film control (`01 / 02`, Pause film) lets visitors stop the rotation. Hero videos:
"Elegant Wedding Celebration at Reception Dinner" by Alexander Mass and a second
Pexels celebration clip (free licence). The same transparent navbar sits over every
subpage's dark hero and turns into a solid paper bar on scroll.

The navbar has two mega menus: **Occasions** opens four
category columns (Weddings, Private celebrations, Corporate events, Festivals) whose
links either filter `occasions.html?cat=…` or deep-link into the builder, plus a
featured planner card; **Themes** opens all six theme pages with thumbnails and
palettes. On mobile (≤1080px) the mega menus become tap-to-expand accordions inside
a scrollable menu panel.

The footer is a "champagne garden" masthead: a giant Momentra wordmark beside a framed
enquiry panel with a working newsletter form (validated in-page), then a numbered
directory — 01 Studio (with socials), 02 Explore, 03 Themes (all six theme pages),
04 Occasions, 05 Contact info — and a bottom bar with Privacy, Terms, credit and a
back-to-top link. Behind it all, a slow animated background drifts: a champagne aura,
three breathing arch outlines, a travelling light sweep and a hairline of light along
the top edge. All motion is transform/opacity only and stops under reduced motion.

| File | Screen |
| --- | --- |
| `index.html` | Home: large hero, about, occasions, themes, builder, gallery, story, enquiry CTA |
| `about.html` | About Momentra: story, stats, how we work, client story |
| `occasions.html` | All occasions with category filters |
| `themes.html` | All six signature themes |
| `themes/*.html` | Individual theme pages: royal-heritage, botanical-garden, pastel-soiree, modern-conference, sunset-terrace, festive-lights |
| `builder.html` | Theme + floor-plan builder with live estimate |
| `gallery.html` | Full gallery with filters and lightbox |
| `stories.html` | Client story (Mrs Riya Kashyap) |
| `contact.html` | Enquiry form with WhatsApp/email send links |
| `404.html` | Branded not-found page |

The gallery itself ("Moments we have staged", on Home and the Gallery page) is an
auto-rotating 3D coverflow: the centre photograph faces front while neighbours recede
at an angle in perspective. It auto-advances every 3.2s (pausing on hover/focus, while
off screen, and not at all under `prefers-reduced-motion`), supports arrows, dots,
swipe/drag and ← → arrow keys, and the category filters above it rebuild the deck.
The current photograph's title, category and an `01 / 12` counter sit above the fan.
Clicking a side photo brings it to centre; clicking the centre photo opens the lightbox.

Links are wired between screens: occasion cards link into the builder with presets
(for example `builder.html?occasion=birthday&theme=pastel&floor=terrace`), theme cards
open the individual theme page, and each theme page's "Build with this theme" button
opens the builder pre-loaded with that theme, its suggested floor plan and florals.
The builder's "Enquire with this design" button carries your design summary into the
contact form pre-filled. Footer service and quick links point at the same pages.

The builder page is a two-tone design studio: a sticky live card (theme world, floor plan,
palette, summary, estimate and itemised breakdown) beside four numbered chapters —
**01 The celebration** (occasion, guests), **02 The world** (theme, flowers), **03 The
room** (floor plan, names, stage, entry, seating) and **04 The finish** (lighting, linen,
floral density, add-ons). Themes are arch-cropped image tiles with palette dots; the rest
are compact chips. The controls form a two-column grid on wide screens and a single column
on small ones, and the card stops being sticky on short viewports. The floor plan is a
small interactive 3D room drawn by a hand-rolled orthographic renderer: drag to orbit,
shift-drag to pan, scroll or pinch to zoom, use the toolbar or arrow keys, T for the top view
and double-click to reset. It can auto-orbit and expand to a fullscreen view, and it reacts
to the whole studio: seating and stage geometry, the entry gate, theme and flower palettes,
linen colours, floral density, and hanging fairy lights, candles or uplighting.

The Studio band on Home is the dark counterpoint to the light sections: a split with
the studio heading, copy, feature list and 15+ years line on one side and a deck of
four arch-framed cards (Weddings, Private, Corporate, Festivals) linking to their
occasion filters. The Themes grids on Home and `themes.html` are arch "portals": tall
image windows with the theme name, description, palette dots and price layered over a
chocolate gradient, and each filter pill shows how many themes it holds. Every theme has a
`cat` in `THEMES`, so `themes.html?cat=corporate` opens pre-filtered to Modern
Conference.

Every page opens with a curtain preloader: twin chocolate panels with a gold seam
part from the centre to reveal the page (Momentra arch mark and filling bar while
closed). It honours `prefers-reduced-motion`, locks scrolling only until it opens,
and has a 4.5s failsafe in case `app.js` ever fails to load.

## Run it

No build step. Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Deploy by dropping the folder on any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages).

## Edit content in one place

Everything editable lives at the top of `assets/js/app.js`:

- `CONFIG` — phone number, WhatsApp digits, enquiry email used by the form success links.
- `THEMES`, `FLOORS`, `FLOWERS`, `ADDONS` — builder options, base prices and per-guest rates behind the estimate.
- `OCCASIONS` — occasion cards, their categories, starting prices and suggested theme/floor.
- `GALLERY` — gallery photographs, captions and filters.

Static copy (hero, about features, testimonial, footer) is in `index.html`. The stats
(500+ events, 15+ years) and the Mrs Riya Kashyap testimonial are carried over from the
reference supplied — update or remove them there if needed.

## Editorial pass

The latest pass tightened type, motion and detail across the site:

- **Self-hosted fonts** — Fraunces and Manrope are served as two variable WOFF2 files from `assets/fonts`, preloaded in every page. No Google Fonts request remains.
- **The home hero is a two-scene film** — the garden and banquet clips alternate, each with its own headline and line, a progress hairline, and a Pause/Play control. Phones stream 540p renditions from `assets/video`; desktop keeps the full-quality source.
- **Section signatures** — a dark "Four chapters, one evening" process band on Home, a palette library on Themes, a pull quote on Occasions, and a story meta line on Client stories.
- **Builder** — a chapter rail in the live preview (01 Celebration → 04 Finish) that follows the section in view, and a Download plan button that exports the 3D plan as a standalone SVG.
- **Inner-page heroes** now carry an arch-framed portrait inside the halo and the masthead rail (breadcrumb + `NN / 07`). Theme pages share the same rail over their photographic hero.
- **Section signatures** deepen the pages: an atelier index on About, a featured theme spread and palette library on Themes, an asymmetric arch moodboard on every theme page, the home gallery masthead on the Gallery page, a story timeline on Client stories, a framed enquiry form on Contact, and an arch gallery of occasion cards on Occasions.
- **Brand assets** — Champagne Gold favicon and apple-touch icon, plus per-page Open Graph cards in `assets/img/og`. The `og:image` paths are relative; make them absolute when the site is deployed.

## Enquiries

The form validates name, phone and date, saves the enquiry to `localStorage`
(`momentraEnquiries`), and gives the visitor a reference (for example `MMT-7K2P9`) plus
working **WhatsApp** and **email** send links pre-filled with the brief. Connect a real
backend later by posting to the same fields in `handleSubmit` in `app.js`.

## Photos

Photographs are Unsplash stand-ins in slots sized for real Momentra photography. Replace
the URLs in `index.html` and the `img` fields in `app.js` with your own images; keep the
`alt` text descriptive. Photography credit: Unsplash contributors.

## Design notes

Built using the skills from `MP-Design-Rull-Book`, principally:

- **Hallmark** — token-only colours/type, no invented metrics beyond what the reference supplied, hero content visible above the fold, reduced-motion support.
- **Unslop** — quiet chrome with one rich moment (the photographs and the dark builder panel), sentence-case labels, no gradients/glows/emoji, one icon style.
- **21st-ui-build** principles — consistent container, spacing scale and control states, keyboard-visible focus.

A final styling pass tightened the whole site around those rules:

- **Paper, not flat colour** — a near-white grain texture over every light surface and the dark bands, plus one photographic grade across all imagery.
- **Editorial section heads** — a full hairline rule marked by a single bronze tick, with the heading and intro set as a two-column masthead.
- **Still photography** — hover no longer zooms or lifts cards; a blush frame, deeper shadow or a warmer gradient does the work instead.
- **One clear action per card** — repeated filled buttons became quiet bronze text links with a shifting arrow; the occasion cards now read as content first.
- **Arches used with purpose** — theme portals keep their arch window and gain a top-centre index pill; decorative outlines stay inside their sections and never cross copy, and they retire on mobile.
- **Solid, quiet chrome** — the scrolled header is solid paper with a hairline base rather than translucent glass; disabled, hover and focus states are defined for every control.
- **Mobile filter rail** — filters scroll in one compact row at the container edge instead of stacking into four ragged lines.
- **A living footer** — the champagne-garden background is built from the same arch motif as the site, not a new shape; the directory is numbered like an editorial index, and the wordmark appears only once.

Accessibility: skip link, labelled filters with `aria-pressed`, native `<dialog>` lightbox
with keyboard navigation, visible focus rings, and `prefers-reduced-motion` handling.

## Tech stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5, semantic sections, per-page meta + Open Graph |
| Styles | CSS3 with custom properties, grid/flex, `clamp()` fluid type |
| Scripting | Vanilla JavaScript (`assets/js/app.js`), no framework |
| Fonts | Self-hosted Fraunces + Manrope variable WOFF2 |
| 3D plan | Hand-rolled orthographic renderer (no 3D library) |
| Video | Pexels hero film, local 540p renditions for phones |
| Storage | `localStorage` for enquiries (demo layer) |
| Build | None |

## Project structure

```
Momentra/
├── index.html                  # Home
├── about.html                  # About Momentra
├── occasions.html              # All occasions, filterable
├── themes.html                 # All six signature themes
├── themes/
│   ├── royal-heritage.html
│   ├── botanical-garden.html
│   ├── pastel-soiree.html
│   ├── modern-conference.html
│   ├── sunset-terrace.html
│   └── festive-lights.html
├── builder.html                # 3D planner + live estimate
├── gallery.html                # Full gallery
├── stories.html                # Client story
├── contact.html                # Enquiry form
├── 404.html                    # Branded not-found page
│
├── assets/
│   ├── css/styles.css          # Tokens + every component
│   ├── js/app.js               # Renderers, builder state, 3D plan, hero film
│   ├── fonts/                  # Fraunces + Manrope variable WOFF2
│   ├── img/og/                 # Per-page Open Graph cards
│   └── video/                  # Hero film renditions
│
└── README.md                   # ← You are here
```

## Browser support & performance

- Modern evergreen browsers (Chrome, Safari, Firefox, Edge). Uses `aspect-ratio`, native `<dialog>`, `backdrop-filter` and CSS custom properties.
- Images are lazy-loaded with intrinsic `width`/`height` to avoid layout shift; fonts are preloaded.
- All motion is transform/opacity only and is disabled under `prefers-reduced-motion`; the hero film and the 3D auto-orbit stop too.
- The preloader has a 4.5s failsafe so the page is never trapped if `app.js` fails.

## Deployment

The site is fully static: upload the folder to Netlify, Vercel, GitHub Pages, Cloudflare Pages or any cPanel `public_html` and serve `index.html` as the root document.

```bash
python3 -m http.server 8000   # local check of exactly what gets deployed
```

The `og:image` paths in each page's `<head>` are relative; make them absolute once the final domain is live. Owned and maintained by [manavportfolio.in](https://manavportfolio.in).

## Skills

Project skills live in [`skills/`](skills/) at the root of this project. Add new
skills and updates there first; they are later synced into the main rule book,
[`MP-Design-Rull-Book`](https://github.com/Manav9495/MP-Design-Rull-Book).

## Credits & license

- **Design & development:** Manav Tyagi / [manavportfolio.in](https://manavportfolio.in)
- **Photography:** Unsplash contributors (stand-ins; replace with Momentra photography)
- **Hero film:** Pexels (free licence)
- **Fonts:** Fraunces and Manrope, self-hosted (SIL Open Font License)

Copyright (c) 2026 Manav Tyagi · manavportfolio.in · contact@manavportfolio.in

---

**Property of [manavportfolio.in](https://manavportfolio.in)**

## Licences

This repository is **mixed-license and source-available** - it is not open source.
The root [`LICENSE`](LICENSE) is the primary project licence (PolyForm Noncommercial 1.0.0); other Manav
Portfolio licences apply only to the content types described below, and
third-party material always keeps its original licence.

| Licence | How it applies to this project | Details |
| --- | --- | --- |
| ManavPortfolio Proprietary | Screens, flows, branding and copy in this repository are Manav Portfolio property. Educational and inspirational viewing is welcome; copying, redistribution or commercial reuse requires prior written permission. | [licensing-proprietary](https://manavportfolio.in/licensing-proprietary.html) |
| PolyForm Noncommercial | The website/application code in this repository may be run, copied and modified for noncommercial purposes. Commercial use requires prior written permission. | [licensing-polyform](https://manavportfolio.in/licensing-polyform.html) |
| CC BY-NC 4.0 | Applies to Manav Tyagi's original skill instructions and prompt collections; imported third-party skills keep their own licences (see THIRD-PARTY-NOTICES.md). | [licensing-cc-by-nc](https://manavportfolio.in/licensing-cc-by-nc.html) |
| CC BY-NC-ND 4.0 | Reference only — applies to original illustrations if any are added to this repository. | [licensing-cc-by-nc-nd](https://manavportfolio.in/licensing-cc-by-nc-nd.html) |

- Imported skills, libraries, fonts, icons and images keep their upstream licences
  and attribution - see [`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md).
- Skills are synced from the central
  [Manav Design Rule Book](https://github.com/Manav9495/MP-Design-Rull-Book);
  see [`RULE-BOOK.md`](RULE-BOOK.md).

For licensing or collaboration enquiries, write to
[contact@manavportfolio.in](mailto:contact@manavportfolio.in).

Copyright (c) 2026 Manav Tyagi · [manavportfolio.in](https://manavportfolio.in) · contact@manavportfolio.in

