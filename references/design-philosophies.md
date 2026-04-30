# Design Philosophies — A Library of Visual Directions

Saga's three baseline aesthetics (Notebook / Editorial / Compass) cover most cases — but when they don't fit, reach into this library. Each philosophy below is a **named direction** you can offer the user.

> Adapted from huashu-design's 20-philosophy library, focused on the slide-deck context. Not all 20 transfer cleanly to slides; this is the filtered set.

---

## How to use this library

When the user is choosing aesthetic direction (after intake), offer 3 differentiated options. Pull from this library when the baseline three don't fit.

**Differentiation rule:** the 3 options must come from 3 different schools below — never two from the same school. Otherwise the user can't tell them apart.

```
School           Vibe         Best for
─────────────    ──────────   ──────────────────
Information      Cool         Reports, data dashboards
Movement         Energetic    Product launches, brand
Minimalism       Calm         Premium, considered
Experimental     Bold         Founders, design-forward
Eastern          Warm         Boutique, artisanal
```

---

## INFORMATION ARCHITECTURE SCHOOL

> When the message IS the data. Cool, structured, reads like a research artifact.

### 01 · Pentagram-style structured (the default for boards)

- **Visual signature:** Strict 12-column grid, big serif headlines, bold red OR pink as the single accent
- **Photography:** Black-and-white or muted color, never trendy
- **Typography:** Bold modern serif (Souvenir, Tiempos), or Swiss sans (Helvetica Neue)
- **Best for:** Investor decks, board updates, due diligence
- **Reference work:** Saul Bass / Pentagram annual reports, Nike Better World

### 02 · The Economist / FT style

- **Visual signature:** Newspaper-grade typography, charts everywhere, single-color illustrations, small caps section markers
- **Photography:** Documentary, often editorial cartoons or signature illustrations
- **Typography:** Plantin / Tiempos serif + Inter sans for charts
- **Best for:** Research dossiers, market scans, regulatory deep-dives
- **Reference:** Economist data viz, FT Big Read

### 03 · Bloomberg Terminal aesthetic

- **Visual signature:** Black or near-black background, single neon accent (amber, green, or magenta), monospace data tables, dense
- **Best for:** Fintech / trading / hedge fund pitches
- **Reference:** Bloomberg Terminal, Stripe annual letter (kind of)

---

## MOVEMENT / ENERGY SCHOOL

> When the deck needs to *move* — even though it's static.

### 04 · Field.io / motion-led

- **Visual signature:** Layered depth, subtle gradients, blur, hint of motion through composition (diagonal lines, asymmetric layouts)
- **Photography:** Slightly cinematic, often blurred backgrounds
- **Typography:** Variable fonts, can shift weight mid-slide
- **Best for:** Tech product launches, brand rebrands, AI products
- **Reference:** Field.io, Made Thought, Linear's launch landing pages

### 05 · MTV / energetic editorial

- **Visual signature:** Big bold sans, photo collages, contrasting colors stacked
- **Best for:** Consumer brand pitches, gen-Z products, music/entertainment
- **Reference:** Apple Music's brand work, Boiler Room collateral

### 06 · Sportlight / sports brand

- **Visual signature:** Action-oriented hero photography, big typography overlays, single bold accent, tight margins
- **Best for:** Performance products, fitness apps, anything with athletic energy
- **Reference:** Nike pitch decks, Strava brand

---

## MINIMALISM SCHOOL

> When less is the message.

### 07 · Kenya Hara / Eastern minimalism

- **Visual signature:** Massive white space, tiny dignified typography, ONE photo or object per slide, near-total restraint
- **Photography:** Object-as-subject, often abstract
- **Typography:** Light serif, often with kerned tracking
- **Best for:** Premium products, design-forward brands, boutique firms
- **Reference:** Muji brand book, Issey Miyake annual reports

### 08 · Apple keynote (modern)

- **Visual signature:** Center-stage product photography, clean serif title, single line of body text, dark or light background only
- **Best for:** Consumer hardware launches, premium SaaS, anything with a single hero product
- **Reference:** Apple keynote slides, Tesla unveils

### 09 · Dieter Rams / Braun minimalism

- **Visual signature:** Functional grid, primary colors used sparingly, clean sans, almost utilitarian
- **Best for:** Industrial/engineering products, B2B tools, infrastructure pitches
- **Reference:** Braun product catalogs, Vitsoe

---

## EXPERIMENTAL / FRONTIER SCHOOL

> When the deck SHOULD feel different.

### 10 · Sagmeister / experimental typographic

- **Visual signature:** Hand-drawn type as art, unconventional layouts, surprises every slide
- **Best for:** Founder pitches where the founder's personality IS the brand, design studios
- **Reference:** Sagmeister & Walsh, Snask

### 11 · Bauhaus / geometric primaries

- **Visual signature:** Primary red/yellow/blue + black, geometric shapes (circle / square / triangle) as content separators, sans-serif
- **Best for:** Education products, design-school adjacent, German-engineering brands
- **Reference:** Bauhaus archive materials, IBM 1970s decks

### 12 · Wes Anderson / pastel symmetry

- **Visual signature:** Centered compositions, pastel palette, retro typography, illustrated photo treatments
- **Best for:** Hospitality, travel, lifestyle brands, anything whimsical
- **Reference:** *Grand Budapest Hotel* posters, Aesop catalogs

---

## NORDIC / WARM SCHOOL

> Saga's home territory.

### 13 · The Notebook (Saga's default)

- **Visual signature:** Cream paper, blue + pink, Caveat cursive, sketched UI
- **Best for:** Internal team meetings, co-creation pitches, working drafts
- **Reference:** Bret Victor essays, Stewart Butterfield's pitch decks, Field.io sketch overlays

### 14 · Kinfolk magazine

- **Visual signature:** Warm white paper, grain photography, serif body, generous editorial spacing
- **Best for:** Lifestyle brands, food/wellness, considered consumer products
- **Reference:** Kinfolk, Cereal Magazine, MaterialDistrict

### 15 · Hygge / Scandi-warm

- **Visual signature:** Off-white, hand-drawn or hand-warm typography, soft photography, single warm accent
- **Best for:** Wellness, family products, education for young kids, Nordic brands
- **Reference:** Stuart Semple's gentle work, Marimekko pitches

---

## How to recommend

When a user says *"I don't know what aesthetic I want — what do you suggest?"*:

1. Read their answers from intake (audience, deck type, brand context)
2. Pick **one direction per school** (3 schools max) — gives them maximum range
3. Describe each in 2 sentences with a reference

Example response:

> Three directions, all different schools:
>
> **A · Kenya Hara minimalism** (Eastern school) — massive white space, tiny dignified type, one photo per slide. Best if your product is premium and you want it to feel considered, not loud.
>
> **B · The Economist (Information school)** — chart-heavy, plantin serif, single-color illustrations. Best if your deck IS the research and you want it to read like a Big Read.
>
> **C · Field.io (Movement school)** — layered depth, subtle gradients, asymmetric layouts. Best if you want the deck to feel modern and move.
>
> My pick given your context: A. Reply A / B / C, or pick a different combination.

**Don't list 8 directions.** The user picks in 30 seconds.

---

## Brand-led override

If the user has a strong existing brand, **don't pick from this library** — adapt the brand's own design language to slides. Document the new direction in `assets/<brand>/aesthetic-spec.md` for consistency across future decks.

Use this library when:
- The user has no brand
- The user has a brand but it doesn't have a slide treatment defined
- The user wants you to push them somewhere new ("we want to feel different from our usual")
