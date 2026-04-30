# Critique Guide — Reviewing a Finished Deck

When the user says *"review this deck"*, *"is this good?"*, *"score it"*, or *"give me feedback"* — run the 5-dimensional critique below. Don't give vague praise. Don't be needlessly harsh. **Critique the deck, not the designer.**

> Adapted from huashu-design's expert review framework, scoped to slide decks.

---

## When to invoke

- User explicitly asks for a review ("review this", "score this", "is this any good?")
- User uploads a deck and asks "thoughts?"
- User says "be honest"
- After a major edit pass when you want to self-check before declaring done

**Don't run critique mode unsolicited** — it's annoying and patronizing. Wait for the ask.

---

## The 5 dimensions

Score each from **0–10**. Average for a total / 50.

### 1 · Philosophy consistency (0–10)

> Does the deck have ONE clear visual language, executed consistently across all slides?

| Score | What it looks like |
|---|---|
| 9–10 | Same fonts, same color palette, same chrome, same photography style. A reader could remove slide numbers and still place each slide in order. |
| 7–8 | Mostly consistent, with one or two slides that drift |
| 5–6 | Three competing aesthetics fighting each other (mixed serifs, mixed accent colors) |
| 3–4 | Slides look like they came from 3 different decks |
| 0–2 | Random visual chaos |

**Common dings (-1 each):**
- Caveat font used on some slides, ignored on others
- Page number formatting inconsistent
- Mixing 3+ accent colors when the brand has 2
- Typography weight + size jumps without reason
- Photo treatment inconsistent (some have tape effect, some don't)

### 2 · Visual hierarchy (0–10)

> Can a reader, in 5 seconds, identify the most-important thing on each slide?

| Score | What it looks like |
|---|---|
| 9–10 | Every slide has a clear focal point. Body copy supports the headline; headline supports the slide's role in the arc. |
| 7–8 | Most slides have clear hierarchy; 1–2 are visually flat |
| 5–6 | Several slides have 3+ competing focal points |
| 3–4 | Pages of bullet lists with no hierarchy |
| 0–2 | Walls of text, no breathing room |

**Common dings:**
- Headline + sub-headline + lede + body all the same weight
- Bullet lists where every bullet is bold (= nothing is bold)
- Charts without a clear "the point" callout
- Multiple competing color emphases on one slide

### 3 · Detail execution (0–10)

> Does the deck reward closer inspection, or does it fall apart at zoom?

| Score | What it looks like |
|---|---|
| 9–10 | Tabular numbers align, kerning on display fonts looks intentional, hand-drawn elements feel deliberate, dates / units / capitalization are consistent throughout. |
| 7–8 | Most details right; 2–3 small inconsistencies |
| 5–6 | Numbers misalign, capitalization inconsistent, em-dashes / en-dashes / hyphens used interchangeably |
| 3–4 | Visible misalignments, typos, broken layouts |
| 0–2 | Looks rushed or AI-generated |

**Common dings:**
- Numbers not using `font-feature-settings: "tnum"` → digits jitter
- Mix of straight quotes and curly quotes
- Inconsistent date format ("Apr 22" vs "April 22, 2026" vs "22/4")
- Annotations overlap content
- Element rotation visible on hover but not in final render
- Text overflows containers on some slides

### 4 · Functional clarity (0–10)

> Does the deck do its job — convince / inform / teach — for its actual audience?

| Score | What it looks like |
|---|---|
| 9–10 | Every slide earns its place. The arc is legible. The ask (or the recommendation) is unambiguous. |
| 7–8 | Strong arc with one or two filler slides |
| 5–6 | Too many slides — could lose 30% with no information loss |
| 3–4 | Topic is unclear after slide 5; user has to "figure out" what the deck is about |
| 0–2 | Could be summarized in a 1-page memo |

**Common dings:**
- Cover doesn't state the topic in one sentence
- Persona slide buried at slide 12 instead of slide 5
- "Three pillars" that are actually four
- Closing slide doesn't make next-step clear
- Data slide without a "so what"

### 5 · Innovation / memorability (0–10)

> Will the audience remember anything about this deck a week from now?

| Score | What it looks like |
|---|---|
| 9–10 | At least one slide is genuinely surprising. The deck has a signature element (a recurring motif, a unique photo style, a distinctive typographic choice). |
| 7–8 | Polished but predictable |
| 5–6 | Could be any deck for any company |
| 3–4 | Generic — Inter font, blue accent, photos of "diverse smiling team" |
| 0–2 | Reads as AI-generated slop |

**Common dings:**
- No persona / no human story
- Stock-photo aesthetic
- "Three pillars" without the pillars actually being differentiated
- Roadmap that's just bullets, no visual structure
- Closing slide is a thank-you with no recall hook

---

## How to deliver the critique

```
Critique of <deck name> · <date>

OVERALL: 36/50 — Strong, with two specific fixes that would move it to 42+.

Philosophy consistency:  8/10
  ✓ Single typography palette (Newsreader + Inter + Caveat) used cleanly
  ✓ Color discipline — pink and blue, no creep
  ✗ Slide 14's CV mockup uses a different sans-serif than the rest

Visual hierarchy:  7/10
  ✓ Cover and persona slides have clear focal points
  ✗ Slide 6 (week timeline) — the takeaway stats compete with the grid for attention. Try lowering the grid contrast.
  ✗ Slide 16 (engine) — three columns with equal weight; user doesn't know which to read first

Detail execution:  8/10
  ✓ Numbers tabular-aligned in tracker mockup
  ✓ Em-dash usage consistent throughout
  ✗ Slide 19 has "Q1–Q2 2027" in one place and "Q1-Q2" (en-dash vs hyphen) in another
  ✗ Photo captions use different typeface treatments slide-to-slide

Functional clarity:  8/10
  ✓ Arc is legible: problem → product → roadmap → working together
  ✓ Ask removed from slide 22 — commercials in person
  ✗ Slide 8 (introducing) repeats slide 1's content; could merge

Innovation / memorability:  5/10
  ✓ The hand-drawn pink heart is a strong signature
  ✗ No moment of surprise — every slide is predictable from the prior
  ✗ The "before / after week" pair is a great structural choice but execution is symmetric — could lean into the contrast more

TWO FIXES THAT'D MOVE THIS TO 42+:
1. Slide 8 (Introducing) is redundant with slide 1. Merge or kill.
2. Slide 13 (week with Pathway) should visually feel DIFFERENT from slide 6. Right now both use the same grid color. Try shifting the "after" version to a warmer palette so the eye registers "things changed."
```

---

## Tone rules

- **Critique the deck, not the designer.** Never say "you missed X." Say "slide N has X."
- **Don't soft-pedal.** If something is broken, say so.
- **Always cite specific slides.** "Some slides have hierarchy issues" is useless. "Slide 6 has competing focal points between the grid and the takeaway stats" is actionable.
- **Always end with the 2 fixes that move the deck most.** A 30-item list is overwhelming; the user needs to know the lever.

---

## What NOT to do

- ❌ Don't run critique mode after every minor edit
- ❌ Don't hand out perfect 50/50 scores — there's always something
- ❌ Don't critique tone / writing voice unless asked (that's a copy review, different)
- ❌ Don't compare to other decks the user didn't ask about
- ❌ Don't say "AI-generated" as a critique unless it actually IS that bad
