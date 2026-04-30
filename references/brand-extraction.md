# Brand Asset Protocol

When the deck is for a specific brand (existing org, real company, named client), pull real brand assets BEFORE writing slides. Don't invent colors. Don't approximate the logo. Don't pick fonts that "feel right."

---

## Step 0 · Verify the brand exists

If you're not 100% certain the brand exists in the current year:

```bash
# Use WebSearch first
WebSearch("<brand name> <year> latest")
```

This catches:
- Brands the user thinks exist but don't (yet)
- Recent rebrands / mergers
- Wrong-name typos

**Cost of a search:** 10 seconds. **Cost of building 5 slides on a wrong premise:** 1 hour.

---

## Step 1 · Ask the user for what they have

```
For <brand>, do you have any of these?
1. Logo (SVG or high-res PNG, with transparent background)
2. Brand colors (HEX values or a brand book)
3. Fonts they use (Display + Body)
4. Photography style (real photos of team / users / product)
5. Website URL — I can pull the rest from there if you don't have files
```

Cover both: what they HAVE and what they can SEND.

---

## Step 2 · Pull from the website

If you have the URL:

### 2a · Fetch the homepage

```bash
curl -sA "Mozilla/5.0" -L https://example.com -o /tmp/brand-home.html
```

Use `WebFetch` with a structured extraction prompt:

> Extract: 1) The exact logo image URL or SVG markup (look in the header/nav), 2) Primary brand colors as HEX values from inline CSS or visible elements, 3) The fonts used for headings and body text, 4) Tone of voice / mission statement / tagline, 5) Photography style — real photos / illustrations / abstract? 6) Any other visual signature elements (specific shapes, patterns, gradients).

### 2b · Download the logo

```bash
mkdir -p assets/<brand>/
curl -sA "Mozilla/5.0" -L "<logo-url>" -o assets/<brand>/logo.png
```

Verify the file is real (not 0 bytes, not a 404 HTML page):
```bash
file assets/<brand>/logo.png
ls -la assets/<brand>/logo.png
```

### 2c · Grep colors from the raw HTML

```bash
grep -oE '#[0-9A-Fa-f]{6}' /tmp/brand-home.html \
  | sort | uniq -c | sort -rn | head -20
```

You'll get a frequency-ranked list. The top 3–5 (excluding `#ffffff`, `#000000`, `#444444`-ish neutrals) are usually the brand colors.

Also try `rgba()`:
```bash
grep -oE 'rgba?\([^)]+\)' /tmp/brand-home.html | sort | uniq -c | sort -rn | head
```

### 2d · Find fonts

```bash
grep -oiE 'font-family[^;"]*' /tmp/brand-home.html | sort -u
```

Then Read the logo image to confirm the lettering matches what the homepage uses.

### 2e · Photography style

Browse the homepage screenshots / hero images:
- Real photos of people? → AI-gen prompt: "documentary editorial, 35mm film, soft daylight, slight grain"
- Illustration / line art? → Don't mix with photography in the deck
- Abstract / brand mark only? → No photography needed

---

## Step 3 · Save `assets/<brand>/brand-spec.md`

This file is the single source of truth for the deck. Structure:

```markdown
# <Brand Name> · Brand Spec
> Source: <homepage-url> + logo file
> Captured: <date>

## Logo
- Master file: `assets/<brand>/logo.png` (size, transparent BG)
- Source URL: `<original-url>`
- Style: <descriptor — hand-drawn? geometric? wordmark? lockup?>
- DO / DON'T list

## Color palette

| Role | HEX | Notes |
|---|---|---|
| **Primary** | #XXXXXX | When/why used |
| **Accent** | #XXXXXX | |
| **Ink (text)** | #1A1A1A | |
| **Paper (BG)** | #FAFAFA | |
| **Forbidden** | — | "no purple gradients", "no neon" |

## Typography

| Use | Font Stack |
|---|---|
| Display / accents | <Caveat / Newsreader / specific brand font> |
| Headlines / serif | <Newsreader / Georgia> |
| Body | <Inter / system> |

## Tone of voice

- 3–5 sentences from the homepage that capture the voice
- Forbidden phrases (corporate jargon they avoid)

## Photography style

- Documentary / editorial / abstract / illustration
- Real photos of: <team / users / product>
- For AI-generated stand-ins: <specific prompt cues>

## Signature details (the 120% to honor)

- 2–3 things this brand does that no other brand does (the "this is us" moments)
- Use them as visual anchors in the deck

## Forbidden patterns

- ❌ <thing the brand never does>
- ❌ <stock-photo cliché this brand avoids>
```

---

## Step 4 · Inject brand into `tokens.css`

Edit `shared/tokens.css` to use the brand colors as CSS variables:

```css
:root {
  --paper: #FAF7F2;             /* from brand or default cream */
  --ink: #1A1A1A;
  --brand-primary: #1C70B7;     /* brand-spec.md primary */
  --brand-accent: #E7317C;      /* brand-spec.md accent */
  --navy: #0E1133;              /* brand-spec.md or default */
  --amber: #FF9F0D;             /* brand-spec.md or default */

  --font-display: 'Caveat', cursive;
  --font-serif: 'Newsreader', Georgia, serif;
  --font-sans: 'Inter', -apple-system, sans-serif;
}
```

Every slide that uses `var(--brand-primary)` will automatically pick up the right color.

---

## Step 5 · Reference real assets in slides, not placeholders

In every slide where the logo appears:

```html
<img src="../assets/<brand>/logo.png" alt="<Brand Name>" class="masthead-logo">
```

Don't redraw the logo in CSS. Don't approximate it in SVG. Use the real file.

---

## Common gotchas

### Hubspot / CMS-hosted images

URLs like `https://example.com/hs-fs/hubfs/logo.png?width=...&name=...` are usually CDN URLs. Curl them, but don't link the deck to them at runtime — the URL might rotate. Always download the file locally.

### Logo with text outline (printed at small size)

If the brand uses a wordmark logo and the deck shows it small, switch to the icon-only mark if available. Most brands have both.

### Light-on-dark version

If the deck has dark sections, you'll need a white version of the logo. If the brand has one, download it. If not, invert the original in image editor (or use CSS `filter: invert(1)` as a last resort, but it's lossy).

### Brand colors that don't survive the deck aesthetic

Sometimes the brand color clashes with the chosen aesthetic. Example: a neon-green brand on the "Notebook" cream-paper aesthetic looks loud. Tell the user, suggest a darker tint of the brand color for the deck context.

---

## When the user has no brand

For new projects / personal ideas with no brand, **don't invent fake brand colors.** Use the default palette in `tokens.css`:

- Paper: `#FAF7F2`
- Ink: `#1A1A1A`
- Brand primary: `#1C70B7` (calm blue)
- Brand accent: `#E7317C` (warm pink)

These are aesthetic defaults that work for most decks. If the user wants something specific, ask:

> Want me to pick the brand colors for you, or do you want something specific (mood / industry / a reference site you like)?
