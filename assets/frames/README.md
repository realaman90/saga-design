# Device Frames

Drop-in HTML/CSS components for showing product mockups inside realistic device chrome. Use these whenever a deck has a "see this in your hand" / "the dashboard looks like this" / "the tracker UI" slide.

## When to reach for a frame

- **iPhone frame** → mobile app mockups, "first 5 seconds with the product"
- **Browser window** → web/SaaS product, dashboards, admin panels
- **macOS window** → desktop apps (IDE, design tool, native client)
- **Android frame** → Android-only product, multi-platform pitches

If the slide doesn't have a UI mockup, you don't need a frame.

## How to use

Each `.html` file in this folder is **self-contained**. To use:

1. Open the frame's `.html` file
2. Copy the `<style>` block + the marked HTML block into your slide HTML
3. Replace the `.iphone-content` (or `.browser-content`, etc.) inner content with your actual mockup

```html
<!-- Example: iPhone frame inside a slide -->
<div class="layout">
  <div style="display: flex; justify-content: center;">
    <div class="iphone-frame">
      <div class="screen">
        <div class="dynamic-island"></div>
        <div class="status-bar">
          <span class="time">9:41</span>
          <span class="icons">
            <span class="signal-bars"></span>
            <span class="battery"></span>
          </span>
        </div>
        <div class="iphone-content">
          <!-- ACTUAL MOCKUP CONTENT -->
          <div class="my-app">…</div>
        </div>
        <div class="home-indicator"></div>
      </div>
    </div>
  </div>
</div>
```

## Critical rules

1. **NEVER hand-write the dynamic island, status bar, or home indicator.** Use the existing markup. iPhone 15 Pro's dynamic island is exactly 124×36px at top:12 — invented dimensions look wrong.
2. **Don't change the bezel proportions.** If you scale, scale the whole frame uniformly with `transform: scale(0.8)`.
3. **Content has top-padding 54px (iPhone), 44px (Android), 38px (macOS chrome).** Don't put your content over the chrome.
4. **For pitch decks with multiple device shots, use the SAME frame across all of them.** Visual consistency.

## Sizing

Default sizes are tuned for 1920×1080 deck slides:

| Frame | Default |
|---|---|
| iPhone | 393×852 (use as-is or scale 0.6–1.2) |
| Browser | 1400×800 (use as-is for full-bleed) |
| macOS | 1400×880 |
| Android | 393×852 |

Adjust via CSS `transform: scale()` if needed. Don't change the inner proportions.
