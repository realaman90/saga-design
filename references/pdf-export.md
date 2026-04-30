# PDF Export

The HTML deck is the master. The PDF is a one-command export. Never edit the PDF directly.

---

## Setup (one-time per project)

```bash
cd <your-deck-folder>
npm init -y                                    # if no package.json yet
npm install playwright pdf-lib --no-save       # installs to node_modules without saving to package.json
npx playwright install chromium                # downloads the browser engine
```

This takes 30–60 seconds. You only do it once per project.

---

## How it works

1. Playwright opens each slide HTML at 1920×1080
2. Calls `page.pdf()` to render that slide as a single-page PDF
3. pdf-lib merges all single-page PDFs into one multi-page deck

Vector text is preserved. Photos are embedded as JPEGs. The output is print-ready and searchable.

---

## The script (`scripts/build-pdf.mjs`)

Already in the project. It looks like this:

```js
import { chromium } from 'playwright';
import { PDFDocument } from 'pdf-lib';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const SLIDES_DIR = './slides';
const OUT_DIR = './output';
const OUT_FILE = path.join(OUT_DIR, '<deck-name>.pdf');

const SLIDES = [
  '01-cover',
  '02-...',
  // list every slide name here, in order
];

const W_PX = 1920, H_PX = 1080;
const W_IN = W_PX / 96, H_IN = H_PX / 96;

await mkdir(OUT_DIR, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W_PX, height: H_PX }});
const page = await ctx.newPage();
const merged = await PDFDocument.create();

for (const name of SLIDES) {
  await page.goto('file://' + path.resolve(SLIDES_DIR, name + '.html'),
                  { waitUntil: 'networkidle' });
  await page.waitForTimeout(2200);  // let webfonts load
  const buf = await page.pdf({
    width:  W_IN + 'in',
    height: H_IN + 'in',
    printBackground: true,
    margin: { top: 0, bottom: 0, left: 0, right: 0 },
  });
  const slidePdf = await PDFDocument.load(buf);
  const [pageCopy] = await merged.copyPages(slidePdf, [0]);
  merged.addPage(pageCopy);
}

await browser.close();
await writeFile(OUT_FILE, await merged.save());
```

To use: edit the `SLIDES` array to match your slide filenames, edit `OUT_FILE` to the deck name, run `node build-pdf.mjs`.

---

## Common errors

### `Cannot find package 'playwright'`

The script can't find playwright in `node_modules`. Either:
1. You haven't installed it: `npm install playwright pdf-lib --no-save`
2. You're running from the wrong directory: `cd` to the project root

### `Browser is not installed`

After `npm install playwright`, you need to download the browser:
```bash
npx playwright install chromium
```

### Slides render with default fonts (no custom serif / Caveat)

Webfonts haven't loaded by the time `page.pdf()` is called. Increase the timeout:
```js
await page.waitForTimeout(3500);  // was 2200
```

Or self-host the fonts in `shared/fonts/` to remove the network dependency.

### Emojis appear as empty boxes in the PDF

Chromium's default doesn't include color emoji. Replace emojis with Unicode glyphs:
- ✓ → `'✓'` (check)
- ✕ → `'✕'` (cross)
- → → `'→'` (arrow)

Or install Noto Color Emoji on the system, but the simpler fix is to avoid emojis in slides.

### Output PDF is huge (>20 MB)

The deck likely has many full-resolution photos. Compression options:
1. Resize source images before embedding (1920×1080 is plenty; don't ship 4K source)
2. Convert PNG to JPEG with `cwebp` or `mogrify -quality 80`
3. Run the output PDF through Ghostscript:
   ```bash
   gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 \
      -dPDFSETTINGS=/ebook -dNOPAUSE -dQUIET -dBATCH \
      -sOutputFile=output/<deck>-compressed.pdf output/<deck>.pdf
   ```

`/ebook` setting is a good balance. `/screen` is smaller. `/printer` is bigger.

### PDF colors look slightly off vs. browser

Browsers use sRGB. Print PDFs sometimes interpret differently. For most decks this doesn't matter. If you need exact color match for print, embed a sRGB profile (advanced).

---

## When NOT to PDF

PDF is the right format for:
- Sending the deck to someone who'll read it without a presenter
- Printing
- Archiving

PDF is the wrong format for:
- Live presentation → use the HTML version (`index.html`) directly with a browser in fullscreen
- Editable handoff → if the recipient needs to edit, send HTML or, if they need PowerPoint, see the `pptx` skill

---

## File naming convention

Use a name that distinguishes versions:

```
output/Pathway-deck-v1.pdf
output/Pathway-deck-2026-04-29.pdf
output/Q2-board-update-final.pdf
```

Don't overwrite `Pathway-deck.pdf` if the user might still have the previous one open.
