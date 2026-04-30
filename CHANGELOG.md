# Changelog

## v1.1.0 — 2026-04-30

Expansion pass. Closing the gap with broader design skills (huashu-design) while keeping the deck-focused positioning.

### Added

- **`assets/frames/`** — drop-in HTML/CSS device frames
  - `iphone-frame.html` — iPhone 15 Pro with dynamic island, status bar, home indicator (per-pixel accurate)
  - `browser-window.html` — macOS-style browser chrome with URL bar
  - `macos-window.html` — desktop window for IDE / desktop app mockups
  - `android-frame.html` — Pixel-style Android with punch-hole camera
  - `README.md` — usage guide + sizing reference

- **`assets/showcases/`** — visual reference library for the aesthetic-direction conversation
  - `INDEX.md` — catalog of showcases by deck type × aesthetic
  - `pitch-deck/notebook-cover.html` · `editorial-persona.html` · `compass-pillars.html`
  - `board-update/compass-headline.html`
  - `research-dossier/editorial-finding.html`
  - `product-walkthrough/notebook-feature.html`
  - `teach-back/editorial-concept.html`
  - 7 sample slides covering 5 deck types × 3 aesthetics

- **`references/design-philosophies.md`** — 15 named design directions across 5 schools (Information Architecture / Movement / Minimalism / Experimental / Nordic), each with visual signature + reference work + best-for guidance. Extends the 3 baseline aesthetics (Notebook / Editorial / Compass).

- **`references/critique-guide.md`** — 5-dimensional deck review framework. Score philosophy / hierarchy / detail / functional clarity / innovation. Always cite specific slides. Always end with the 2 highest-leverage fixes.

- **`references/infographic-patterns.md`** — small reusable building blocks that compose into slide patterns:
  - Skill graph / adjacency map (SVG)
  - Pipeline / process diagram (3-stage)
  - Before / after comparison
  - Week timeline (day-in-the-life)
  - Roadmap timeline (with corrected axis-line positioning)
  - Stat row
  - Sticky note callout (with chrome-zone-only placement rule)

### Changed

- **SKILL.md** — added Section 12 (critique mode), expanded Section 11 references router with new entries, added "Asset libraries" subtable.

### Why this release

User feedback after v1.0.0: skill was "too constrained" vs. huashu-design. v1.1.0 borrows huashu's most-useful patterns (device frames, design philosophy library, critique mode, showcase library) without going as wide as huashu (no animation engine, no app prototyping, no audio — those are different skills).

---

## v1.0.0 — 2026-04-30

Initial release.

### Included

- `SKILL.md` — main brain (12 sections, English)
- `README.md` — user-facing intro
- `LICENSE` — Personal Use Only (Gemoniq AB)
- `test-prompts.json` — 6 example user prompts
- `references/` — 9 deep-dive guides (intake, brand extraction, aesthetic directions, narrative arc, slide patterns, AI photography, alignment rules, PDF export, setup for humans)
- `assets/tokens.css` — base design system
- `assets/deck-index.html` — multi-slide aggregator
- `assets/templates/` — 5 working slide templates from the Pathway × the Foundation deck (cover, persona, three-pillars, roadmap, closing)
- `scripts/build-pdf.mjs` + `scripts/screenshot.js` — toolchain
- `demos/pathway/` — 7 screenshots from the first deck shipped with this skill

### Tested by

Building the Pathway × the Foundation pitch deck end-to-end (23 slides, AI photography, PDF export). All lessons from that build are documented in `references/alignment-rules.md`.
