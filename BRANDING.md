# Crown Point Glass — brand notes

Every visual setting lives in the custom-property block at the top of
[`public/styles.css`](public/styles.css).

## The one rule

**Gold means "call us now".** The 24/7 emergency line is the only thing that's
ever gold: the bar at the top of every page, the emergency cards, the
emergency page header, the **Call 24/7** button on phones. Always solid gold
with black text (≈9:1 contrast), never gold text on white.

That's what lets a distressed visitor find the number without reading.
Everything else (free quote, office number, links) is black and white.

## The look

A glazier's drawing board: white paper, near-black ink, a faint blueprint
grid, square corners, hairlines, and small typewriter labels with measuring
lines around the lead photo. It nods to the fact that the business makes
glass to measure.

## Colour

| Token | Value | Use |
|---|---|---|
| `--ink` | `#101418` | Headings, buttons, the logo, rules |
| `--ink-2` | `#2b3640` | Body text |
| `--muted` | `#4a5662` | Secondary text (7:1 on white) |
| `--paper` | `#ffffff` | Page background |
| `--tint` | `#f2f6f9` | Pale bands |
| `--tint-2` | `#e3edf3` | The grid lines |
| `--line` | `#cfdbe3` | Hairlines |
| `--blue` | `#1f5f8b` | Labels and measuring lines (6.6:1 on white) |
| **`--gold`** | `#e3a92b` | **Emergency only**, with `--ink` text |
| `--gold-wash` | `#fdf3dc` | Pale surface behind the emergency page header |
| `--wa` | `#1d7a46` | WhatsApp button (darkened to pass with white text) |

The gold is the brand gold from the Instagram posts, nudged a little brighter
so it reads as a signal.

## Type

- **Inter Tight** (variable, self-hosted) for headings and body text.
  Headings are weight 800 with tight letter-spacing, in sentence case. Body
  text is 18px, line-height 1.6.
- **IBM Plex Mono** for the small uppercase labels above headings, the
  measuring-line captions and the area chips.
- Phone numbers are always the heaviest, largest thing near them.

## Logo

`logo-dark.png`: the CPG crown mark in black for white backgrounds. The
original white version is the business's own artwork. If it's needed again,
it's on the old site.

## Accessibility baseline

Checked with axe (zero violations, WCAG 2.2 AA plus best practice) and by
hand. Keep these true when changing anything:

- 18px body text; sizes in `rem` and breakpoints in `em`, so the layout
  adapts when someone enlarges their browser's text
- No sideways scrolling down to a 320px-wide screen
- Tap targets at least 44px (main buttons are 56–60px)
- A visible focus outline on everything focusable, which also shows in
  Windows high-contrast mode
- Everything reachable by keyboard: skip link, Escape closes the Services
  dropdown, the menu and the photo viewer; the viewer holds focus while
  open and returns it to the photo afterwards
- No information carried by colour alone (emergency items also say
  "Emergency" / "24/7" in words)
- Links that open a new tab or WhatsApp say so to screen readers
- Form fields have visible labels, required ones are marked in words, and
  the sent / failed messages are announced
- `prefers-reduced-motion`, `prefers-contrast` and `forced-colors` respected
- Everything works without JavaScript

## Voice

Use the business's own words (see "Where the content came from" in the
README). Don't write new claims, slogans or tips on its behalf. If something
needs saying that the business hasn't said, ask them first.
