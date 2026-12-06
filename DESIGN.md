# CanaryPoE design

The look of the website and the overlay. The website reads its values from
`website/src/style.css`; use the token names there, never raw values.

Direction: a quiet night-blue instrument with one warm colour. The overlay sits
over a dark, busy game, so it stays small and plain and lets the price be the
loudest thing in it.

## Colour: "Rust dawn"

| Token | Value | Role |
|---|---|---|
| `--bg` | `#0c1018` | Page ground, night blue |
| `--surface` | `#151b26` | Panels, the overlay window |
| `--surface-2` | `#1c2331` | Rows and wells inside a panel |
| `--line` | `#263041` | Borders and dividers |
| `--line-2` | `#333e52` | Stronger borders, key caps, tracks |
| `--ink` | `#e8ecf2` | Text |
| `--muted` | `#a3acb9` | Secondary text |
| `--faint` | `#8a93a3` | Meta text: times, counts, axis labels |
| `--off` | `#697284` | Switched-off items |
| `--sun` | `#e8603f` | Main buttons, the logo's sun, focus rings |
| `--on-sun` | `#0c1018` | Text on `--sun`. Dark, because white on this red is only 3.4:1 |
| `--price` | `#ef6a47` | Prices |
| `--bird` | `#f2ebdf` | The logo's bird, the selected listing, ticked mods |
| `--ok` | `#6fdc9f` | "Online" dots, regex mods you want |
| `--rare` | `#ffff77` | Rare item names (the game's own colour) |
| `--magic` | `#9db3ff` | Item mod lines (the game's own colour) |

Light ground, used for one section (the regex builder) so the page turns once:

| Token | Value | Role |
|---|---|---|
| `--l-bg` | `#eef1f5` | Ground |
| `--l-surface` | `#dfe3ea` | Panels |
| `--l-ink` | `#0c1018` | Text |
| `--l-muted` | `#4b5463` | Secondary text |
| `--l-sun` | `#c4402a` | Buttons and accents, with white text (5.1:1) |

Rules:
- One warm colour. `--sun` and `--price` are the only reds; never add a second accent.
- The overlay's selected listing is cream (`--bird`), never red, so red always means "price" or "action".
- Body text is `--ink`; grey is only for meta text and labels.

## Typography

IBM Plex Sans for everything, IBM Plex Mono for numbers, prices, keys and code.

| Use | Size / line height | Weight | Tracking |
|---|---|---|---|
| Hero headline | `clamp(40px, 4.4vw, 63px)` / 1.02 | 500 | -0.035em |
| Section headline | `clamp(32px, 3.4vw, 48px)` / 1.1 | 500 | -0.025em |
| Lead | 20px / 1.5 | 400 | 0 |
| Body | 16px / 1.55 | 400 | 0 |
| Small | 14px / 1.55 | 400 | 0 |
| Label | 13px / 1.4 | 500 | 0.01em |
| Overlay price | 40px mono / 1 | 500 | -0.02em |

Numbers in tables and lists use `font-variant-numeric: tabular-nums`.

## Spacing and layout

- 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 120.
- 12-column grid, 24px gutters, side margins `clamp(20px, 5.6vw, 80px)`.
- On desktop each section is one screen tall (`min-height: 100svh`), padded 120px top and 72px bottom under the 72px fixed nav.
- Phones (under 640px) drop to one column and natural heights.

## Shape and depth

- Radius: 8px buttons and keys, 12–16px panels, 20px the hero frame.
- One shadow for floating panels: `0 24px 60px -12px rgb(0 0 0 / .7)`.
- No gradients, glass or glow.

## Components

- **Buttons:** primary is `--sun` with `--on-sun` text, 44px tall, 8px radius.
  It lifts 1px on hover and presses to 0.98 on click. Secondary is a text
  button with an underline. On the light ground the primary uses `--l-sun` with white text.
- **Links:** ink with a 1px underline offset 4px; the underline turns `--sun` on hover.
- **Focus:** a 2px `--sun` outline, 2px offset, on every interactive element.
- **The overlay window:** `--surface`, 1px `--line` border, 14px radius,
  in this order: item name (`--rare`) and base, the price with a thin range bar
  (cheapest to dearest, the market price marked, the selected listing as a
  cream dot), three listings, then the key hints. No pattern behind the price.
- **Nav:** fixed, 72px, logo left, links centred, the main button right. On
  phones, links fold into a menu button and the main button moves to a bar at
  the bottom of the screen.

## Logo

A sun rising over the water: a solid `--sun` disc with a round bite (the C),
cut off by a horizon line, two shorter reflection lines below, and a small
two-arc bird in `--bird` that has already flown up and clear of the bite. The
bird never touches the sun (it reads as a tongue when it does).

Source: `website/src/components/LogoMark.vue` and `website/public/favicon.svg`.

## Imagery

- The hero shows the overlay over a game scene. Until the project has its own
  screenshots, the scene is a credited night photograph (see THIRD_PARTY_NOTICES.md).
- UI on the page is live HTML, not screenshots, so it stays sharp and true to the app.

## Motion

- The hero enters once on load (rise and fade, 600ms).
- The regex card in the hero fills in line by line.
- The regex section opens like a lens as it scrolls into view.
- Everything respects `prefers-reduced-motion`: no movement, content shown at once.
