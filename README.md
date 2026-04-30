# Saga-Design

> A skill for building beautiful, narrative-driven slide decks — for anyone, even if you don't write code.

![Saga · example decks](demos/ev-charging/01-cover.png)

---

## What it does

You describe what you need. Saga interviews you. Picks an aesthetic with you. Builds the slides. Generates AI documentary photography if you need it. Ships HTML + PDF.

```
You →   "Make me a 20-slide pitch deck for our new product, an AI job-search
         tool for immigrant women. The audience is the partner team.
         Use the brand assets I'll share."

Saga →  4 questions
        ↓
        3 visual directions to pick from
        ↓
        2 showcase slides → you sign off
        ↓
        Sprints 21 more slides + AI portraits
        ↓
        index.html in your browser. Tack.
```

---

## See it work — 3 example decks built with Saga

### 1 · EV charging market 2026 (Research dossier · "Editorial" aesthetic)

> Magazine essay treatment. AI-generated documentary photography of a Stockholm charging station at dusk.

| Cover | Finding (data + sources) |
|---|---|
| ![](demos/ev-charging/01-cover.png) | ![](demos/ev-charging/02-finding.png) |

### 2 · Q2 2026 Board update (Board update · "Compass" aesthetic)

> Pentagram-style structured. Big numbers, KPI grid with off-track flags. No fluff, no charity-coded language.

| Cover | Headline number | KPI grid |
|---|---|---|
| ![](demos/q2-board/01-cover.png) | ![](demos/q2-board/02-headline.png) | ![](demos/q2-board/03-kpis.png) |

### 3 · Lumen observability platform (Product walkthrough · "Notebook" aesthetic)

> Dark-mode UI mockup with sticky-note callout. Real-feeling incident triage screen, not a mockup of a mockup.

| Cover | Buyer pain (with AI portrait) | Feature deep-dive |
|---|---|---|
| ![](demos/lumen/01-cover.png) | ![](demos/lumen/02-buyer-pain.png) | ![](demos/lumen/03-feature.png) |

---

## Setup (5 minutes, one-time)

### 1 · Install

```bash
npx skills add realaman90/saga-design
```

Or copy the folder manually to `~/.claude/skills/saga-design/`.

### 2 · Get an image-generation API key

You need ONE of these for AI photography. (Free tier is text-only — image generation is paid on both providers.)

**Option A · Google Gemini** (recommended for documentary photography)
- Get a key at **[aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)** (free Google account)
- Image generation cost: ~$0.04 per image (a 25-slide deck with 5 images = ~$0.20)
- Free tier covers text but NOT image generation

**Option B · OpenAI gpt-image-2** (recommended for images with legible text / dense infographics)
- Get a key at **[platform.openai.com/api-keys](https://platform.openai.com/api-keys)**
- Image generation cost: ~$0.10–0.20 per image depending on `quality` setting

### 3 · Save the key

In your project folder, make a file called `.env`. Use whichever provider you picked:

```
# For Gemini:
GEMINI_API_KEY=AIza...your-key-here

# For OpenAI:
OPENAI_API_KEY=sk-...your-key-here
```

Skip step 2–3 entirely if you don't need AI photos — the skill uses styled placeholders instead. The deck still works, the photos are just blank-ish boxes.

---

## Use it

Just talk to your AI assistant (Claude, Cursor, Codex, etc.):

```
"Make me a 12-slide board update deck for Q2 2026. KPIs first,
then 2 risks, then asks. Aesthetic should feel structured and
investor-ready (not warm)."
```

Saga will:

| Step | What happens |
|---|---|
| 1 | Asks 4–5 quick questions to understand audience + topic |
| 2 | Pulls your brand assets (logo, colors, fonts) if you have a website |
| 3 | Shows 2–3 visual directions to pick from |
| 4 | Builds 2 sample slides → waits for your sign-off |
| 5 | Sprints the rest of the deck (~10 minutes) |
| 6 | Generates AI photos if needed |
| 7 | Opens the deck in your browser |
| 8 | Exports as PDF when you ask |

---

## What's inside (the skill structure)

```
saga-design/
├── SKILL.md                    ← The brain — your AI reads this first
├── README.md                   ← You're reading it
├── CHANGELOG.md                ← What changed in each version
├── LICENSE                     ← Personal use only · contact for commercial
├── test-prompts.json           ← 6 example prompts you can paste
│
├── references/                 ← Deep-dive guides (skill reads these as needed)
│   ├── conversation-intake.md  ← The 5 questions to ask first
│   ├── brand-extraction.md     ← Pulling brand assets from a website
│   ├── aesthetic-directions.md ← 3 baseline visual styles
│   ├── design-philosophies.md  ← 15 named directions across 5 schools
│   ├── narrative-arc.md        ← 6 deck-type story structures
│   ├── slide-patterns.md       ← 10 reusable slide layouts
│   ├── infographic-patterns.md ← 7 building blocks (graph, pipeline, timeline)
│   ├── ai-photography.md       ← Gemini + GPT-Image-2 prompts
│   ├── alignment-rules.md      ← Anti-patterns we keep hitting
│   ├── critique-guide.md       ← 5-dimensional deck review
│   ├── pdf-export.md           ← How to ship PDF
│   └── setup-for-humans.md     ← Non-technical user guide
│
├── assets/
│   ├── tokens.css              ← Brand colors, fonts, base CSS
│   ├── deck-index.html         ← Multi-slide aggregator (open in browser)
│   ├── frames/                 ← iPhone, browser, macOS, Android device chrome
│   ├── templates/              ← 5 working slide templates (cover, persona, etc.)
│   └── showcases/              ← 7 sample slides across deck types × aesthetics
│
├── scripts/
│   ├── build-pdf.mjs           ← HTML → PDF
│   └── screenshot.js           ← Slide screenshotting
│
└── demos/                      ← Real decks shipped with Saga
    ├── README.md
    ├── ev-charging/            ← EV market dossier · Editorial aesthetic
    ├── q2-board/               ← Board update · Compass aesthetic
    └── lumen/                  ← Lumen observability · Notebook (dark UI)
```

---

## What it won't do

❌ **Pricing in the deck** — money talk belongs in your meeting, not the slides
❌ **Charity framing** — even when you're working with nonprofits, you're a vendor
❌ **Stock-photo clichés** — AI photography is documentary / editorial, never "happy diverse smiling team"
❌ **Build without showcase sign-off** — saves you from 23-slide rework when the direction is wrong
❌ **Pretend to know things it doesn't** — searches the web to verify brands / facts before designing

---

## What if I don't have an API key?

You can build the entire deck without one. Saga uses clean styled placeholders where AI photos would go. When you get a key later, paste into `.env` and re-run.

You can also use **OpenAI's `gpt-image-2`** instead — see [`references/ai-photography.md`](references/ai-photography.md).

---

## Credits

Built by **[Gemoniq](https://gemoniq.com)**.

Named after the Old Norse word for **story**.

---

## License

**Personal use unrestricted.** Commercial / enterprise use requires authorization — contact [founders@gemoniq.com](mailto:founders@gemoniq.com).

[`LICENSE`](LICENSE) has the full terms.

---

## Made with care, in Stockholm.
