# Fluent UI Web Kit — Claude Code Instructions

This file describes the Fluent UI design system + component kit for use in any web app.
Drop this CLAUDE.md at your project root so Claude Code reads it automatically.

---

## Overview

The kit is a Microsoft 365 / Teams-style design system based on **Fluent UI v9 (webLightTheme)**.
It ships:

- `colors_and_type.css` — all design tokens as CSS custom properties (`--fui-*`)
- Reference React components — `Button`, `Badge`, `Avatar`, `Card`, `Dialog`, `Nav`, `CommandBar`
- `index.html` — full M365-style file browser demo using every component

The reference components are **React (JSX) using inline styles** — designed to be ported to whatever framework your codebase uses (React, Vue, Svelte, plain HTML). Treat them as a spec, not literal source to copy as-is.

---

## How to apply this to your codebase

1. **Copy `colors_and_type.css` into your project** (e.g. `src/styles/fluent-tokens.css`) and import it once at app entry. All tokens are CSS custom properties prefixed `--fui-*`.
2. **Port each component to your framework's conventions** — keep the visual spec (sizes, colors, hover behavior, transitions) but use your framework's idioms (Vue SFC, React component lib, etc.).
3. **Use tokens, not literal values** — `var(--fui-colorBrandBackground)`, not `#0f6cbd`. The reference JSX uses literal values for clarity; production code should reference tokens.

---

## Design tokens (see `colors_and_type.css`)

### Brand color ramp (Fluent Blue)

| Token | Value | Use |
|---|---|---|
| `--fui-colorBrandBackground` | `#0f6cbd` | Primary buttons, app icon, focus rings |
| `--fui-colorBrandBackgroundHover` | `#115ea3` | Primary button hover |
| `--fui-colorBrandBackgroundPressed` | `#0c3b5e` | Primary button pressed |
| `--fui-colorBrandBackground2` | `#cfe4fa` | Tinted backgrounds (selected nav, tint-brand badges) |
| `--fui-colorBrandForeground1` | `#0f6cbd` | Brand text, links |
| `--fui-colorBrandStroke1` | `#0f6cbd` | Brand borders, active rail indicator |

### Neutral foreground

`--fui-colorNeutralForeground1` `#242424` (primary) · `--fui-colorNeutralForeground2` `#424242` · `--fui-colorNeutralForeground3` `#616161` · `--fui-colorNeutralForeground4` `#707070` · `--fui-colorNeutralForegroundDisabled` `#bdbdbd` · `--fui-colorNeutralForegroundOnBrand` `#ffffff`

### Neutral background

`--fui-colorNeutralBackground1` `#ffffff` (cards, dialogs) · `--fui-colorNeutralBackground2` `#fafafa` (nav rail) · `--fui-colorNeutralBackground3` `#f5f5f5` (hover, search idle) · `--fui-colorNeutralBackground4` `#f0f0f0` · `--fui-colorSubtleBackgroundHover` `#f5f5f5`

### Strokes

`--fui-colorNeutralStroke1` `#d1d1d1` (default border) · `--fui-colorNeutralStroke2` `#e0e0e0` (subtle dividers) · `--fui-colorNeutralStroke3` `#f0f0f0` (very subtle dividers) · `--fui-colorNeutralStrokeAccessible` `#616161` (input bottom border) · `--fui-colorStrokeFocus2` `#000000` (focus ring)

### Status colors

| Status | Foreground | Background | Stroke |
|---|---|---|---|
| Danger | `--fui-colorPaletteRedForeground1` `#d13438` | `--fui-colorPaletteRedBackground1` `#fde7e9` | (tint) `#f1b9be` |
| Success | `--fui-colorPaletteGreenForeground1` `#107c10` | `--fui-colorPaletteGreenBackground1` `#dff6dd` | (tint) `#9fd89f` |
| Warning | `--fui-colorPaletteYellowForeground1` `#835b00` | `--fui-colorPaletteYellowBackground1` `#fff4ce` | (tint) `#fde300` |

### Spacing

XXS=2px · XS=4px · SNudge=6px · S=8px · MNudge=10px · M=12px · L=16px · XL=20px · XXL=24px · XXXL=32px
Tokens: `--fui-spacingHorizontal{XXS,XS,SNudge,S,MNudge,M,L,XL,XXL,XXXL}` and the matching `Vertical` set.

### Border radius

`--fui-borderRadiusNone` 0 · `--fui-borderRadiusSmall` 2px · `--fui-borderRadiusMedium` 4px (default) · `--fui-borderRadiusLarge` 6px · `--fui-borderRadiusXLarge` 8px (dialogs) · `--fui-borderRadiusCircular` pill/avatar

### Shadows

`--fui-shadow2` tooltip · `--fui-shadow4` topbar · `--fui-shadow8` dropdown · `--fui-shadow16` profile panel · `--fui-shadow28` dialog · `--fui-shadow64` huge modal

### Typography

Font: `--fui-fontFamilyBase` = `"Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif`

| Token | Size | Line-height | Use |
|---|---|---|---|
| `--fui-fontSizeBase100` | 10px | 14px | tiny caption |
| `--fui-fontSizeBase200` | 12px | 16px | caption / small label / list cell |
| `--fui-fontSizeBase300` | 14px | 20px | **default body** |
| `--fui-fontSizeBase400` | 16px | 22px | body2 / nav brand |
| `--fui-fontSizeBase500` | 20px | 28px | subtitle1 / dialog heading |
| `--fui-fontSizeBase600` | 24px | 32px | title3 |
| `--fui-fontSizeHero700` | 28px | 36px | title2 |
| `--fui-fontSizeHero800` | 32px | 40px | title1 |
| `--fui-fontSizeHero900` | 40px | 52px | largeTitle |
| `--fui-fontSizeHero1000` | 68px | 92px | display |

Weights: `--fui-fontWeightRegular` 400 · `--fui-fontWeightMedium` 500 · `--fui-fontWeightSemibold` 600 (used widely on titles, buttons, badges, nav active) · `--fui-fontWeightBold` 700

### Motion

`--fui-durationFaster` 100ms (color transitions) · `--fui-durationNormal` 200ms (nav width, dialog entrance) · `--fui-curveEasyEase` `cubic-bezier(0.33,0,0.67,1)` (default) · `--fui-curveDecelerateMax` `cubic-bezier(0.1,0.9,0.2,1)` (dialog entrance)

Standard transitions on interactive elements: `background, border-color, color — 100ms ease`. No transforms on press (color-only state changes).

---

## Components

The reference JSX (in this folder: `Button.jsx`, `Badge.jsx`, `Avatar.jsx`, `Card.jsx`, `Dialog.jsx`, `Nav.jsx`, `CommandBar.jsx`) is the source of truth for sizes and behavior. Read it directly for any detail this doc doesn't cover.

### Button — `Button.jsx`

Props: `appearance` · `size` · `shape` · `disabled` · `iconBefore` · `iconAfter` · `iconOnly` · `onClick`

| Appearance | Bg | Border | Color | Hover |
|---|---|---|---|---|
| `primary` | `#0f6cbd` | none | `#fff` | bg → `#115ea3` |
| `secondary` *(default)* | `#fff` | `#d1d1d1` | `#242424` | bg → `#f5f5f5`, border → `#c7c7c7` |
| `outline` | transparent | `#d1d1d1` | `#242424` | bg → `rgba(0,0,0,0.04)` |
| `subtle` | transparent | none | `#424242` | bg → `#f5f5f5`, color → `#242424` |
| `transparent` | transparent | none | `#424242` | color → `#0f6cbd` |

Sizes — `small`: 12px / padding 3px 8px / minWidth 64 · `medium` (default): 14px / 5px 12px / minWidth 96 · `large`: 16px / 8px 16px / minWidth 96
Shapes — `rounded` (default 4px) · `circular` (10000) · `square` (0)
Disabled — bg `#f0f0f0`, border `#c7c7c7`, color `#bdbdbd`, `cursor:not-allowed`
All buttons: `font-weight: 600`, `line-height: 20px`, `transition: 100ms`, `whiteSpace: nowrap`.

### Badge — `Badge.jsx`

Props: `appearance` · `size` · `shape`

Appearances (11 total):
- **Filled**: `filled-brand` `#0f6cbd` · `filled-danger` `#d13438` · `filled-success` `#107c10` · `filled-warning` `#f7630c` · `filled-neutral` `#616161` · `filled-important` `#242424` — all white text, no border
- **Tint**: `tint-brand` `#cfe4fa/#0c3b5e/#b4d6fa` · `tint-danger` `#fde7e9/#750b1c/#f1b9be` · `tint-success` `#dff6dd/#0b6a0b/#9fd89f` · `tint-warning` `#fff4ce/#835b00/#fde300` (bg / text / border)
- **Ghost**: `ghost-brand` — transparent bg, brand text, brand border

Sizes (minWidth × height): `tiny` 6×6 (dot only) · `extra-small` 10×10 / 9px · `small` 16×16 / 10px · `medium` 20×20 / 11px · `large` 24×24 / 12px · `extra-large` 32×32 / 14px

Shapes: `circular` (default, pill) · `rounded` (4px) · `square` (4px)

All badges: font-weight 600, line-height 1.

### Avatar — `Avatar.jsx`

Props: `name` · `src` · `size` · `presence`

Sizes (px): `tiny` 20 · `extra-small` 24 · `small` 28 · `medium` 32 (default) · `large` 40 · `extra-large` 56 · `huge` 72
Font-size is 38% of avatar size. Initials use first letter of first word + first letter of last word; single word → first letter.
Background color is deterministic from name hash, picking one of 6 color pairs (cool tinted bg + dark text).

Presence: `available` `#107c10` · `away` `#d39300` · `busy` `#d13438` · `dnd` `#d13438` · `offline` `#9e9e9e`. Dot is 30% of avatar size, positioned bottom-right, with a 2px white ring.

### Card — `Card.jsx`

Sub-components: `Card`, `CardPreview`, `CardHeader`, `CardBody`, `CardFooter`
- Background: `#fff`, border: `1px solid #e0e0e0`, radius: 4px
- Default shadow: `shadow4` → hover `shadow8` (150ms ease)
- `CardHeader`: padding `12px 16px`, gap 12, image + header (14/600) + description (12/`#616161`) + optional action
- `CardBody`: padding `0 16px 12px`, 13px / 20px line-height / `#424242`
- `CardFooter`: padding `8px 16px`, top divider, flex-end with 6px gap
- Horizontal variant: row layout

### Dialog — `Dialog.jsx`

Props: `open` · `title` · `footer` · `onDismiss` · `width` (default 480)
- Overlay: `rgba(0,0,0,0.4)`, full viewport, click outside dismisses
- Surface: `#fff`, radius 8px, `shadow64` (`0px 32px 64px rgba(0,0,0,0.24), 0px 0px 8px rgba(0,0,0,0.2)`)
- Entrance: opacity + scale(0.96)→1 + translateY(8px)→0, 200ms `cubic-bezier(0.1,0.9,0.2,1)`
- Header: padding `20px 24px 0`, title 18px/600/24, X-close button (32×32, hover `#f5f5f5`)
- Body: padding `12px 24px 0`, 14px/20px/`#424242`
- Footer: padding `20px 24px`, flex-end, 8px gap

### Nav — `Nav.jsx`

M365-style left rail. Props: `activeId` · `onSelect` · `collapsed`
- Width: 220px expanded, 52px collapsed (200ms ease transition)
- Background: `#fafafa`, right border `1px solid #e0e0e0`
- Item expanded: 40px height, `justify-content: flex-start`, 12px gap, `padding: 0 12px`, 6px horizontal margin, 4px radius, 14px font
- Item collapsed: **40×40px**, `width: 40px; margin: auto; justify-content: center; padding: 0; gap: 0` — centers the 20px icon exactly
- Hover: `#f0f0f0`. Active: bg `#cfe4fa`, color `#0c3b5e`, font-weight 600, plus a 3px brand-blue rail accent at the left edge (`0f6cbd`, top/bottom inset 8px, right-rounded 2px)
- 20×20 line-style SVG icons (Home, Folder, Clock, People, Star, Trash) — all `strokeWidth: 1.5`, `currentColor`

**Gotchas:**
- Global `button` resets typically include `justify-content: center`. Always explicitly set `justify-content: flex-start` on nav items or the icon+label will be centered even with left padding.
- When hiding the label on collapse, `opacity: 0` alone is not enough — the element still occupies width in the flex layout and shifts the icon left of center. Set `width: 0; overflow: hidden` to remove it from layout. In animated frameworks, keep the element in the DOM with these properties rather than removing it, so opacity/width can transition.
- The collapsed `gap` must also be zeroed (`gap: 0`) — even with `width: 0` on the label, the flex gap between icon and label still occupies space and offsets the icon from true center.

### CommandBar — `CommandBar.jsx`

Top app bar (48px height, white bg, 1px bottom border `#e0e0e0`, `shadow2`)
- **App identity** (left): 220px expanded / **68px collapsed** — wider than the 52px nav rail to fit both the hamburger toggle (32px) and app icon (28px) with minimal padding (`0 2px`, gap `4px`). The app name fades to `opacity: 0` on collapse; the icon always stays visible.
- **Search** (center): 32px tall, 240–360px wide, `#f5f5f5` idle / `#fff` focused with brand border, 4px radius, magnifier icon + "Search" placeholder
- **Actions** (right): 36×36 icon buttons (Settings ⚙, Notifications 🔔 with `filled-danger extra-small` count badge), then Avatar (size `small`, `presence="available"`)
- Avatar click opens a 300px profile panel anchored top-right (white, 8px radius, `shadow16`, 16px padding) containing `extra-large` avatar + name/email/badge + a `Sign out` outline button

---

## Composition patterns from `index.html`

### App shell

```
<root>
  <CommandBar />              ← 48px topbar
  <div flex row flex:1>
    <Nav />                   ← 220 or 52px rail
    <div flex col>            ← main content area
      <Toolbar />             ← 32-40px row of tool-btns
      <Breadcrumb />          ← 28px row, › separator, last item bold
      <Content />             ← grid or list view
    </div>
  </div>
  <Dialog />                  ← portal layer
</root>
```

**Height constraint (critical):** The root element (`html`, `body`, and the framework mount point e.g. `#app`) must all have `height: 100%`. Without this, `height: 100%` on the shell resolves against an `auto`-height parent — the page scrolls via `body` instead of the content area, and the CommandBar scrolls out of view when content is tall.

The flex row body (`<div flex row>`) must also have `min-height: 0` so it can shrink below its content height within the column flex parent. Without it, a tall content area can overflow the shell even with `overflow: hidden` set.

```css
html, body, #app { height: 100%; }

.app-shell   { height: 100%; display: flex; flex-direction: column; }
.cmd-bar     { flex-shrink: 0; }            /* never shrink the topbar */
.app-body    { flex: 1; min-height: 0; display: flex; overflow: hidden; }
main         { flex: 1; min-width: 0; overflow-y: auto; }
```

### Toolbar buttons (in-page, not the Button component)

```css
.tool-btn {
  display: flex; align-items: center; gap: 6px;
  padding: 5px 10px; border-radius: 4px;
  border: none; background: transparent;
  font-size: 13px; font-weight: 400; color: #242424;
  transition: background 100ms;
}
.tool-btn:hover         { background: #f5f5f5; }
.tool-btn.primary       { background: #0f6cbd; color: #fff; font-weight: 600; }
.tool-btn.primary:hover { background: #115ea3; }
.tool-sep               { width: 1px; height: 20px; background: #e0e0e0; margin: 0 4px; }
```

Use these for the **toolbar row** above the content area. They're more compact than the `Button` component (no min-width, lighter weight on secondary).

### File grid cards

```css
.file-card {
  border: 1px solid #e0e0e0; border-radius: 4px; background: #fff;
  box-shadow: 0px 1px 2px rgba(0,0,0,0.08);
  transition: box-shadow 150ms, border-color 150ms;
}
.file-card:hover    { box-shadow: 0px 4px 8px rgba(0,0,0,0.14); border-color: #c7c7c7; }
.file-card.selected { border-color: #0f6cbd; box-shadow: 0 0 0 1px #0f6cbd; }
.file-thumb         { height: 100px; display: flex; align-items: center; justify-content: center; }
.file-info          { padding: 8px 10px; border-top: 1px solid #f0f0f0; }
.file-name          { font-size: 13px; font-weight: 600; }
.file-meta          { font-size: 11px; color: #767676; }
```

Folder thumbs use a tinted brand background (`#ebf3fc`); other file thumbs use `#f5f5f5`.

### File list rows

```css
.list-row.selected { background: #ebf3fc; }   /* tint-brand */
.list-row:hover    { background: #f5f5f5; }
```

---

## Conventions

- **Sentence case** everywhere — buttons, labels, page titles, nav items. "Delete file?", not "Delete File?".
- **Imperative verbs** for buttons — "Save", "Cancel", "Submit", "Delete", "Open".
- **Concise error/empty messages** — "This field is required", not "Oops!".
- **No emoji** in UI. Icons are inline SVGs (line-style, `currentColor`, `strokeWidth: 1.5`, 14–20px viewBox).
- **No gradients** in component backgrounds — flat color only.
- **No scale transforms on press** — state changes are color-only (background/border/color, 100ms).
- **Sticky topbar** (CommandBar) — `z-index: 10`, `shadow2` for depth from content.
- **Selection state** uses brand tints (`#cfe4fa` bg, `#0c3b5e` text) — not full brand fill.
- **Disabled buttons in toolbars** use `#bdbdbd` color (`--fui-colorNeutralForegroundDisabled`) and rely on `disabled` attribute — no opacity changes.

---

## Files in this handoff

```
CLAUDE.md             ← you are here
colors_and_type.css   ← drop into project, import once at entry
Button.jsx            ← reference spec for Button
Badge.jsx             ← reference spec for Badge
Avatar.jsx            ← reference spec for Avatar
Card.jsx              ← reference spec for Card/CardHeader/CardBody/CardFooter/CardPreview
Dialog.jsx            ← reference spec for Dialog (modal)
Nav.jsx               ← reference spec for left-rail Nav
CommandBar.jsx        ← reference spec for top CommandBar
index.html            ← full app demo composing all components (M365 Files clone)
fonts/                ← FabricMDL2Icons woff subsets (optional legacy icon font)
```

### Porting to Vue

The reference JSX maps cleanly to Vue 3 SFCs:
- `React.useState` → `ref()`
- `onMouseEnter`/`onMouseLeave` → `@mouseenter`/`@mouseleave`
- Inline `style` objects → `:style` bindings or scoped `<style>` blocks using `var(--fui-*)` tokens
- Prop names and defaults transfer 1:1

### Porting to React (production)

Drop the JSX files in as a starting point, then refactor:
- Move inline styles to CSS modules / Tailwind / Emotion that read tokens via `var(--fui-*)`
- Replace `React.useState` hover/press tracking with `:hover`/`:active` pseudo-classes where possible (cheaper, less re-renders)
- Use a portal for `<Dialog>` (the reference renders inline)
