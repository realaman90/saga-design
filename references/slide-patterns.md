# Slide Patterns — Reusable Templates

Each pattern below is a self-contained slide layout you can drop into any deck. Examples live in `assets/templates/`.

All patterns assume:
- Canvas: 1920 × 1080 px (16:9 landscape)
- `<link rel="stylesheet" href="../shared/tokens.css">` in every slide
- `body` has `padding: 0` and the layout is positioned absolutely with safe insets

---

## 1 · Cover

The first slide. Big typography, brand mark, tagline.

**Structure:**
```
[corner-meta: logo + project label]            [date / audience]

                  [- Introducing -]    ← Caveat label
                  
                  [BIG PRODUCT NAME.]   ← serif, 200–280px

                  [Tagline in cursive]  ← Caveat 50–60px

                  [For X, for Y, for Z] ← italic serif

[author / org]                          [decorative heart / mark]
```

Live example: `assets/templates/cover-example.html`

**Common pitfall:** Caveat label with `margin-bottom: -8px` overlaps the big serif title. Use `margin-bottom: 12px; display: inline-block;`

---

## 2 · Persona intro

Photo + bio + pull quote. The "Meet Anna" pattern.

**Structure:**
```
[header chrome]

[ Photo (left, 60%) ]    [- this is -]
                         [PERSONA NAME / age]
                         
                         [fact label]   [fact value]
                         [fact label]   [fact value]
                         [fact label]   [fact value]
                         
                         "Pull quote in italic serif."
                                          — attribution

                         [optional sticky note]
[footer chrome]
```

Live example: `assets/templates/persona-example.html`

**Tips:**
- Photo gets a tape-mounted frame (rotated -1 to +1 degree)
- Photo aspect ratio 4/5 with 10px white border (NOT 3/4 with 14px — too tall)
- Caption in Caveat under the photo

---

## 3 · Three pillars overview

Three columns side-by-side. "Our product does 3 things" / "Three reasons / strategies."

**Structure:**
```
[header chrome]
[kicker · how it works · at a glance]
[BIG HEADLINE — "Product does three things. That's it."]
[lede paragraph]

[ Pillar 01 ]    [ Pillar 02 ]    [ Pillar 03 ]
   [num]            [num]            [num]
   Track.           Match.           Upskill.
   ~ spåra ~        ~ matcha ~       ~ utveckla ~
   [body]           [body]           [body]
   - bullet         - bullet         - bullet
   - bullet         - bullet         - bullet
   - bullet         - bullet         - bullet

[footer chrome]
```

Live example: `assets/templates/three-pillars-example.html`

**Tips:**
- Each pillar gets a different bottom-border color (blue / pink / amber)
- Slight rotation per card (-1, +0.5, -0.6 deg) for hand-drawn feel
- Pillar number (01 / 02 / 03) in big Caveat, off the top-left edge

---

## 4 · Week timeline (Day-in-the-life)

7-day grid with morning / afternoon / evening rows. Used for before/after comparisons.

**Structure:**
```
[header chrome]
[kicker · a week with X · before/after]
[BIG HEADLINE — "This is what fragmented effort looks like."]
[Week N of M · date range]

         MON   TUE   WED   THU   FRI   SAT   SUN
Morning  [..]  [..]  [..]  [..]  [..]  [..]  [..]
Afternoon[..]  [..]  [..]  [..]  [..]  [..]  [..]
Evening  [..]  [..]  [..]  [..]  [..]  [..]  [..]

[stat 1]  [stat 2]  [stat 3]  [stat 4]
[footer chrome]
```

**Tips:**
- Each cell is `min-height: 150px` (NOT 320px — overflow)
- Activity tags color-coded: blue=apply, pink=reject, yellow=language class, green=interview, gray=waiting
- Bottom row: 4 takeaway stats (apps sent, hours scrolling, rejections, interviews)

**To do "before/after":** Build TWO of these, one per slide. Use blue accents on the "after" version to signal positive change.

---

## 5 · Roadmap timeline

4 quarter cards on a horizontal timeline.

**Structure:**
```
[header chrome]
[kicker · beyond v1 · honest pacing]
[BIG HEADLINE — "From X to Y in 12 months."]
[lede]

[NOW · Q2]      [Q3]            [Q4]            [Q1-Q2 next year]
[v1]            [v1.5]          [v2]            [v3]
[- pilot -]     [- SE +chap -]  [- learn loop -][- onward -]

  ●─────────────●─────────────○─────────────○        ← timeline axis

[card 1]        [card 2]        [card 3]        [card 4]
- bullets       - bullets       - bullets       - bullets
[users]         [users]         [users]         [users]

[footer chrome]
```

Live example: `assets/templates/roadmap-example.html`

**Critical:** The timeline axis line position must be BELOW all label text, not in the middle. If the axis is at `top: 80px`, the q-when label cluster must end above 80px or move axis to `top: 110px`.

---

## 6 · Before / After comparison

Two cards side by side with arrow between.

**Structure:**
```
[header chrome]
[kicker · feature · X]
[BIG HEADLINE — "One CV per role. Generated in 30 seconds."]
[lede]

[ MASTER CV ]                     →             [ GENERATED CV ]
                              (label below)
[content                                         [content
 ...                                              ... 
 ...]                                             ...]

[bottom footnote — what changed, what didn't]
[footer chrome]
```

Live example: `assets/templates/cv-builder-example.html` (in original project)

**Tips:**
- Both cards same height
- Arrow is a real SVG (not Unicode), with a Caveat label
- After-card has different border color (pink instead of black) to signal change

---

## 7 · Skill graph / Adjacency map

Central node + adjacent nodes. "What's connected to what."

**Structure:**
```
[header chrome]
[BIG HEADLINE]
[lede]

[ SVG: graph diagram ]               [ Side panel: 5 matches list ]
  ● ─ Compliance Analyst                A · Compliance Analyst — Junior
  ● ─ HR Ops Coordinator                A- · People Operations
  ●  CENTRAL: Anna · Paralegal          B+ · Customer Success
  ● ─ Legal Tech CS                     B · Contract Specialist
  ● ─ Contract Ops                      B · Junior Paralegal Intl

[legend below graph]
[footer chrome]
```

**Tips:**
- Use inline SVG with `circle` + `text` for nodes
- Edges are dashed lines `stroke-dasharray="3 3"`
- Highlighted edges (strong matches) in pink, others in gray
- Center node larger, dark background

---

## 8 · Engine / process pipeline (3-stage)

Inputs → Process → Outputs. Show how something works.

**Structure:**
```
[header chrome]
[kicker · how the engine works]
[BIG HEADLINE]
[lede]

[ STAGE 01 ]   →   [ STAGE 02 ]   →   [ STAGE 03 ]
[Inputs]            [Engine]            [Outputs]
  - bullet            - bullet            - bullet
  - bullet            - bullet            - bullet
  - bullet            - bullet            - bullet

[Bottom callout: "Human in the loop · always" or similar honesty banner]
[footer chrome]
```

Live example: `assets/templates/engine-example.html` (in original project)

**Tips:**
- Each stage has different bottom-border color
- Connector arrows between stages are dashed SVG paths
- Bottom banner is `margin-top: 18px; padding: 14px 24px;` — NOT 40px+ (overflow)

---

## 9 · Big quote / emotional pivot

Half-page big italic quote. Used for "What if…" moments, problem statements, mission moments.

**Structure:**
```
[header chrome]

[- so -]   ← small Caveat lead-in

[BIG SERIF QUESTION OR STATEMENT]
[in 100–150px serif italic]

[clarifying paragraph below]

[3 small follow-up questions or list items]

[footer chrome]
```

Live example: `assets/templates/what-if-example.html` (in original project)

**Tips:**
- This is a "rest" slide — give the eye somewhere to land
- One color emphasis only (the italic word)
- No data, no chart, no UI — just words

---

## 10 · Closing / Thank you

Big Tack / Thank you, signature row, next steps.

**Structure:**
```
[corner-meta logo]                       [page count "23 / 23"]

                [- so -]
                
                [BIG TACK.]
                [And shall we?]    ← italic
                
                [closing line]

      ──────────────────────
      [from]  |  [for]
      [signature in Caveat]
      ──────────────────────

[01]  →  [02]  →  [03]
[next-step cards]

[bottom-meta: discussion document, made with care, etc.]
```

Live example: `assets/templates/closing-example.html`

**Tips:**
- This is the slide the user remembers. Make it good.
- Big decorative heart / mark, rotated 8–15deg
- Signature row has visible structure (rule above + below)
- Don't put a CTA button — this isn't a webpage

---

## How to compose a deck

Pick patterns from the list, slot into the narrative arc:

| Slot | Pattern |
|---|---|
| Slide 1 | Cover (1) |
| Slide 5 | Persona intro (2) |
| Slide 6 | Week timeline before (4) |
| Slide 7 | Big quote pivot (9) |
| Slide 9 | Three pillars (3) |
| Slides 10–12 | Three pillars individual (variation of 3) |
| Slide 13 | Week timeline after (4) |
| Slide 14 | Before/after comparison (6) |
| Slide 16 | Engine pipeline (8) |
| Slide 17 | Personas grid (variation of 2) |
| Slide 19 | Roadmap (5) |
| Slide 23 | Closing (10) |

You don't need to use every pattern. Pick what fits the arc.
