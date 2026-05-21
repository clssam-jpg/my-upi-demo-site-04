# Uniang Plastic Industries — "Precision" Edition

A second design treatment for the Uniang website, alternative to the warm "Industrial Warmth" v3.4 build. Same content, same imagery, completely different design language.

---

## Concept · "Precision Engineered"

**Architectural modernist · technical document aesthetic**

Where v3.4 reads as a warm Sabah craftsman heritage poster, this edition reads as **a German architectural monograph rendered for a manufacturer's catalogue**. Every page feels like a chapter in a rigorous specification document — the kind of book a Vitsœ furniture engineer or a Vitra catalogue art director might design.

The differentiator: where v3.4 says *"warm, made in Sabah, four decades of craft"*, the Precision edition says *"calibrated industrial accuracy, every parameter to spec, documentation-grade quality"*.

---

## Design system

### Palette
| Token | Value | Role |
|---|---|---|
| `--paper` | `#F4F4F1` | Dominant page surface |
| `--vellum` | `#F8F8F5` | Lightest cards |
| `--graphite` | `#1A1F26` | Dominant dark surface |
| `--ink` | `#14181D` | Type, rules, strong borders |
| `--cyan` | `#00B5C4` | Signature accent (single colour) |
| `--cyan-deep` | `#008C99` | Deep accent, used for highlights |
| `--slate` / `--steel` / `--mist` | graphite ramp | Secondary text and rule weights |

The palette is deliberately monochromatic with one cyan accent — the visual equivalent of a black-and-white architectural drawing where measurement marks are highlighted in safety colour.

### Typography
- **Display**: `Archivo Narrow` 600 — strong, condensed, all-caps. Carries every section header and product name.
- **Italic display**: `Fraunces` 300 (italic) — refined, calligraphic. Always paired with the display sans for emphasis ("to *spec.*", "in *Sabah,*", "every *format.*").
- **Body**: `Manrope` 400 — humanist sans for readability without losing modernity.
- **Mono**: `IBM Plex Mono` 400/500 — used heavily for technical labels, fact-bar items, table keys, captions. Gives the site its "engineering documentation" texture.

This pairing is the design's signature. Where v3.4 used Bauhaus-style Inter/Söhne sans, here the Archivo Narrow + Fraunces italic combination feels like a high-end specification book.

### Layout system
- **Persistent left rail** (72px) on every page — vertical "UNIANG · EST 1980 · INANAM" type, scroll progress meter (cyan fill), and live percentage coordinate.
- **Architectural drawing-paper grid lines** — faint vertical rules at 96px intervals across every page, like CAD drafting paper.
- **Top fact bar** — black strip with monospaced facts (location, ISO accreditation, parent company, phone) running across every page top.
- **Section coordinates** — every section labelled "SEC 0X · TOPIC" in monospace caps, like a chapter coordinate.
- **Technical figure plates** — every product photograph framed in a hard ink border with cyan corner-tick crop marks (like CAD drawing crop registration), monospace caption strip below ("FIG. 0X · …" / coordinate / location).
- **Product cards** — gridded cells with hard rules between, each cell numbered ("01", "02"), with monospace metadata strip and condensed display product name.

### Components
- **Hero plate** — the manufacturing photograph framed by 4 corner labels (top-left FIG. 01, top-right cyan PROC · GRAVURE, bottom-left address, bottom-right postcode).
- **Hero metric strip** — 4-cell row with very large condensed numerals + monospace labels (e.g., "46+ YEARS OPERATING IN SABAH").
- **Spec lists** — borderless 2-column lists where keys are tight monospace caps and values are humanist sans.
- **Pull-quote** — large Fraunces italic with cyan border-left bar.
- **Leadership card** — paper-coloured panel within a graphite section, holding the studio portrait with a black/cyan caption strip.
- **Dark sections** — full-bleed graphite blocks for capabilities, leadership, group ESG. Signal-coloured cyan accents stand out against graphite.
- **CTA band** — graphite "Ready to talk packaging?" block with cyan italic emphasis on "packaging?" and a bright cyan primary button.

### Motion
Restrained by design. No Bauhaus hover-lifts. Just:
- One pulsing cyan dot in the hero marker
- Subtle 1.04× zoom on product card images on hover
- Caption strips that slide up on gallery hover
- Cyan progress bar in the rail that grows with scroll
- Scroll-triggered fade+slide-up reveal on cards (with 2.4s fallback)

---

## File structure

```
uniang_precision/
├── index.html                  Homepage — machinery hero + 7-card product grid
├── about-us.html               Heritage, facility, MD bio, group structure
├── products.html               Full product catalogue
├── capabilities.html           5 manufacturing processes + spec deep-dive
├── vision-mission.html         Vision, mission, 5 values
├── sustainability.html         3 pillars + group ESG
├── careers.html                Why-Uniang + 3 hiring areas
├── contact.html                Spec list + 5 locations + enquiry form
├── style.css                   Full design system (~720 lines)
├── main.js                     Scroll progress + reveal observer
├── README.md                   This file
├── logo.png
├── assets/                     19 production images (same as v3.4)
└── products/                   7 product detail pages
    ├── surface-printing.html
    ├── flexible-pouches.html
    ├── roll-form.html
    ├── rice-bag.html
    ├── tissue-packaging.html
    ├── shrink-film.html
    └── general-packaging.html
```

---

## Content & data

Same as v3.4 — all factual details, photography, MD biography, location list, registration numbers, certifications, and product taxonomy carry over unchanged. Only the design language differs.

---

## Preview

Unzip and open `index.html` in any modern browser. Internet connection required on first load to fetch the Google Fonts (Archivo Narrow, IBM Plex Mono, Manrope, Fraunces). No build step.
