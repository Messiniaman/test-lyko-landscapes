# Lyko Landscapes — Website UI kit

A click-through prototype of the full photography site. Open `index.html`.

## What's mocked

- **Home** — full-bleed 4-image hero carousel (auto-advance + manual), gallery preview grid, selected projects strip, signature, footer.
- **Galleries index** — Colour and Black-and-White entry points with cover photos.
- **Gallery view** — masonry grid; clicking any photo opens the **lightbox** (close / prev / next, EXIF + title shown, slide count). Keyboard: `←`, `→`, `Esc`. Mode auto-flips to dark.
- **Journal** — list of editorial entries, each with cover, date, title, dek.
- **Projects** — ongoing series listing, with year ranges and image counts.
- **Prints** — print shop with print specimens (paper, edition, sizes, prices).
- **About** — bio, equipment list, exhibitions, press.
- **Contact** — hairline form fields.

## Files

| File | Role |
| --- | --- |
| `index.html` | Shell — loads React + Babel and the JSX modules |
| `styles.css` | Site-specific layout/utility CSS (uses tokens from `colors_and_type.css`) |
| `data.js` | All photo metadata, journal entries, projects, prints |
| `components.jsx` | `Nav`, `Footer`, `Lightbox`, `PhotoCard`, `Icon`, primitives |
| `pages.jsx` | `Home`, `Galleries`, `Gallery`, `Journal`, `Projects`, `Prints`, `About`, `Contact` |
| `app.jsx` | Router (hash-based), theme switching, lightbox controller |

## Click paths to try

- Home → **Galleries** → "Colour" → click any photo → arrow through lightbox.
- Home → **Prints** → click a print to see specimen detail.
- Home → **Journal** → click an entry.
- Top-right → toggle theme (sun/moon icon) — overrides the auto theme.

## Known gaps

- Images are Unsplash placeholders — the real Lyko Landscapes catalogue replaces these.
- Carousel filmstrip / load-more pagination is not implemented (out of scope for a UI kit).
- Print checkout/cart is a single-step illusion (button shows a confirmation; no real cart).
