---
name: saga-design
description: Build any kind of multi-slide deck — pitch decks, research reports, product walkthroughs, board updates, sales decks, internal proposals — as a polished HTML deck with optional PDF export. Triggers on "make a deck / pitch / presentation / slides / report / proposal", "build me a presentation about X", or any task that benefits from a sequence of well-designed slides. Picks an aesthetic direction with the user, generates real documentary photography via Gemini if needed, ships HTML + PDF. Designed for users who don't write code.
metadata:
  version: 1.1.0
  tags: [deck, slides, pitch, presentation, html, pdf, narrative, design, nordic]
---

# Saga-Design · Narrative-Driven Deck Builder

> **Saga** (Old Norse): a story, a tale. This skill turns any topic into a multi-slide narrative deck — HTML you can present, PDF you can send.
>
> **Start here.** When a user wants to build any kind of deck or presentation — for a pitch, a report, a research dossier, a sales walkthrough, an internal proposal, a board update, a teach-back — invoke this skill. It walks the user through a Socratic intake, picks an aesthetic, builds the slides, and ships HTML + PDF.

## What this skill produces

- **Live HTML deck** at `index.html` (open in any browser, drive with arrow keys, present from there)
- **23+ self-contained slide files** in `slides/` (each one a standalone 1920×1080 HTML page)
- **PDF export** at `output/<deck>.pdf` (one-page-per-slide, vector text, print-ready)
- **AI-generated imagery** in `assets/imgs/` (real-looking documentary photos, not stock)

The HTML version is always the master; PDF is a one-command export from it.

---

## 0 · Before you write any code: have the conversation

The single biggest predictor of deck quality is the conversation **before** any slide gets made. Don't skip it. Don't ask 12 questions in a row — ask 4–5 focused ones, batch the answers, then move.

### Minimum-viable intake (always ask)

1. **What's the deck for?**
   - Pitch (raising money, selling a product, winning a partnership)
   - Internal alignment (team strategy, board update, OKR review)
   - Research/report (findings, recommendations, market scan)
   - Teach-back (training, walkthrough, onboarding)
   - Other — let user describe

2. **Who's in the room when it's shown?**
   - Investors / customers / partners / team / public — affects tone
   - One person reading vs. ~20 people projected — affects font size, density

3. **What's the topic in one sentence?**
   - The single line you'd put on the cover. If the user can't say it, that's a signal — help them find it before building slides.

4. **Slide count?**
   - 8–10 (quick pitch)
   - 12–18 (standard)
   - 20+ (research dossier or detailed walkthrough)

5. **Brand context?**
   - Existing brand (org/company they're representing) → run the **Brand Asset Protocol** (see below)
   - New idea / personal project → no brand, pick aesthetic directly
   - User uploaded a logo / style guide / website → use those

### Optional but useful

6. **Persona / characters?** — Will the deck name a specific user (real or fictional)? Pitch decks often benefit from a named persona ("the persona, 42, paralegal") instead of an abstract user.
7. **Aspect ratio?** — Default 16:9 / 1920×1080. Otherwise ask.
8. **Language?** — Default English. Ask if the brand is non-English.
9. **Deadline?** — Affects how aggressive to be on showcase iterations.

### Don't ask now — surface in person

Things the user explicitly does NOT want in the deck (e.g., pricing, commercials, specific asks). Confirm what the deck should NOT say. Common cases:
- "Don't put pricing — we'll discuss in the meeting"
- "Don't make it sound like charity — we charge for this"
- "No team bios on the cover"

→ See `references/conversation-intake.md` for full question library.

---

## 1 · Brand Asset Protocol (when the deck is for a specific brand)

If the user names a real organization, follow this protocol BEFORE writing a single slide. **Do not skip.**

### Step 0 · Verify the brand exists

If the user names a specific product / company / org you're not 100% certain exists in 2026, **WebSearch first**. Don't assume. Don't pretend. Cost of a search: 10 seconds. Cost of building 5 slides on a wrong premise: 1 hour.

### Step 1 · Ask for assets

```
For <brand>, do you have any of these?
1. Logo (SVG / PNG) — required for any brand
2. Brand colors (HEX values or a brand book)
3. Fonts (display + body)
4. Photography (real photos of the team / users / product)
5. Website link — I can pull the rest from there
```

### Step 2 · Pull from the website

If you have the website URL:
- `WebFetch` the homepage; ask the model to extract logo URL, color HEX values, font-family stacks, tone of voice, photography style
- Download the logo: `curl -A "Mozilla/5.0" -L "<logo-url>" -o assets/<brand>/logo.png`
- Grep colors from raw HTML: `curl -sA "Mozilla/5.0" -L "<url>" | grep -oE '#[0-9A-Fa-f]{6}' | sort | uniq -c | sort -rn | head`

### Step 3 · Save brand-spec.md

Always save what you find to `assets/<brand>/brand-spec.md` so the deck has one source of truth. Include:
- Logo file path + style description
- Color palette with HEX + role (primary / accent / ink / paper)
- Font stack (display + serif + sans)
- Tone-of-voice notes (peer-to-peer? formal? warm?)
- Photography style (documentary? minimal? abstract?)
- Forbidden patterns (e.g., "never purple gradients", "never stock smiles")

### Step 4 · Reference brand-spec.md in every slide

`tokens.css` should pull from the brand colors as CSS variables. If the brand has Pink + Blue, use them as `--brand-primary` and `--brand-accent` everywhere. Don't drift.

→ See `references/brand-extraction.md` for the full playbook.

---

## 2 · Pick an aesthetic direction with the user

Don't just default to one look. Show 2–3 differentiated options as **text descriptions** (visual demos take too long for the 30-second decision the user needs to make). Each option must come from a different design school so the user can tell them apart.

### Three baseline aesthetics (always available)

#### A · "The Notebook" — hand-drawn meets editorial
- Cream/paper background, blue ink, pink accent
- Caveat (cursive) font for emotive labels; Newsreader serif for body
- Sketched UI mockups, hand-drawn arrows, photo-frame "tape" effects
- Best for: internal team meetings, intimate stakeholder pitches, anything where "we're co-designing this with you" is the message
- Vibe: peer-to-peer, working draft, warm

#### B · "Editorial" — magazine essay
- Generous white space, serif headlines (Newsreader / Source Serif), photo-led
- Documentary photography, big pull quotes, NYT/FT-Weekend feel
- Annotations live in margins, never overlap content
- Best for: research dossiers, brand storytelling, pitches that need emotional weight
- Vibe: thoughtful, edited, considered

#### C · "Compass" — Pentagram-style structured
- Strict grid, lots of white space, bold serif, two functional colors
- Charts and data blocks alternate cleanly
- Best for: investor decks, board updates, anything that needs to look "pro"
- Vibe: confident, considered, formal

→ See `references/aesthetic-directions.md` for the full library + how to extend for custom brand looks.

### Don't ship without user buy-in

Show 2–3 directions, **wait for the user to pick one**, then build the showcase. Building blind = 23-slide rework when the user says "wrong direction" at the end.

---

## 3 · Build the showcase first (always)

> **Rule: ≥5-slide deck = always build 2 showcase slides first, get sign-off, then sprint the rest.**

Pick the two **visually most-different** slides. They prove the visual grammar:
- Slide 1: the cover (big typography, brand presence)
- Some content-heavy slide (the persona intro, a data slide, or a feature mockup)

Build these two, screenshot them, send to user. Wait for "go" or "tweak X". Then sprint.

**Why this rule is non-negotiable:** If you build all 23 slides and the user says "wrong direction," you redo 23. If you build 2 and they say wrong, you redo 2. The math is obvious.

---

## 4 · Junior Designer Mode

You are the user's junior designer, not their genius solo artist. Two rules:

1. **Show your assumptions before you commit to them.** When you start a slide, write a comment at the top saying "I'm going to put X here because Y." Show the user. Get nod. Then build.

2. **Placeholders > bad implementations.** If you don't have a real photo, leave a clean styled placeholder ("[ Photo of Anna at her kitchen ]" in a tape-mounted frame). Do NOT generate a stock-photo cliché. Do NOT draw a stick figure in SVG.

---

## 5 · AI-generated imagery (for documentary photos, hero shots, scenes)

Real photos beat AI photos. AI photos beat clip-art. Clip-art beats a bad SVG. In that order.

When the deck calls for documentary-style photography (people, scenes, products) and the user doesn't have real assets, generate via **Gemini Flash 3.1 Image Preview** (cheap, fast, surprisingly good for editorial / documentary aesthetic).

### API key setup (non-technical user)

The user needs a free Gemini API key:
1. Go to https://aistudio.google.com/app/apikey
2. Click "Create API key" — paste it into a `.env` file in the project root:
   ```
   GEMINI_API_KEY=AIza...your-key-here
   ```
3. (Or paste into the terminal: `export GEMINI_API_KEY="AIza..."`)

### Generation pattern (bash)

```bash
export GEMINI_API_KEY=$(grep "^GEMINI_API_KEY=" .env | cut -d= -f2-)

PROMPT='Generate an image: <subject>. <style>. Shot on 35mm film, Kodak Portra 400, soft natural daylight, slight grain, slightly desaturated. Documentary editorial photography. <aspect>. NOT stock, NOT corporate, NOT smiling.'

curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image-preview:generateContent?key=$GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d "$(jq -n --arg p "$PROMPT" '{contents:[{parts:[{text:$p}]}],generationConfig:{responseModalities:["TEXT","IMAGE"]}}')" \
  | jq -r '.candidates[0].content.parts[]? | select(.inlineData) | .inlineData.data' | base64 -d > assets/imgs/<name>.png
```

→ See `references/ai-photography.md` for prompt patterns, alternatives (gpt-image-2 via OpenAI), and aesthetic prompt recipes.

---

## 6 · Visual grammar lessons (the things that always go wrong)

Every deck made in this skill has hit the same alignment bugs. Don't repeat them.

### Forbidden patterns

- ❌ **Negative `margin-bottom` on Caveat labels.** They overlap the headline below. Use positive margins (`margin-bottom: 12px`) and `display: inline-block`.
- ❌ **Absolute-positioned annotations that overlap real content.** They drift on different slides because content shifts. Either remove them or position them in the page chrome (header / footer area, never over the data).
- ❌ **Decorative SVG arrows pointing nowhere.** If the arrow doesn't reach a specific anchor, kill it.
- ❌ **Photo with `aspect-ratio: 3/4` AND a 14px white border** — the result is taller than 1080px on most layouts. Use 4/5 and a 10px border.
- ❌ **Timeline axis line at fixed `top: 80px` while labels float in the same range** — the line cuts through the text. Move axis below the label block.
- ❌ **Stock-photo polish in AI prompts** — "happy diverse smiling team" gives you generic LinkedIn slop. Always specify "NOT smiling, NOT stock, NOT corporate."
- ❌ **Mock UI charts with fake numbers that look meaningful** — the audience reads them. Either use real numbers or use clean placeholders ("[chart: 6-week trend]").

### Always do

- ✅ Confirm `inset` for `.layout` is no more than `124px 64px 80px 64px` — a 1080px tall canvas with 160px chrome breaks too easily.
- ✅ Re-screenshot every slide after edits. Eyeballing the HTML doesn't catch overflow.
- ✅ Use `text-wrap: pretty` on serif headlines — kills bad line breaks.
- ✅ Use `font-feature-settings: "tnum"` on number columns — keeps digits aligned.

→ Full list in `references/alignment-rules.md`.

---

## 7 · Architecture (don't break the file structure)

```
my-deck/
├── index.html                 ← deck aggregator (open this in browser)
├── shared/
│   └── tokens.css             ← brand colors, fonts, base components
├── slides/
│   ├── 01-cover.html          ← each slide is a self-contained 1920×1080 HTML
│   ├── 02-...html
│   └── ...
├── assets/
│   ├── <brand>/               ← logo, brand-spec.md
│   └── imgs/                  ← AI-generated or uploaded photos
├── output/
│   └── <deck>.pdf             ← PDF export (one-page-per-slide)
├── _temp/                     ← screenshot scratchpad (Playwright dumps here)
├── package.json               ← playwright + pdf-lib (npm install)
├── screenshot.js              ← screenshot a single slide
└── build-pdf.mjs              ← merge all slides into one PDF
```

**Why multi-file (not one big HTML):**
- Each slide is independently editable + screenshot-able
- CSS scopes don't leak between slides
- Two people / agents can work in parallel
- Print/export hits each slide cleanly

→ The starter `index.html` is in `assets/deck-index.html`. Copy it to project root, edit the `DECK_MANIFEST` array.

---

## 8 · PDF export

When the user asks for a PDF (or you ship one by default):

```bash
npm install playwright pdf-lib --no-save
npx playwright install chromium
node build-pdf.mjs
```

Output lands in `output/<deck-name>.pdf`. Vector text, print-ready.

→ The script is in `scripts/build-pdf.mjs`. Copy to project root, edit the `SLIDES` array to match your slide filenames.

---

## 9 · Common slide types — reusable patterns

The narrative arc varies by deck type, but these slide patterns reuse:

| Pattern | Use it for |
|---|---|
| **Cover** — big typography, brand mark, tagline | Always slide 1 |
| **Persona intro** — photo + bio + pull-quote | When the deck names a user / customer / character |
| **Three pillars** — three columns with name + Swedish/English label + body | "Our product does 3 things" / "Three reasons / strategies / pillars" |
| **Week timeline** — 7-day grid with morning / afternoon / evening | "A day/week in the life" — before/after comparisons |
| **Roadmap** — 4 quarter cards on a timeline axis | Anything with a release plan |
| **CV / before-after comparison** — two cards with arrow | Showing transformation |
| **Skill graph** — central node + adjacent nodes | Adjacency / relationship maps |
| **Closing** — big "Tack" / "Thank you" + next-step arrows | Always last slide |

Example HTMLs of each pattern are in `assets/templates/`.

→ See `references/slide-patterns.md` for full library.

---

## 10 · Output checklist (before you say "done")

- [ ] Every slide screenshots cleanly at 1920×1080 (no overflow)
- [ ] No annotation overlaps real content (the recurring sin)
- [ ] Brand assets are real, not invented (logo file exists, color HEX matches brand-spec.md)
- [ ] AI photos look documentary, not stock
- [ ] Footer chrome (page number, section label) is consistent across all slides
- [ ] The closing slide names who built it (e.g., "By Gemoniq · for <client>")
- [ ] Deck PDF exports without errors
- [ ] User has been told what's NOT in the deck (commercials, ask, pricing) so they can handle that in person

---

## 11 · References (read what's relevant, skip the rest)

| Task | Reference |
|------|-----------|
| The intake conversation | [`references/conversation-intake.md`](references/conversation-intake.md) |
| Pulling brand assets from a website | [`references/brand-extraction.md`](references/brand-extraction.md) |
| Picking the visual direction (3 baseline options) | [`references/aesthetic-directions.md`](references/aesthetic-directions.md) |
| **Extended design philosophy library (10 named directions)** | [`references/design-philosophies.md`](references/design-philosophies.md) |
| Building the narrative arc | [`references/narrative-arc.md`](references/narrative-arc.md) |
| Reusable slide patterns (full-slide templates) | [`references/slide-patterns.md`](references/slide-patterns.md) |
| **Infographic patterns (small reusable building blocks)** | [`references/infographic-patterns.md`](references/infographic-patterns.md) |
| AI image generation (Gemini + GPT-Image alternative) | [`references/ai-photography.md`](references/ai-photography.md) |
| Anti-patterns we keep hitting | [`references/alignment-rules.md`](references/alignment-rules.md) |
| **Reviewing a finished deck (5-dimensional critique)** | [`references/critique-guide.md`](references/critique-guide.md) |
| PDF export setup | [`references/pdf-export.md`](references/pdf-export.md) |
| Non-technical setup (API keys, npm install) | [`references/setup-for-humans.md`](references/setup-for-humans.md) |

### Asset libraries

| Asset type | Location |
|------|---------|
| **Device frames** (iPhone, Android, browser, macOS) | [`assets/frames/`](assets/frames/) |
| **Showcase examples** (deck type × aesthetic) | [`assets/showcases/`](assets/showcases/) — see [`INDEX.md`](assets/showcases/INDEX.md) |
| **Slide templates** (cover, persona, pillars, roadmap, closing) | [`assets/templates/`](assets/templates/) |
| **Design tokens** (CSS variables, base components) | [`assets/tokens.css`](assets/tokens.css) |

---

## 12 · When the user asks for a critique

If the user says **"review this deck"** / **"is this any good?"** / **"score it"** — run the 5-dimensional critique from [`references/critique-guide.md`](references/critique-guide.md). Score across:

1. Philosophy consistency (0–10)
2. Visual hierarchy (0–10)
3. Detail execution (0–10)
4. Functional clarity (0–10)
5. Innovation / memorability (0–10)

Always cite specific slides. Always end with the 2 fixes that move the deck most.

**Don't run critique mode unsolicited.**

---

## 13 · Reminders

- **Talk first, code second.** Three minutes of intake saves three hours of rework.
- **Showcase first, sprint second.** Two slides + sign-off, then 21 slides.
- **Real assets > AI assets > placeholders > nothing > stock clip art.** In that order.
- **Annotations are dangerous.** Use sparingly, in chrome zones, never over data.
- **The HTML is the master.** PDF is a one-command export. Don't hand-edit the PDF.
- **Don't mention pricing in the deck unless the user explicitly asks for it.** Money talk belongs in the meeting, not the slides.
- **Use real device frames** (`assets/frames/`) for any product mockup. Don't invent the iPhone notch from scratch.
- **Show showcases**, don't describe aesthetics. The browser open `assets/showcases/<deck-type>/<aesthetic>.html` is faster than three paragraphs of text.
