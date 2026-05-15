---
name: lyko-landscapes-design
description: Use this skill to generate well-branded interfaces and assets for Lyko Landscapes, the fine-art photography portfolio of an amateur photographer working in cityscapes, travel, and street. Either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

The system is monochrome and image-first: warm paper, deep ink, no chromatic accent. Display in Cormorant Garamond Light, UI in Manrope, mono (EXIF only) in JetBrains Mono. Two modes — light for written pages, dark for galleries and the lightbox. The chrome is intentionally quiet so photographs do all the work.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc.), copy assets out and create static HTML files for the user to view. Always link `colors_and_type.css` rather than redeclaring tokens. For full pages, model on the `ui_kits/website/` patterns — top nav, generous gutters, hairline dividers, photographs at full width on the page grid.

If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions (audience, surface, whether it's editorial vs print-shop vs gallery-view), and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick references

- **Tokens** — `colors_and_type.css`
- **UI patterns** — `ui_kits/website/` (`components.jsx`, `pages.jsx`, `styles.css`)
- **Content voice** — README → CONTENT FUNDAMENTALS
- **Visual rules** — README → VISUAL FOUNDATIONS
- **Iconography** — README → ICONOGRAPHY (Lucide, 1.5px stroke)

## Hard rules
- No chromatic accent. Monochrome only. Differentiation via opacity and weight.
- No emoji. No gradients as backgrounds (only as edge scrims over photos).
- No drop shadows on photographs. There is exactly one shadow in the system — the lightbox close-button halo.
- No rounded corners except the single "View prints" pill.
- No "we". First-person singular only.
- Imagery uses cool shadows, neutral mids, slightly warm highlights. Grain is intentional.
