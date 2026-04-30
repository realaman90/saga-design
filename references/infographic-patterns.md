# Infographic Patterns

Reusable building blocks for the data + structure slides every deck needs. Each pattern is named, has a known structure, and avoids the common mistakes we've already documented.

> Slide patterns (in `slide-patterns.md`) are full-slide templates. Infographic patterns are smaller — they go INSIDE a slide. Compose them.

---

## 1 · Skill graph / Adjacency map

> When you need to show "X is connected to Y, Z, W."

### Use cases

- "the persona's paralegal skills connect to compliance, HR ops, customer success"
- "This product integrates with Slack, Notion, Salesforce, HubSpot"
- "Our sector covers 4 adjacent markets"

### Structure

Center node + 4–6 adjacent nodes connected by lines. Highlighted edges (strong matches) in primary color, others in gray.

### SVG implementation

```html
<svg width="600" height="420" viewBox="0 0 600 420">
  <!-- Edges (gray default) -->
  <g stroke="#ccc" stroke-width="1.2" fill="none">
    <path d="M300 210 L 130 100"/>
    <path d="M300 210 L 470 100"/>
    <path d="M300 210 L 130 320"/>
    <path d="M300 210 L 470 320"/>
  </g>

  <!-- Highlighted edges (brand color, dashed) -->
  <g stroke="#E7317C" stroke-width="2" fill="none" opacity="0.85" stroke-dasharray="3 3">
    <path d="M300 210 L 130 100"/>
    <path d="M300 210 L 470 100"/>
  </g>

  <!-- Adjacent nodes -->
  <g font-family="Inter, sans-serif" font-size="13">
    <circle cx="130" cy="100" r="56" fill="#FCE5EE" stroke="#E7317C" stroke-width="1.5"/>
    <text x="130" y="98" text-anchor="middle" font-weight="600" fill="#0E1133">Compliance</text>
    <text x="130" y="115" text-anchor="middle" font-size="11" fill="#888">Analyst</text>
    <!-- repeat for other nodes -->
  </g>

  <!-- Center node (dark, larger) -->
  <circle cx="300" cy="210" r="68" fill="#0E1133" stroke="#E7317C" stroke-width="3"/>
  <text x="300" y="200" text-anchor="middle" font-family="Caveat, cursive" font-size="22" fill="#fff">Anna · 42</text>
  <text x="300" y="222" text-anchor="middle" font-size="12" fill="#fff" opacity="0.85">Paralegal · Kyiv</text>
</svg>
```

### Common mistakes

- ❌ Too many adjacent nodes (>6) — looks crowded
- ❌ All edges the same weight — no information
- ❌ Center node smaller than adjacent — visual hierarchy backwards
- ❌ No legend → reader doesn't know what dashed-vs-solid means

### Add a legend

```html
<div class="graph-legend">
  <span><span class="dot" style="background: #E7317C;"></span>Strong fit · move now</span>
  <span><span class="dot" style="background: #1C70B7;"></span>Fit with one upskill</span>
  <span><span class="dot" style="background: #ccc;"></span>Long shot / blocked</span>
</div>
```

---

## 2 · Pipeline / Process diagram (3-stage)

> When you need to show "Inputs → Engine → Outputs" or "Step 1 → Step 2 → Step 3."

### Use cases

- "How the matching engine works"
- "From raw data to insights"
- "Customer journey: discover → evaluate → buy"

### Structure

Three boxes side-by-side, connected by dashed arrows. Each box has: number, tag, name, description, bullet list.

### Implementation

```html
<div class="pipeline">
  <div class="stage input">
    <div class="stage-num">01</div>
    <div class="stage-tag">Inputs</div>
    <div class="stage-name">What we know.</div>
    <div class="stage-sub">~ collected once ~</div>
    <ul>
      <li><em>Source 1</em> — description<small>(specific detail)</small></li>
      <li><em>Source 2</em> — description<small>(specific detail)</small></li>
    </ul>
  </div>

  <div class="connector">
    <svg width="60" height="40" viewBox="0 0 60 40">
      <path d="M5 20 Q 30 20, 55 20" stroke="#E7317C" stroke-width="2.5" fill="none"
            stroke-linecap="round" stroke-dasharray="4 3"/>
      <path d="M50 14 L 55 20 L 50 26" stroke="#E7317C" stroke-width="2.5" fill="none"
            stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </div>

  <div class="stage engine">
    <div class="stage-num">02</div>
    <div class="stage-tag">Engine</div>
    <div class="stage-name">What happens.</div>
    <!-- ... -->
  </div>

  <div class="connector"><!-- arrow --></div>

  <div class="stage output">
    <div class="stage-num">03</div>
    <div class="stage-tag">Outputs</div>
    <div class="stage-name">What you see.</div>
    <!-- ... -->
  </div>
</div>
```

CSS:
```css
.pipeline {
  display: grid;
  grid-template-columns: 1fr 70px 1.2fr 70px 1fr;
  gap: 0;
  align-items: stretch;
}
.stage {
  background: #fff;
  border: 1.5px solid var(--ink);
  padding: 22px 24px;
  position: relative;
}
.stage.input  { transform: rotate(-0.5deg); border-bottom: 4px solid var(--brand-blue); }
.stage.engine { transform: rotate(0.4deg);  border-bottom: 4px solid var(--brand-pink); }
.stage.output { transform: rotate(-0.3deg); border-bottom: 4px solid var(--amber); }
```

### Common mistakes

- ❌ All three stages the same width → middle stage has more content, looks cramped
- ❌ No connectors between stages → looks like 3 unrelated cards
- ❌ "Process" with 7 steps → use a timeline pattern instead

---

## 3 · Before / After comparison

> When you need to show transformation.

### Use cases

- "CV without our tool / CV with our tool"
- "Excel chaos / Clean tracker"
- "Day in the life — current / future"

### Structure

Two cards side-by-side with arrow between, optional middle label.

### Implementation

```html
<div class="compare">
  <div class="cv before">
    <div class="cv-tag">Master CV</div>
    <!-- content -->
  </div>

  <div class="arrow-zone">
    <div class="arrow-label">— for —<br><span style="font-size: 22px;">Specific JD</span><small>auto-tailored ↓</small></div>
    <svg width="80" height="100" viewBox="0 0 80 100">
      <path d="M10 50 Q 40 50, 70 50" stroke="#E7317C" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M64 44 L 70 50 L 64 56" stroke="#E7317C" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </div>

  <div class="cv after">
    <div class="cv-tag" style="color: var(--brand-pink)">Tailored for · X</div>
    <!-- content with matching highlights -->
  </div>
</div>
```

### Critical: the "after" must look DIFFERENT from the "before"

Don't just put two identical-looking cards next to each other. Mark the "after" with:
- Different border color
- Highlighted text in matching keywords
- Slight rotation in opposite direction (-1deg vs +0.6deg)
- Different background tint

The eye must read "this changed."

---

## 4 · Week timeline (Day-in-the-life)

> 7-day grid showing morning/afternoon/evening activities.

### Use cases

- "the persona's week today" (problem) → "the persona's week with the product" (solution)
- "Customer journey across the week"
- "Sprint cadence"

### Structure

8-column grid (label + 7 days), 3 rows (Morning / Afternoon / Evening).

### Implementation

```html
<div class="week">
  <!-- Header row -->
  <div></div>
  <div class="day-header">MON<strong>17</strong></div>
  <!-- ... 7 day headers -->

  <!-- Time labels + cells -->
  <div class="time-label">Morning</div>
  <div class="day"><div class="activity scroll">...</div></div>
  <!-- 7 cells per row -->

  <div class="time-label">Afternoon</div>
  <!-- 7 cells -->

  <div class="time-label">Evening</div>
  <!-- 7 cells -->
</div>
```

### Activity colors (semantic)

```css
.activity.scroll { border-color: #999; }                              /* doom-scrolling */
.activity.apply { border-color: var(--brand-blue); background: var(--brand-blue-tint); }
.activity.reject { border-color: var(--brand-pink); background: var(--brand-pink-tint); }
.activity.swedish { border-color: #f4bf4f; background: #FFF6C2; }     /* learning */
.activity.wait { border-color: #bbb; background: transparent; color: #888; font-style: italic; }
.activity.interview { border-color: #2ca06c; background: #e6f5ec; font-weight: 600; }
```

### Critical sizing

```css
.day { min-height: 150px; padding: 10px 10px 14px; }
.activity { font-size: 11px; line-height: 1.2; padding: 4px 6px; }
.activity .meta { font-size: 8px; }
```

If you use the original "320px min-height" from the v1 Pathway deck, the slide overflows. Use 150px.

---

## 5 · Roadmap timeline

> 4 quarter cards on a horizontal axis.

### Use cases

- Product roadmap
- Strategy phases
- Implementation timeline

### Structure

Top: q-label (date) + q-when (version label) + q-card (details).
Middle: a horizontal axis line (NOT through the labels).
Bottom: dot circles ON the axis.

### Critical: position the axis line BELOW the label cluster

```css
.axis {
  position: absolute;
  top: 110px;            /* NOT 80px — that cuts through .q-when */
  left: 0; right: 0;
  height: 2px;
  background: var(--ink-mute);
  opacity: 0.4;
}

.q::before {           /* the dot circles */
  content: '';
  position: absolute;
  left: 22px;
  top: 103px;          /* centered on axis at 110px */
  width: 16px; height: 16px;
  border-radius: 50%;
  background: #fff;
  border: 3px solid var(--ink);
  z-index: 2;
}
```

### Honest pacing rule

Each card should answer:
- **What gets built** (specific features)
- **For whom** (which users / chapters / segments)
- **Approximate user count** (so the trajectory is legible)

Don't promise 4 quarters of features. Q3 + Q4 should be vague — "we'll know after the pilot."

---

## 6 · Stat row

> Three or four big numbers in a row, with labels and short bodies.

### Use cases

- "73% / ~40+ / 14 months" — anchoring stats at end of problem slide
- "20 users / 10 wks / 4 sectors / 1 KPI" — pilot footprint

### Structure

```html
<div class="stat-row">
  <div class="stat">
    <div class="stat-num">73<small>%</small></div>
    <div class="stat-label">of Foundation members track in Excel</div>
    <div class="stat-body">Internal estimate. The rest use a notebook, inbox, or memory.</div>
  </div>
  <!-- 2-3 more -->
</div>
```

CSS:
```css
.stat-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.stat { border-top: 2px solid var(--ink); padding-top: 10px; }
.stat-num { font-family: var(--font-serif); font-size: 38px; font-weight: 500; line-height: 0.9; }
.stat-num small { font-family: var(--font-display); font-size: 18px; color: var(--brand-pink); margin-left: 4px; }
.stat-label { font-family: var(--font-sans); font-size: 11px; letter-spacing: 0.16em; color: var(--ink-mute); text-transform: uppercase; margin-top: 8px; }
.stat-body { font-family: var(--font-serif); font-size: 13px; color: var(--ink-soft); line-height: 1.3; }
```

### Critical: use specific numbers, not "many"

❌ "Many users track in Excel"
✅ "73% of users track in Excel"

If the user can't give specific numbers, **flag for them to fill in real data**. Don't fabricate.

---

## 7 · Sticky note callout

> A single "by the way" annotation that needs to break the formal grid.

### Use cases

- "the persona is fictional, but..." (disclosure on persona slide)
- "Same name as your method, on purpose" (product naming explanation)
- One-liner observations

### Implementation

```html
<div class="sticky">
  <div class="sticky-tape"></div>
  <strong>Anna is fictional</strong>—but every<br>
  detail comes from real Foundation<br>
  members we've spoken to.
</div>
```

```css
.sticky {
  position: absolute;
  /* place in chrome zone, NOT over content */
  bottom: 100px;
  right: 60px;
  background: #FFE9A0;
  padding: 20px 24px;
  max-width: 280px;
  font-family: var(--font-display);
  font-size: 22px;
  line-height: 1.25;
  color: var(--ink);
  transform: rotate(3.5deg);
  box-shadow: 3px 6px 16px rgba(0,0,0,0.10);
  z-index: 8;
}
.sticky-tape {
  position: absolute;
  top: -16px;
  right: 30px;
  width: 80px;
  height: 24px;
  background: rgba(255,255,255,0.45);
  border: 1px solid rgba(0,0,0,0.04);
  transform: rotate(-8deg);
}
```

### Critical: place in the chrome zone

A sticky note over data is the worst kind of overlap. Position in margins:
- Top-right corner (above the content area)
- Bottom-right corner (below the content area)
- Side margins on portrait-photo slides

NEVER absolute-positioned over a chart, data table, or list.

---

## Composing patterns

A single slide often combines 2–3 of these:

| Slide type | Pattern composition |
|---|---|
| "Track" pillar (slide 10 of Pathway) | iPhone frame + status table + sticky note |
| "Match" pillar (slide 11) | Skill graph + adjacent matches list |
| "Engine" (slide 16) | Pipeline + bottom callout |
| "Roadmap" (slide 19) | Roadmap timeline + 4 quarter cards |
| "the persona's week" (slide 6) | Week timeline + stat row |
| "MVP" (slide 18) | 2 columns of checklists + stat row |

The slide patterns in `slide-patterns.md` are these compositions. Patterns here are the building blocks.
