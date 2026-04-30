# Setup for Humans

If you're not a developer and just want to use Saga to build a deck, this is the only file you need.

---

## What you'll need

1. A computer (Mac, Windows, or Linux)
2. An AI assistant that supports skills (Claude, Cursor, Codex, etc.)
3. About 5 minutes
4. (Optional but recommended) A free Google Gemini API key — for AI-generated photography

---

## Step 1 · Install the skill

### Option A · Using `npx skills`

If your assistant supports it, paste this in your terminal:

```bash
npx skills add realaman90/saga-design
```

### Option B · Manual

Copy the `saga-design/` folder into your assistant's skills directory.

For Claude Code:
```
~/.claude/skills/saga-design/
```

For other assistants, check their docs for where skills live.

---

## Step 2 · Get a Gemini API key (optional but recommended)

This is what lets the skill generate documentary-style photos for your deck. The free tier is plenty.

1. Go to **https://aistudio.google.com/app/apikey**
2. Sign in with your Google account
3. Click the blue **"Create API key"** button
4. Copy the key — it starts with `AIza...`

Save it somewhere safe. You'll paste it into one file in the next step.

---

## Step 3 · Save your API key

When you start a new deck project, create a file called `.env` in the project folder.

It should contain ONE line:

```
GEMINI_API_KEY=AIza...your-actual-key-here
```

That's it. Don't commit this file to a public repo (the skill ignores it by default).

If you skip this step, the skill will use clean placeholder boxes instead of real photos. The deck still works, it just looks more like a wireframe.

---

## Step 4 · Try it

Open Claude / Cursor / your assistant. Type something like:

> Make me a 15-slide pitch deck for my product, called Lumen. It's an observability platform for B2B SaaS engineering teams. Audience is a CTO. Use my brand from lumen.io.

The skill will:

1. Ask you 4–5 quick questions to understand what you want
2. Pull your brand colors and logo from lumen.io (if it's a real site)
3. Show you 2–3 visual style options to pick from
4. Build 2 sample slides — show you, get sign-off
5. Sprint the rest of the deck (~10 minutes)
6. Generate AI photos if needed
7. Open the deck in your browser

You'll have a working HTML deck. To get a PDF, just say "export as PDF" and the skill handles the rest.

---

## What if I don't have a Gemini key yet?

You can build the entire deck without one. The skill uses clean styled placeholders where photos would go. When you get a key later, paste it into `.env` and re-run.

---

## What if I'm using a different image generator?

The skill also supports OpenAI's `gpt-image-2`. Save your OpenAI key the same way:

```
OPENAI_API_KEY=sk-...your-key-here
```

The skill will pick the model based on what you ask for. (Gemini is faster/cheaper for editorial photography; gpt-image-2 is better for images that need legible text.)

---

## Common questions

### Where does the deck end up?

In whatever folder your assistant is working in. The skill creates this structure:

```
your-deck/
├── index.html         ← Open this to view your deck
├── slides/            ← All the individual slide files
├── assets/            ← Your logo, photos, etc.
├── output/            ← The PDF when you export it
└── shared/            ← Brand colors, fonts
```

Open `index.html` in any browser. Press the **right arrow key** to flip slides, **left arrow** to go back.

### How do I edit a slide?

Open the file in any text editor. Slides are individual HTML files. Edit the text or layout, save, refresh the browser. No special tools needed.

If you don't want to edit HTML, ask the assistant: "change slide 5 to say X instead of Y." It'll edit it for you.

### How do I share the deck?

Two options:

1. **Send the PDF.** Easiest. Run "export as PDF," send the file from `output/`.
2. **Send the folder.** If you want them to flip through it interactively, zip the entire deck folder. They open `index.html` in their browser.

### How do I make changes after the meeting?

Just keep talking to the assistant. "Update slide 3 to reflect the new pricing." "Replace Anna's portrait with a different one." "Add a slide about our SOC 2 compliance."

The HTML is the master. Re-export the PDF after any edit.

### Can I use a brand book / style guide I have?

Yes. Drop the brand book PDF / website link / logo files into the project folder, tell the assistant "here's our brand assets, use these," and it will adapt the colors and fonts.

### Is my data sent anywhere?

- **The slides themselves** are local HTML files. They don't leave your computer.
- **AI photo generation** sends your prompt (NOT your slides) to Google Gemini or OpenAI — whichever you use. No images go to either company; they GENERATE images for you.
- **Your assistant** (Claude, etc.) sees the slide content during the conversation. Standard assistant privacy applies.

If your deck contains confidential info, treat it the same way you'd treat any document you discuss with an AI assistant.

---

## Troubleshooting

### "I asked for a deck and the assistant didn't use Saga"

Make sure the skill is installed in the right location. Try restarting your assistant. Try saying explicitly: "use the Saga skill to build me a deck about X."

### "The AI photos look weird / wrong"

The skill is working with what your assistant prompted. Tell it specifically: "regenerate the photo of Anna — she should look more thoughtful and less posed." The skill will refine the prompt.

### "The PDF is too big to email"

See [`pdf-export.md`](pdf-export.md) for compression. Quick fix: ask the assistant "compress the PDF for email."

### "I want to change the visual style after the deck is built"

You can, but it's a re-do. The aesthetic is baked into the CSS files. Tell the assistant "switch to the Editorial aesthetic" and it'll regenerate the deck. Plan to spend another ~10 minutes.

### "I don't see a `.env` option / I'm scared of the terminal"

Ask the assistant: "I'm not technical. Can you set up the API key for me?" It'll guide you through, or do it for you when you paste your key into the conversation.

---

## You're done

You shouldn't need to read anything else in this skill. Everything else is for the AI assistant to reference while building your deck.

Have a good deck.

---

*Made by Gemoniq. Inspired by the documentary photography of FT Weekend Magazine, the editorial typography of NYT Magazine, and Kenya Hara's design philosophy. Named after the Old Norse word for "story."*
