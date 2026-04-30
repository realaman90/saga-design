# Showcases — Visual References

Each showcase is a sample slide built in a specific aesthetic for a specific deck type. Use these to show the user what their deck might look like — *before* they pick a direction.

When the user is choosing aesthetic, point them at 3 differentiated showcases. They pick in 30 seconds, you sprint the deck.

---

## Catalog

### By deck type × aesthetic

|  | Notebook | Editorial | Compass |
|---|---|---|---|
| **Pitch deck** | [`pitch-deck/notebook-cover.html`](pitch-deck/notebook-cover.html) ✓ + [`Pathway demo`](../../demos/pathway/) ✓ | [`pitch-deck/editorial-persona.html`](pitch-deck/editorial-persona.html) ✓ | [`pitch-deck/compass-pillars.html`](pitch-deck/compass-pillars.html) ✓ |
| **Board update** | — | — | [`board-update/compass-headline.html`](board-update/compass-headline.html) ✓ |
| **Research dossier** | — | [`research-dossier/editorial-finding.html`](research-dossier/editorial-finding.html) ✓ | — |
| **Product walkthrough** | [`product-walkthrough/notebook-feature.html`](product-walkthrough/notebook-feature.html) ✓ | — | — |
| **Teach-back / training** | — | [`teach-back/editorial-concept.html`](teach-back/editorial-concept.html) ✓ | — |

✓ = ships with the skill
— = not yet built; create on demand

---

## How to use a showcase

1. Open it in the browser (`open assets/showcases/<file>.html`)
2. Take a screenshot
3. Show the user: *"Here's what your deck would look like in this direction."*

Or: when building a real deck, **copy the showcase HTML** into your `slides/` folder as a starting point and adapt the content.

---

## Building new showcases

To add a new showcase to the library:

1. Pick a deck type and aesthetic that's missing from the catalog
2. Copy a relevant template from `assets/templates/`
3. Strip the content down to a representative example
4. Save under `assets/showcases/<deck-type>/<aesthetic>-<slide-purpose>.html`
5. Add it to the catalog above

The point is **visual variety** — each showcase should be visually distinct from every other showcase in the same column or row.

---

## Real-deck examples (live decks shipped with Saga)

When a real deck ships with Saga, drop the best 5–7 screenshots into `demos/<project-name>/` and document in `demos/README.md`. These are the strongest showcases because they're real.

Currently shipped:
- **`demos/pathway/`** — 7 slides from the Foundation × Pathway pitch deck (Notebook aesthetic)
