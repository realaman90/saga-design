# Demos

Three example decks built with Saga. Each demonstrates a different deck type × aesthetic combination, so you can see the range before picking a direction for your own work.

---

## 1 · EV Charging Market 2026

**Type:** Research dossier · **Aesthetic:** Editorial

Investment-committee-grade dossier on the European EV charging market in 2026. AI-generated hero photo of a Stockholm charging station at dusk. Cover treatment is full-bleed photo above + serif headline below.

**Use this as a reference for:** market research, investor pitches, due diligence reports, partner-org pitches.

```
ev-charging/
├── hero.png         — AI-generated source photo (Gemini Flash 3.1)
├── 01-cover.html    — Magazine-style cover with photo band + metadata grid
├── 01-cover.png
├── 02-finding.html  — "Finding 03 of 07" with lede, body, stat row, sources
└── 02-finding.png
```

---

## 2 · Acme Q2 2026 Board Update

**Type:** Board update · **Aesthetic:** Compass (Pentagram-style)

Quarterly board update structured like a Pentagram annual report — strict grid, bold serif, two functional colors, big numbers. No softening, no fluff.

**Use this as a reference for:** board updates, investor reports, OKR reviews, anything where "looking pro" matters more than "looking distinctive."

```
q2-board/
├── 01-cover.html      — Cover with massive "Acme Inc." headline + metadata strip
├── 01-cover.png
├── 02-headline.html   — Single huge number ("2.4×") + delta indicator
├── 02-headline.png
├── 03-kpis.html       — 8-KPI grid with off-track flags
└── 03-kpis.png
```

---

## 3 · Lumen Observability Platform

**Type:** Product walkthrough · **Aesthetic:** The Notebook (with dark-mode UI mockups)

Sales walkthrough for a B2B observability platform. AI portrait of an engineer at his laptop at 11pm. Feature slide shows a dark-mode incident triage UI in a browser frame, with a sticky-note callout pulling out the value prop.

**Use this as a reference for:** SaaS sales decks, dev-tool pitches, any product where the UI mockup IS the demo.

```
lumen/
├── engineer.png         — AI-generated source photo (engineer at laptop, late night)
├── 01-cover.html        — Notebook cover with cursive tagline + hand-drawn heart
├── 01-cover.png
├── 02-buyer-pain.html   — Engineer photo + pull-quote + buyer pain narrative
├── 02-buyer-pain.png
├── 03-feature.html      — Dark-mode browser mockup with incident triage UI
└── 03-feature.png
```

---

## What these demos show together

| Aesthetic | Used in | Vibe |
|---|---|---|
| **Editorial** | EV Charging | Magazine essay, photo-led, considered |
| **Compass** | Q2 Board | Pentagram-style, structured, investor-ready |
| **The Notebook** | Lumen | Hand-drawn, peer-to-peer, working draft |

---

## Adding your own

When you ship a deck with Saga that's worth showing off:

1. Copy 5–7 best screenshots into `demos/<deck-name>/`
2. Add a section to this README following the format above
3. Don't include sensitive content — these are public examples

PRs welcome.
