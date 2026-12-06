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

## Colour

| Token | Value | Use |
|---|---|---|
| `--ink` | `#0c0c0e` | Headings, buttons, the logo, borders |
| `--ink-2` | `#2b2c31` | Body text |
| `--muted` | `#565961` | Secondary text (7:1 on white) |
| `--paper` | `#ffffff` | Page background |
| `--tint` | `#f6f4ef` | Warm off-white bands, cards behind lists |
| `--line` | `#dcdad4` | Hairlines |
| **`--gold`** | `#e3a92b` | **Emergency only**, with `--ink` text |
| `--gold-wash` | `#fdf3dc` | Pale surface behind emergency sections |
| `--wa` | `#1d7a46` | WhatsApp button (darkened to pass with white text) |

The gold is the brand gold from the Instagram posts, nudged a little brighter
so it reads as a signal.

## Type

- **Archivo** (variable, self-hosted) for headings: weight 800–900,
  `font-stretch: 112%`, uppercase. The heavy, wide caps echo the "WINDOW
  REPAIRS" / "COMPOSITE DOORS" lettering on the Instagram posts.
- **DM Sans** for body text, 18px, line-height 1.6.
- Phone numbers are always the heaviest, largest thing near them.

## Logo

`logo-dark.png`: the CPG crown mark in black for white backgrounds. The
original white version is the business's own artwork. If it's needed again,
it's on the old site.

## Accessibility baseline

- 18px body text, 48px minimum tap targets (main buttons are 56–60px)
- Visible blue focus ring on everything focusable
- No information carried by colour alone (emergency items also say
  "Emergency" / "24/7" in words)
- `prefers-reduced-motion`, `prefers-contrast` and `forced-colors` respected
- Everything works without JavaScript

## Voice

Plain trade English. Say what happens and when: "On site within the hour."
"We fix the lock and the frame around it." Avoid *bespoke solutions* and
*industry-leading*. Say the specific thing instead.
