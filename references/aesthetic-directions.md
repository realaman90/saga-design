# Aesthetic Directions

Always show the user 2–3 differentiated visual directions BEFORE you build any slide. Pick from different design schools so the user can actually tell them apart. Direction options below — extend with custom ones when a brand has its own house style.

---

## Why this step matters

If you build all 23 slides and the user says "wrong direction," you redo 23. If you show 3 text-described directions and the user picks one in 30 seconds, you redo 0.

The user is choosing **vibe**, not pixels. Don't waste time generating visual demos for the choice — describe each direction crisply and let them pick from text.

---

## A · "The Notebook" (default for warm / internal)

> Treats the deck like a designer's working notebook — visible thinking, sketched UI on grid paper, hand-drawn arrows.

### Visual signatures

- **Background:** cream / off-white paper (`#FAF7F2`) with subtle grid lines
- **Color tension:** one warm + one cool — usually pink + blue, sometimes amber + navy
- **Typography:**
  - Display: **Caveat** (cursive, hand-drawn) — for short emotive labels
  - Serif: **Newsreader** — for headlines and body
  - Sans: **Inter** — for structured / data
- **UI mockups:** appear "sketched" — dashed borders, slight rotation, hand-drawn labels
- **Photo treatment:** tape-mounted, slight rotation, Caveat captions
- **Annotations:** Caveat scribbles in margins, hand-drawn arrows (used sparingly)

### When it works

- Internal team meetings
- Co-creation pitches (the message is "we're working on this with you")
- Product concepts that aren't built yet
- Anything where a "polished, finished" feel would feel cold

### Risks

- Hard to make look pro — easy to look under-baked
- Caveat font overused → scrappy
- Annotations overlapping content (the recurring sin — see `alignment-rules.md`)

### Sample slides
- `assets/templates/cover-example.html`
- `assets/templates/persona-example.html`

---

## B · "Editorial" (magazine / FT-Weekend)

> Each slide feels like a spread from a quality magazine — generous white space, big serif headlines, photo-led, pull quotes.

### Visual signatures

- **Background:** white or near-white (`#FAFAFA`)
- **Color:** mostly black-on-white, ONE accent color used very sparingly (drop caps, dividers, key emphasis)
- **Typography:**
  - Display: large **serif** — Newsreader, Source Serif Pro, or Tiempos Headline
  - Body: **Newsreader** italic and roman
  - Sans: rare; only for captions
- **Photography:** real or AI-documentary-style; large, occasionally full-bleed
- **Pull quotes:** italic, large, with thin rules
- **Annotations:** none — margins stay clean

### When it works

- Research dossiers
- Brand storytelling (where the deck IS the brand artifact)
- Pitches that need emotional weight ("the persona's story" formats)
- Decks that will be read 1:1 (laptop) more than projected

### Risks

- Photo-heavy → more time generating images
- Can feel slow / undense for fast-moving audiences

### Sample slides

- Adapt `assets/templates/persona-example.html` — drop the tape effect, expand the photo to full-bleed left, big serif callout right.

---

## C · "Compass" (Pentagram-style structured)

> Strict grid, lots of white space, bold serif headlines, two functional colors. Investor-ready.

### Visual signatures

- **Background:** white or warm white
- **Color:** two functional colors — one for **structure / data** (typically blue or navy), one for **human / emphasis** (usually red, pink, or warm orange). Used like Pentagram uses red.
- **Typography:**
  - Display: condensed / heavy serif (Source Serif Black, Roboto Slab) or Swiss sans (Inter Bold, Söhne)
  - Body: matched sans-serif
- **Layouts:** strict 12-column grid, alternating photo + data blocks, never asymmetric
- **Numbers:** big, tabular-aligned, with small labels
- **Annotations:** none — the grid does the work

### When it works

- Investor decks (the most "expected" look)
- Board updates
- M&A docs / due diligence summaries
- Any deck where "looking professional" matters more than "looking distinctive"

### Risks

- Easy to make look generic / dated
- Less memorable than Notebook or Editorial
- Risk of looking like a McKinsey deck if overdone

### Sample slides

- `assets/templates/three-pillars-example.html` (the three-column pillar layout)
- `assets/templates/roadmap-example.html` (timeline grid)

---

## When to extend

Sometimes the brand has its own house style that doesn't fit any of the three. Don't force it. Build a fourth direction from the brand's own design system:

- **Brand-led** — the deck looks like the brand's website / brand book extended to slides
- Use brand fonts directly, brand colors directly, brand photography style

Document the new direction in `assets/<brand>/aesthetic-spec.md` so future decks for the same brand are consistent.

---

## How to present the choice

```
3 visual directions to pick from:

A · The Notebook — hand-drawn meets editorial
   Cream paper, blue + pink, Caveat cursive, sketched UI mockups
   Vibe: peer-to-peer, working draft, warm
   Best for: internal team meetings, co-creation pitches

B · Editorial — magazine essay
   White, big serif headlines, documentary photos, pull quotes
   Vibe: thoughtful, edited, considered
   Best for: research dossiers, brand storytelling

C · Compass — Pentagram-style structured
   White grid, big serif, two functional colors (blue + pink)
   Vibe: confident, formal, investor-ready
   Best for: board updates, investor decks

My recommendation given your context: <X>. Reply A / B / C, or describe your own.
```

Don't list 8 directions. The choice should take 30 seconds.

---

## After the user picks

Build the showcase: slides 1 + a content-heavy slide. Get sign-off. Sprint the rest.

NEVER pivot direction after slide 5. Either commit at the showcase stage, or restart.
