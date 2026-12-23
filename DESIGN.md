# DESIGN.md: Phone Doctor

The design system for this site. Read this before changing the look, so every page stays consistent.

## Concept
- Business: Phone Doctor, Karachi (Repair & services).
- Job of the site: book a time through WhatsApp.
- Signature moment: Machined gears that turn with the scroll, and an instant price estimator.
- Motion verb: turn like gears.

## Tokens (styles.css :root)
| Role | Value |
|---|---|
| ground (page) | #f2f4f7 |
| ink (text) | #121826 |
| accent (one signal colour) | #ff6b2c |
| soft (quiet panels) | #ffe1d3 |
| text on accent | #111111 |

Type: display "Big Shoulders Display", body "Archivo" (Google Fonts). Body at least 16px. Headings use one weight and one colour.
Shape: radius 6px for blocks; buttons follow --radius-btn.

## Rules (from Impeccable, Hallmark, Awwwards, Taste)
- One idea per screen; the hero headline stays at 7 words or fewer.
- One primary button style (.btn). Secondary actions are text links (.link).
- Accent is a signal, not a background: buttons, small marks, the signature.
- No eyebrow labels in tracked capitals, no emoji icons, no purple-blue gradients, no card inside a card.
- Never invent reviews, ratings, client logos or numbers. Add real ones only.
- Motion: transform and opacity only, never `transition: all`. Everything respects prefers-reduced-motion.
- Phones are designed, not squeezed: check 390px wide after every change.

## Skills used here
- AnyMachine idea: meshing gear mechanism
- Oil Motion: scroll-linked rotation
- React Bits idea: magnetic buttons
- Impeccable and Hallmark: type scale, contrast, spacing rhythm, anti-generic rules above.
- Jury: screenshots reviewed at 1366, 820 and 390px before release.
- Awesome DESIGN.md: this file.

## Files
- index.html: the home page. book.html: the book page.
- styles.css: tokens at the top, then shared parts, then this layout family (repair).
- app.js: BUSINESS (name, city, WhatsApp number) and ITEMS (prices) at the top; then forms and the signature animation.

## Photos
Free CC0 photos from StockSnap, hosted by CodeAIBC. Replace them with real photos of the business when you have them.
