# Lyko Landscapes — Design System

A design system for **Lyko Landscapes**, the **fine-art photography portfolio** of an amateur photographer working in **cityscapes, travel, and street**. The site is positioned as a private gallery on the internet — image-first, monograph-quiet, with the chrome receding so the work reads as work, not content. Prints are a first-class object: editioned, signed, with paper and size called out the way a gallery would.

This is a brand-new project (no existing codebase, Figma, or product assets were provided). The system below is built from the brief, the two reference sites listed, and conventions of photographer-portfolio design.

---

## Sources & references

Provided by the user:

- **Brand name** — "Lyko Landscapes"
- **Subjects** — cityscapes, travel, street photography
- **Pages required** — Home, Galleries (B&W + Colour), Journal & Projects, Prints, About, Contact
- **Front page** — carousel of 4 hero images
- **Galleries** — lightbox pop-outs
- **Targets** — mobile and desktop optimised
- **Tone reference** — minimalist
- **Visual references** —
  - [spencerwynn.com](https://www.spencerwynn.com) (blocked from fetch — direction inferred)
  - [nickpagephotography.com](https://www.nickpagephotography.com) — large hero, very minimal text, navigation as a small list under the title block, signature mark + name as the wordmark

No codebase, Figma, or logo files were attached, so every visual decision is original to this system and should be considered a draft that the photographer can adjust.

---

## Index of this folder

| File / folder | What's in it |
| --- | --- |
| `README.md` | This document — brand context, content + visual foundations, iconography |
| `SKILL.md` | Agent Skill manifest so this system can be invoked as `lyko-landscapes-design` |
| `colors_and_type.css` | CSS custom properties for color, type, spacing, radii, shadow |
| `fonts/` | Webfont files (Cormorant Garamond, Manrope, JetBrains Mono) — currently linked from Google Fonts; flagged below |
| `assets/` | Logo lockups, signature mark, sample placeholder photography, favicons |
| `preview/` | Design-system cards rendered in the Design System tab |
| `ui_kits/website/` | The full photography-site UI kit — `index.html` is an interactive walk-through; components are JSX |
| `slides/` | _(omitted — no slide template was provided)_ |

---

## CONTENT FUNDAMENTALS

The photographer is an **amateur in practice, fine-art in posture**. Copy should read like a small monograph or a gallery wall text — observed, restrained, slightly distant. Captions and short asides do more work than long body paragraphs.

### Voice & tone
- **Quiet, observational, first-person singular.** "I", not "we". The site is one person's work.
- **Specific over poetic.** "Shot from the 38th-floor stairwell, 4:11am" beats "a fleeting moment captured at dawn".
- **No marketing register.** Avoid words like "stunning", "breathtaking", "captivating", "passionate". They flatten the work.
- **Confident, never precious, never anxious.** Statements of fact, not invitations to admire.
- **Short sentences. Generous full stops.** Single-sentence paragraphs are fine and often correct.
- **Print-sale language is plain and specific** — paper stock, edition size, signature, dimensions. No marketing softeners ("limited", "exclusive", "premium").

### Casing
- **Sentence case everywhere.** Page titles, section headers, captions, buttons.
- Exception: the wordmark itself — **"Lyko Landscapes"** — title case.
- Numbers: numerals for camera data (`f/2.8`, `1/250s`, `ISO 400`) and dates (`March 2024`). Spell out under-ten in prose ("three rolls of film").

### Punctuation & typography
- Em dashes (—) with no surrounding spaces for asides.
- Curly quotes (' ' " "), curly apostrophes.
- Avoid exclamation marks. One per year, maximum.
- Photo captions end with a full stop. Single-word labels (locations, dates) don't.

### Examples — write like this

> **Home tagline (under wordmark):** Cities, in the in-between hours.
>
> **Gallery intro (B&W collection):** *Six Blocks, Before Sunrise* — Kreuzberg, 2022–2024. Silver-gelatin scans and digital, printed at the same density.
>
> **Project landing copy:** *Last Trains* — photographs from terminal platforms across Europe. Ongoing since 2023.
>
> **Photo caption:** Holborn, southbound platform. 11:47pm, last Tuesday of October.
>
> **Print specimen copy:**
> > *Holborn, 11:47pm.* 2023.
> > Archival pigment print on Hahnemühle Photo Rag 308gsm.
> > Edition of 12, signed and numbered verso.
> > 30 × 45 cm — £180. 50 × 75 cm — £420.
>
> **About page opener:** Lyko Landscapes is the working name of an amateur photographer based in London. The work is made on foot, mostly before light, mostly alone.
>
> **Contact:** For print enquiries, exhibition requests, or correspondence — hello@lykolandscapes.com. Replies within the week.

### Don't write like this

- ~~"Welcome to my passion project where I capture breathtaking moments from around the globe!"~~
- ~~"Stunning cityscapes that will leave you speechless."~~
- ~~"We offer fine art prints starting at $99."~~ (no "we" — it's one person)

### Emoji
- **None.** The visual language is photographic; emoji would be off-tone. Unicode symbols (→, ©, ·) are fine in tiny ways for navigation, copyright, and metadata separators.

---

## VISUAL FOUNDATIONS

The design language is a single editorial premise: **the photograph is the entire page; the UI is a margin around it.**

### Two modes, equally important
- **Light** (default for marketing, About, Contact, Journal text) — warm paper white background, near-black ink, generous whitespace.
- **Dark** (default for gallery view, lightbox, hero carousel) — near-black background, off-white text, photographs sit on a deep neutral so colour is judged correctly.

The user can toggle, but the site flips contextually too: galleries dim, written pages light up.

### Color
- **Backgrounds** are never pure `#FFFFFF` or pure `#000000`. Paper is `#F6F4EF` (warm), ink is `#0E0E0C` (slightly green-black). Pure white is too clinical for film tones; pure black crushes shadows next to dark photos.
- **No chromatic accent.** The palette is monochrome: warm paper, deep ink, and a quiet gray scale. Differentiation comes from opacity, weight, and position — not hue. The only "accent" tone is a warm graphite (`#2B2520`) that reads as ink at a glance; it is reserved for the line under an active nav item, the underline on a hovered link, and the selected dot in a print-size picker. Never a fill, never a button background.
- **Imagery sits on neutrals**, never on accent colours.
- **No gradients** as backgrounds. Gradients exist only as image-protection scrims (8% black, top-to-bottom) over hero photos behind nav.

### Type
- **Display** — Cormorant Garamond (light, 300). Used for page titles, gallery names, the wordmark wordmark variant. Set tight, with optical kerning.
- **Body & UI** — Manrope (regular 400, medium 500). Wide tracking on small uppercase nav labels (`letter-spacing: 0.18em`).
- **Mono** — JetBrains Mono, only for camera EXIF data (`f/2.8 · 1/250s · ISO 400 · 35mm`).
- **Hierarchy is established by size and weight contrast, not colour.** Headlines are large and thin; body is small and steady.

### Imagery
- **Tonal character: cool shadows, neutral mids, slightly warm highlights.** A consistent grade that reads as London / Berlin overcast more than Mediterranean sun. The site itself should let the photos speak — so the chrome is muted to match.
- **Grain is acceptable, intentional.** Don't smooth it out in compression. JPEGs at q85 with grain intact > q98 with grain crushed.
- **Black-and-white work is true B&W**, not desaturated colour. Deeper blacks, paper-white highlights.
- **Hero carousel** uses full-bleed images, no crop badges or "1 / 4" indicators inside the frame — the counter sits in the bottom-left UI margin.

### Spacing
- 8-px base grid. Spacing scale: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192`.
- Page gutters: `24px` mobile, `48px` tablet, `96px` desktop. Hero photos break the gutter (full-bleed); body content doesn't.
- Vertical rhythm: 96px between sections on desktop; 64px on mobile.

### Borders, radii, shadows
- **Radii** — `0` for almost everything (images, buttons, cards, fields). The grid is rectilinear. Exception: a single 999px pill on the "View prints" CTA in the print-shop module.
- **Borders** — `1px solid` hairlines at `--line` (a 12%-alpha ink). Used sparingly: under nav, between Journal entries, around the print specimen frames.
- **Shadows** — there are none in the default state. Photographs do not get drop shadows. The only shadow in the system is on the lightbox close button (a soft halo so it reads against any image): `0 2px 24px rgba(0,0,0,0.4)`.

### Hover / press states
- **Photo thumbnails** on hover: 200ms ease-out brightness shift, image goes from `filter: brightness(0.92)` to `brightness(1.0)` and the caption fades in from `opacity: 0` to `1`. The image itself does NOT scale.
- **Text links** in body: underline appears on hover (`text-decoration-color: var(--accent); text-underline-offset: 4px`). Text colour does not change.
- **Nav links**: a 1px line draws in under the active item from left to right (250ms ease-out). Inactive items stay plain.
- **Press**: buttons translate 1px down (`transform: translateY(1px)`), no colour change. No shrink.

### Animation
- **Fades and crossfades only.** No slides, no springs, no bounces.
- Hero carousel: 600ms ease-in-out crossfade between images; image holds for 6s.
- Page transitions on the gallery → lightbox open: 240ms opacity + 240ms scale from 0.985 → 1.0 of the lightbox layer (the photo itself is at 1.0 the whole time).
- Easing default: `cubic-bezier(0.2, 0.0, 0.0, 1)`.
- Respect `prefers-reduced-motion: reduce` — all crossfades become instant cuts.

### Layout rules
- The **only fixed element** is the top nav, and it's only fixed once the user has scrolled past the hero. On hero, it sits in the page flow.
- The wordmark always appears top-left; nav links on the top-right. On mobile, nav collapses to a single "Menu" link (no hamburger glyph — the word `Menu`).
- Footer is a single line at the bottom: `© Lyko Landscapes · 2026 · hello@lykolandscapes.com`. No social grid, no link farm.

### Transparency & blur
- **Almost never.** The one place blur appears: the top nav, once it becomes fixed, gets `backdrop-filter: blur(20px) saturate(140%)` and a 70%-opacity background of the current mode's background color. This keeps photos legible under it.
- No frosted cards, no glassmorphism, no translucent modals.

### Image-protection treatments
- **Scrims, not capsules.** Where nav must sit over a photo, a top-edge gradient (`linear-gradient(to bottom, rgba(14,14,12,0.45), transparent 96px)`) protects legibility. Same at the bottom-edge for the slide counter.
- No solid rounded "chips" sitting on photos.

### Cards
- The site is largely cardless. Where cards exist (Journal index, Projects index), a "card" is just: image + 2 lines of text below + 1 hairline above. No background fill, no border around the card, no shadow, no rounding. Cards are demarcated by the grid gap (32px) only.

---

## ICONOGRAPHY

Lyko Landscapes uses **as few icons as possible**, and the ones it uses are quiet.

- **Primary icon set** — [Lucide](https://lucide.dev), 1.5px stroke, current colour. Used for: lightbox close (×), lightbox prev/next (chevrons), carousel arrows, contact-form submit (arrow-right), and the print-shop cart counter.
- **Stroke weight is fixed at 1.5px** site-wide so icons feel one family. Never mix with filled glyphs.
- **No emoji.** Anywhere.
- **No icon font.** Lucide is loaded as inline SVG components so we can control stroke and currentColor inheritance.
- **Unicode used for** — `©` in the footer, `·` as a metadata separator, `→` in inline link affordances ("read the journal →"), `‹ ›` are NOT used — chevron icons are used instead for consistency with the lightbox.
- **The signature mark** — a hand-drawn `LL` monogram acts as a fallback logo at small sizes (favicon, print mark, lightbox bottom-right watermark at 30% opacity). The full wordmark "Lyko Landscapes" is used everywhere else.

### Lucide icons currently used

| Icon | Lucide name | Where |
| --- | --- | --- |
| × | `x` | Lightbox close |
| ‹ | `chevron-left` | Lightbox / carousel prev |
| › | `chevron-right` | Lightbox / carousel next |
| → | `arrow-right` | Contact submit, inline link affordances |
| ⊞ | `layout-grid` | Toggle from filmstrip → grid in galleries |
| ☰ | `menu` | Hidden — we use the word "Menu" instead |
| 🛒 | `shopping-bag` | Prints cart |

Lucide is loaded via CDN in the UI kit (`https://unpkg.com/lucide@latest`). If shipping to production, vendor the SVGs locally.

---

## ⚠️ Substitutions & open questions

- **Fonts** — Cormorant Garamond, Manrope, and JetBrains Mono are all linked from **Google Fonts** as a draft choice. No font files were supplied. If the photographer has a preferred specimen (e.g. a licensed display face like Söhne, Mackay, or Caponi), please send the files and I'll swap them in.
- **Logo** — There is no provided logo. I've created a wordmark using Cormorant Garamond and an "LL" signature monogram as a placeholder. If you want a real designed mark, treat the current one as a stand-in.
- **Photography** — Placeholder hero/gallery images use Unsplash. Replace with real Lyko Landscapes photographs before going live.
- **Reference site #1** (spencerwynn.com) — was blocked from automatic fetch. Direction is inferred from the brief and from nickpagephotography.com. If a specific layout from Spencer Wynn's site is critical, please share screenshots.

---

## See also

- `colors_and_type.css` — the actual token values
- `ui_kits/website/index.html` — interactive walk-through of all 6 pages
- `SKILL.md` — agent skill manifest
