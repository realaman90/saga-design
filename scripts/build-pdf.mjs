// Build saga-deck.pdf by printing each slide HTML and merging
import { chromium } from 'playwright';
import { PDFDocument } from 'pdf-lib';
import { writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SLIDES_DIR = path.join(__dirname, 'slides');
const OUT_DIR   = path.join(__dirname, 'output');
const OUT_FILE  = path.join(OUT_DIR, 'saga-deck.pdf');

const SLIDES = [
  '01-cover', '02-why', '03-excel', '04-deeper-problem', '05-anna-intro',
  '06-week-today', '07-what-if', '08-introducing', '09-three-pillars',
  '10-pillar-track', '11-pillar-match', '12-pillar-upskill', '13-week-with',
  '14-cv-builder', '15-interview-prep', '16-engine', '17-personas',
  '18-mvp', '19-roadmap', '20-integration', '21-risks', '22-the-ask',
  '23-closing',
];

// 1920×1080 px → in inches at 96 DPI: 20" × 11.25"
const W_PX = 1920, H_PX = 1080;
const W_IN = W_PX / 96, H_IN = H_PX / 96;

if (!existsSync(OUT_DIR)) await mkdir(OUT_DIR, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W_PX, height: H_PX }});
const page = await ctx.newPage();

const merged = await PDFDocument.create();

for (const name of SLIDES) {
  const file = path.join(SLIDES_DIR, name + '.html');
  const url = 'file://' + file;
  console.log('→', name);
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2200);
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

const out = await merged.save();
await writeFile(OUT_FILE, out);
console.log('\n✓ wrote', OUT_FILE, '(' + (out.length/1024).toFixed(0) + 'kb)');
