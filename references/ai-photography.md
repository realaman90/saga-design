# AI Photography for Decks

When a deck calls for documentary-style imagery — portraits, scenes, products — and the user doesn't have real assets, generate them.

**Real photos > AI photos > clean placeholders > stock-photo clichés.** In that order.

---

## Two model paths

### Path A · Gemini Flash 3.1 Image Preview (default)

**Why:** Fast, cheap, surprisingly good for editorial / documentary aesthetic. Free tier covers ~1500 images/day.

**Cost:** Free tier; paid is ~$0.04/image.

### Path B · OpenAI gpt-image-2 (alternative for dense text / UI)

**Why:** Better at rendering legible text in images, identity-preserving edits, structured visuals.

**Cost:** ~$0.10–0.20/image depending on quality.

---

## Setup (Gemini)

The user provides their key (free at https://aistudio.google.com/app/apikey).

In the project root:
```bash
echo 'GEMINI_API_KEY=AIza...' > .env
```

Or in a session:
```bash
export GEMINI_API_KEY="AIza..."
```

---

## Generation pattern (Gemini · bash)

```bash
export GEMINI_API_KEY=$(grep "^GEMINI_API_KEY=" .env | cut -d= -f2-)

PROMPT='Generate an image: <subject>. <style>. Shot on 35mm film, Kodak Portra 400, soft natural daylight, slight grain, slightly desaturated. Documentary editorial photography. <aspect>. NOT stock, NOT corporate, NOT smiling.'

curl -s -X POST \
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image-preview:generateContent?key=$GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d "$(jq -n --arg p "$PROMPT" '{contents:[{parts:[{text:$p}]}],generationConfig:{responseModalities:["TEXT","IMAGE"]}}')" \
  | jq -r '.candidates[0].content.parts[]? | select(.inlineData) | .inlineData.data' | base64 -d \
  > assets/imgs/<filename>.png
```

Verify the output:
```bash
file assets/imgs/<filename>.png   # should report JPEG image data
ls -la assets/imgs/<filename>.png # should be 200-900 KB
```

If the file is 0 bytes, the request errored. Check the raw response:
```bash
curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image-preview:generateContent?key=$GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  -d "$(jq -n --arg p "$PROMPT" '{contents:[{parts:[{text:$p}]}],generationConfig:{responseModalities:["TEXT","IMAGE"]}}')" \
  | head -c 500
```

Common errors:
- `404 model not found` — wrong model name. Use `gemini-3.1-flash-image-preview`, not the older `gemini-2.0-flash-preview-image-generation`.
- `403 PERMISSION_DENIED` — key has no access. Regenerate from AI Studio.
- `SAFETY` block in response — prompt triggered safety filters. Remove sensitive language.

---

## Prompt patterns by image type

### Documentary portrait (single person)

```
Generate an image: A 42-year-old [origin] [profession] [name] sitting at
[location], [time of day] [light type] coming through [light source]. 
[hair description], wearing [simple clothing description], no makeup. 
[Expression — thoughtful / focused / mid-conversation, NOT smiling]. 
[Hands action / posture]. [What's in the background — Nordic interior, 
out-of-focus library, etc.]

Shot on 35mm film, Kodak Portra 400, soft natural daylight, slight grain, 
slightly desaturated, shallow depth of field. Documentary editorial 
photography style like New York Times feature or FT Weekend Magazine. 
3:4 portrait orientation. NOT stock photo, NOT AI-glossy, NOT corporate, 
NOT smiling.
```

**Why each phrase matters:**
- "Shot on 35mm film, Kodak Portra 400" → grounds it in a specific look
- "soft natural daylight" → kills the harsh studio-lighting AI tendency
- "slight grain, slightly desaturated" → kills the over-saturated AI look
- "documentary editorial" → references the genre
- "NOT stock photo, NOT smiling" → kills the LinkedIn stock cliché

### Group / workshop scene

```
Generate an image: A [setting] in [location]. [N] [type of people] of varied 
ethnicities and ages mid-conversation around [furniture]. [Props on the 
table]. [Background detail — whiteboard with notes, books, etc.]. Natural 
[light type], warm. The mood is [mood] — like a real working session, NOT 
a posed group shot.

Shot on 35mm film, Kodak Portra 400, slight grain, slightly desaturated. 
Documentary editorial photography. 4:3 landscape. NO stock photo smiles, 
NO corporate diversity poster look.
```

### Product / object shot

```
Generate an image: An overhead shot of a [setting] covered in [items 
related to topic — printed CV, coffee cup, notebook with notes, laptop 
showing X, highlighted printouts, etc.]. Warm afternoon light from a 
window. The mood: [emotional cue — quietly overwhelming, considered, 
abundant].

Documentary photography, shot on 35mm film, slightly desaturated, slight 
grain, NOT polished. 4:3 landscape aspect ratio.
```

### Hero / landscape scene

```
Generate an image: [Location description], [time of day]. [Light direction 
and quality]. [Foreground] · [midground] · [background]. [Atmosphere 
descriptor]. [Specific cinematic reference if appropriate].

Cinematic, [aspect ratio]. Photorealistic, NOT illustration.
```

---

## Anti-patterns (kill these in your prompt)

| Bad | Why |
|---|---|
| "Happy diverse smiling team in a modern office" | Generic LinkedIn slop |
| "Beautiful businesswoman" | Lookism + generic |
| "Empowered immigrant woman" | Empowerment cliché |
| "Modern, sleek, futuristic" | All AI default |
| "High-quality professional photo" | The model already knows |
| "8K UHD" | Useless, model doesn't render at higher detail with this |
| "Studio lighting" | Will look like a stock photo |

---

## When NOT to use AI imagery

- The deck is for a real org and you have access to real photos → use those
- The brand has a strict "no AI imagery" policy → respect it
- The image needs accurate text rendering (sign with specific words, real product packaging) → use gpt-image-2 or skip
- The deck is technical / data-heavy → photos add nothing; use clean placeholders or charts

---

## OpenAI gpt-image-2 (Path B)

When Gemini won't render text correctly, or you need identity-preserving edits across multiple slides.

### Setup

```bash
echo 'OPENAI_API_KEY=sk-...' >> .env
```

### Generation

```bash
export OPENAI_API_KEY=$(grep "^OPENAI_API_KEY=" .env | cut -d= -f2-)

curl -s -X POST "https://api.openai.com/v1/images/generations" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "gpt-image-2",
    "prompt": "<your prompt>",
    "size": "1024x1024",
    "quality": "high"
  }' \
  | jq -r '.data[0].b64_json' | base64 -d > assets/imgs/<filename>.png
```

### When `quality: "high"` is worth it

- Dense text rendering (>3 words on the image)
- Detailed infographics
- Close-up portraits where face accuracy matters
- Identity-sensitive edits

For everything else, `medium` is plenty.

### Identity-preserving edits

If you need the same person across multiple slides, send the first generation as a reference image and instruct preservation:

```json
{
  "model": "gpt-image-2",
  "prompt": "Same exact woman from input image. Same face, same features, same skin tone. Now [new scene]. Do not change her face, expression, or proportions.",
  "image": "<base64 of first image>",
  "size": "1024x1024"
}
```

---

## Saving + cataloging

Always save AI-generated images to `assets/imgs/` with descriptive filenames:

```
assets/imgs/anna_portrait.png       — single portrait
assets/imgs/anna_workshop.png       — group scene
assets/imgs/persona_maria.png       — secondary character
assets/imgs/desk_overhead.png       — object/scene
assets/imgs/hero_stockholm.png      — landscape
```

If you regenerate, version the filename: `anna_portrait_v2.png`.

---

## Quick check before generating

Before each call, ask yourself:
1. Is there a real photo I should use instead? (Check `assets/<brand>/`)
2. Does this slide actually need a photo, or would the deck be better without one?
3. Is the prompt specific enough to produce something distinctive?

If unsure, **generate the placeholder version of the slide first** and let the user decide if it needs imagery.
