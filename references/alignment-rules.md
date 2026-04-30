# Alignment Rules — Anti-patterns to avoid

Every deck made in this skill has hit the same alignment bugs. Don't repeat them. This file exists because we kept making the same mistakes.

---

## The recurring sins

### Sin 1 · Caveat label with negative `margin-bottom`

Hand-drawn cursive labels above big serif headlines look great in the design — but if the Caveat sits with `margin-bottom: -8px` it overlaps the headline below.

❌ **Wrong:**
```css
.head-num {
  font-family: var(--font-display);
  font-size: 64px;
  margin-bottom: -16px;  /* OVERLAPS h1 below */
}
```

✅ **Right:**
```css
.head-num {
  font-family: var(--font-display);
  font-size: 36px;       /* a touch smaller */
  margin-bottom: 12px;   /* breathing room */
  display: inline-block; /* enables rotation without expanding row */
}
```

This bit us on slides 8, 10, 11, 12 of the Pathway deck. **Always verify by screenshot.**

---

### Sin 2 · Absolute-positioned annotations that overlap real content

The "hand-drawn margin scribble" pattern is dangerous because:
- The scribble has a fixed `top: 540px` or `right: -50px`
- The content below shifts as you edit copy or reduce padding
- Eventually the scribble lands ON TOP of the data

❌ **Wrong:**
```css
.anno-1 {
  position: absolute;
  top: 540px;
  left: 940px;  /* lands over the AFTER CV's headline */
}
```

✅ **Right options:**

**Option A · Position annotations in chrome zones only.** Margins, headers, footers — never over data.

**Option B · Build them inline, not absolute.** Use `display: inline-block` next to the element they annotate.

**Option C · Just delete them.** The deck has enough character from typography + photography. Annotations everywhere = visual chaos.

This bit us on slides 5, 10, 11, 12, 14, 15, 17, 19 of the Pathway deck. **When in doubt, delete the annotation.**

---

### Sin 3 · Photo aspect ratio + border = overflow

A 3:4 portrait photo with a 14px white border + caption sits ~640px tall in a 4-column grid. Add a 100px headline above it + 80px footer below = 820+ px of content. In a 1080px canvas with 280px chrome (160 top + 120 bottom), you have 800px to play with. **You're already over.**

❌ **Wrong:**
```css
.persona-photo {
  aspect-ratio: 3/4;
  border: 14px solid #fff;
}
```

✅ **Right:**
```css
.persona-photo {
  aspect-ratio: 4/5;     /* shorter */
  border: 10px solid #fff;
}
```

And reduce layout chrome to `inset: 124px 64px 80px 64px` instead of the default `160px 80px 120px 80px`.

---

### Sin 4 · Timeline axis line cuts through label text

A horizontal `<div class="axis">` at `top: 80px` sits exactly where your `.q-when` (38px serif) labels render. The line strikes through the text.

❌ **Wrong:**
```css
.axis { top: 80px; }
.q-when { font-size: 38px; line-height: 1; margin-bottom: 30px; }
```

The 38px serif starts at ~16px (after .q-label) and reaches down to ~54px. The axis at 80px crosses through the `.q-when` second line.

✅ **Right:**
- Move `.axis` to `top: 110px` (below the entire label cluster)
- Increase `.q-when` `margin-bottom` so the card below clears the axis
- The dot circles `.q::before` should sit ON the axis (`top: 103px`, height 16px)

This bit us on slide 19 (Roadmap). **The axis line position is computed; don't eyeball it.**

---

### Sin 5 · Stage chrome (banner) overlaps footer

A bottom callout (`.hil`, `.insight`, `.talk-banner`) with `margin-top: 40px` + `padding: 22px 28px` adds ~120px to the layout. If the layout is already filling the canvas, the banner extends INTO the footer area.

❌ **Wrong:**
```css
.hil {
  margin-top: 40px;
  padding: 22px 28px;
}
```

✅ **Right:**
```css
.hil {
  margin-top: 18px;
  padding: 14px 24px;
}
```

And reduce overall layout `inset: 124px 64px 80px 64px;` to claw back ~60px of vertical room.

---

### Sin 6 · Generic stock-photo prompts

AI image gen with prompts like "happy diverse smiling team in modern office" produces LinkedIn slop indistinguishable from any other AI deck.

❌ **Wrong:**
```
A diverse team meeting in a modern office. Bright lighting. Professional.
```

✅ **Right:**
```
A 42-year-old Ukrainian brunette woman sits in a small group of 4 other 
immigrant women of varied ethnicities (one Middle Eastern in beige hijab, 
one African in head wrap, one East Asian, one Latin American) — all 
mid-conversation around a wooden table with notebooks, coffee cups, and 
a laptop. Whiteboard in soft-focus background with handwritten Swedish 
notes. Natural fluorescent + side window light, warm. Mood is 
collaborative and serious — like a real working session, NOT a posed 
group shot.

Shot on 35mm film, Kodak Portra 400, slight grain, slightly desaturated. 
Documentary editorial photography. 4:3 landscape. NO stock photo smiles, 
NO corporate diversity poster look.
```

The "NOT smiling, NOT stock, NOT corporate" line is doing real work. Always include it.

---

### Sin 7 · Decorative SVG arrows pointing nowhere

A hand-drawn arrow in the corner of a slide is great IF it points at something specific. If it just floats decoratively, it reads as confused design.

❌ **Wrong:** Loose arrow in upper-right corner with no target

✅ **Right:** Arrow connects "extends the Foundation's Pathway method" Caveat label TO the actual word "Pathway" in the title. Use SVG with explicit start/end points anchored to known coordinates.

If you can't anchor the arrow to a specific point, **don't draw the arrow.**

---

### Sin 8 · "?" pseudo-element bigger than the text

When you reduce list font sizes (e.g., 13px) but forget to reduce the `::before` marker, the `?` or `→` mark looks gigantic next to tiny text.

❌ **Wrong:**
```css
.oq-list li { font-size: 13px; }
.oq-list li::before { content: '?'; font-size: 26px; }
```

✅ **Right:**
```css
.oq-list li { font-size: 13px; }
.oq-list li::before { content: '?'; font-size: 16px; }
```

Always scale markers proportionally to text.

---

### Sin 9 · Editing the PDF directly

The HTML is the master. The PDF is a one-command export. **Never** edit the PDF and expect the change to persist — the next export will overwrite it.

❌ **Wrong:** Open PDF in Acrobat, edit a typo, save.

✅ **Right:** Edit the HTML slide, re-run `node build-pdf.mjs`.

---

### Sin 10 · Trusting the screenshot before re-running it

When you edit a slide, you must regenerate the screenshot. The cached screenshot in `_temp/` is from the previous version. If you skip regeneration, you'll think the bug is still there when you've already fixed it (or vice versa).

✅ **Right:** After every edit:
```bash
node screenshot.js slides/<edited-slide>.html _temp/<edited-slide>.png
```

Or batch-regenerate all changed slides.

---

## A pre-flight checklist (before you say "deck is done")

For every slide:
- [ ] Screenshots cleanly at 1920×1080 (no overflow at the bottom)
- [ ] No annotation overlaps real content
- [ ] All Caveat labels have positive `margin-bottom`
- [ ] All photos use `aspect-ratio: 4/5` or `4/3` (not `3/4` with thick borders)
- [ ] Timeline axis (if any) is BELOW label clusters, not through them
- [ ] Bottom banners / callouts don't crash into the footer
- [ ] AI photos look documentary, not stock
- [ ] All `::before` markers are sized proportionally to their text
- [ ] Page number + section label in footer are consistent

For the deck as a whole:
- [ ] `index.html` opens and all 23 slides flip with arrow keys
- [ ] PDF exports without errors
- [ ] Brand assets are real files (not invented HEX, not redrawn logo)
- [ ] No text in the deck the user explicitly asked to keep out (pricing, etc.)
- [ ] Closing slide names the builder ("By X · for Y")

If any item fails, fix it. **Don't ship with known bugs.**
