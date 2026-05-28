# Tirith Design System — Implementation Prompt

Use this file as a complete spec to implement the Tirith design system in any web project.
The original reference kit (JSX components, token CSS) lives alongside this file.
Everything here supersedes `CLAUDE.md` where the two conflict.

---

## What this system is

A Microsoft 365 / Fluent UI v9 base with a **Tirith green identity layer** on top.
The handoff components (`Button.jsx`, `Badge.jsx`, `Avatar.jsx`, `Card.jsx`, `Dialog.jsx`, `Nav.jsx`, `CommandBar.jsx`) are the visual source of truth.
This document describes everything added on top: dark mode, new primitives, page patterns, and the identity details that make it distinctly Tirith.

---

## 1. Design tokens

### Base token files
- `colors_and_type.css` — all Fluent v9 `--fui-*` tokens (import once at app entry)
- The `--cmk-*` aliases below map onto those tokens. Define them in your root stylesheet.

### CMK alias layer (copy into your project)

```css
:root {
  /* Brand — Tirith green (light mode) */
  --cmk-brand-primary:    #2d7d46;
  --cmk-brand-darkAlt:    #256e3a;
  --cmk-brand-dark:       #1e5c30;
  --cmk-brand-lighter:    #cceeda;   /* active nav bg, tint-brand badge bg */
  --cmk-brand-lighterAlt: #e8f7ee;   /* subtler tint */

  --cmk-primary: var(--cmk-brand-primary);

  /* Foreground aliases */
  --cmk-fg1:          var(--fui-colorNeutralForeground1);
  --cmk-fg2:          var(--fui-colorNeutralForeground2);
  --cmk-fg3:          var(--fui-colorNeutralForeground3);
  --cmk-fg4:          var(--fui-colorNeutralForeground4);
  --cmk-fg-disabled:  var(--fui-colorNeutralForegroundDisabled);
  --cmk-fg-on-brand:  var(--fui-colorNeutralForegroundOnBrand);

  /* Background aliases */
  --cmk-bg1:               var(--fui-colorNeutralBackground1);   /* #fff — cards, dialogs */
  --cmk-bg2:               var(--fui-colorNeutralBackground2);   /* #fafafa — nav rail */
  --cmk-bg3:               var(--fui-colorNeutralBackground3);   /* #f5f5f5 — page bg, hover */
  --cmk-bg4:               var(--fui-colorNeutralBackground4);   /* #f0f0f0 — deeper hover */
  --cmk-bg-subtle-hover:   var(--fui-colorSubtleBackgroundHover);
  --cmk-bg-subtle-pressed: var(--fui-colorSubtleBackgroundPressed);

  /* Strokes */
  --cmk-stroke1:           var(--fui-colorNeutralStroke1);
  --cmk-stroke2:           var(--fui-colorNeutralStroke2);
  --cmk-stroke3:           var(--fui-colorNeutralStroke3);
  --cmk-stroke-accessible: var(--fui-colorNeutralStrokeAccessible);
  --cmk-stroke-focus:      var(--fui-colorStrokeFocus2);

  /* Status */
  --cmk-danger-fg:      var(--fui-colorPaletteRedForeground1);
  --cmk-danger-bg:      var(--fui-colorPaletteRedBackground1);
  --cmk-danger-border:  #f1b9be;
  --cmk-success-fg:     var(--fui-colorPaletteGreenForeground1);
  --cmk-success-bg:     var(--fui-colorPaletteGreenBackground1);
  --cmk-success-border: #9fd89f;
  --cmk-warning-fg:     var(--fui-colorPaletteYellowForeground1);
  --cmk-warning-bg:     var(--fui-colorPaletteYellowBackground1);
  --cmk-warning-border: var(--fui-colorPaletteYellowBackground3);

  /* Spacing (horizontal = vertical at same scale) */
  --cmk-space-xxs:  var(--fui-spacingHorizontalXXS);   /* 2px  */
  --cmk-space-xs:   var(--fui-spacingHorizontalXS);    /* 4px  */
  --cmk-space-s:    var(--fui-spacingHorizontalS);     /* 8px  */
  --cmk-space-m:    var(--fui-spacingHorizontalM);     /* 12px */
  --cmk-space-l:    var(--fui-spacingHorizontalL);     /* 16px */
  --cmk-space-xl:   var(--fui-spacingHorizontalXL);   /* 20px */
  --cmk-space-xxl:  var(--fui-spacingHorizontalXXL);  /* 24px */
  --cmk-space-xxxl: var(--fui-spacingHorizontalXXXL); /* 32px */

  /* Border radius */
  --cmk-radius-sm:     var(--fui-borderRadiusSmall);    /* 2px  */
  --cmk-radius-md:     var(--fui-borderRadiusMedium);   /* 4px  */
  --cmk-radius-lg:     var(--fui-borderRadiusLarge);    /* 6px  */
  --cmk-radius-xl:     var(--fui-borderRadiusXLarge);   /* 8px  */
  --cmk-radius-circle: var(--fui-borderRadiusCircular);

  /* Elevation */
  --cmk-shadow2:  var(--fui-shadow2);
  --cmk-shadow4:  var(--fui-shadow4);
  --cmk-shadow8:  var(--fui-shadow8);
  --cmk-shadow16: var(--fui-shadow16);
  --cmk-shadow28: var(--fui-shadow28);
  --cmk-shadow64: var(--fui-shadow64);

  /* Typography */
  --cmk-font:        var(--fui-fontFamilyBase);
  --cmk-text-xs:     var(--fui-fontSizeBase100);   /* 10px */
  --cmk-text-sm:     var(--fui-fontSizeBase200);   /* 12px */
  --cmk-text-md:     var(--fui-fontSizeBase300);   /* 14px — body default */
  --cmk-text-lg:     var(--fui-fontSizeBase400);   /* 16px */
  --cmk-text-xl:     var(--fui-fontSizeBase500);   /* 20px — dialog title */
  --cmk-text-xxl:    var(--fui-fontSizeBase600);   /* 24px */
  --cmk-text-h2:     var(--fui-fontSizeHero700);   /* 28px — page title */
  --cmk-text-h1:     var(--fui-fontSizeHero800);   /* 32px */
  --cmk-lh-sm:       var(--fui-lineHeightBase200);
  --cmk-lh-md:       var(--fui-lineHeightBase300);
  --cmk-lh-lg:       var(--fui-lineHeightBase400);
  --cmk-lh-xl:       var(--fui-lineHeightBase500);
  --cmk-lh-h2:       var(--fui-lineHeightHero700);
  --cmk-lh-h1:       var(--fui-lineHeightHero800);
  --cmk-fw-regular:  var(--fui-fontWeightRegular);  /* 400 */
  --cmk-fw-medium:   var(--fui-fontWeightMedium);   /* 500 */
  --cmk-fw-semibold: var(--fui-fontWeightSemibold); /* 600 */
  --cmk-fw-bold:     var(--fui-fontWeightBold);     /* 700 */

  /* Motion */
  --cmk-dur-fast:   var(--fui-durationFaster);  /* 100ms */
  --cmk-dur-normal: var(--fui-durationNormal);  /* 200ms */
  --cmk-ease:       var(--fui-curveEasyEase);   /* cubic-bezier(0.33,0,0.67,1) */
}
```

---

## 2. Dark mode

Add `data-theme="dark"` on `<html>` to activate. Store the preference in `localStorage` under `'tirith-theme'`.
Apply immediately on page load (before first paint) to avoid flash.

```css
[data-theme="dark"] {
  /* Neutral backgrounds */
  --fui-colorNeutralBackground1: #292929;
  --fui-colorNeutralBackground2: #1f1f1f;
  --fui-colorNeutralBackground3: #141414;
  --fui-colorNeutralBackground4: #0f0f0f;
  --fui-colorNeutralBackground5: #0a0a0a;
  --fui-colorNeutralBackground6: #060606;
  --fui-colorNeutralBackgroundDisabled: #141414;
  --fui-colorSubtleBackgroundHover:    rgba(255,255,255,0.08);
  --fui-colorSubtleBackgroundPressed:  rgba(255,255,255,0.12);
  --fui-colorTransparentBackgroundHover:   rgba(255,255,255,0.06);
  --fui-colorTransparentBackgroundPressed: rgba(255,255,255,0.10);

  /* Foregrounds */
  --fui-colorNeutralForeground1:        #ffffff;
  --fui-colorNeutralForeground1Hover:   #ffffff;
  --fui-colorNeutralForeground1Pressed: #ffffff;
  --fui-colorNeutralForeground2:        #d6d6d6;
  --fui-colorNeutralForeground2Hover:   #ffffff;
  --fui-colorNeutralForeground3:        #adadad;
  --fui-colorNeutralForeground4:        #919191;
  --fui-colorNeutralForegroundDisabled: #5c5c5c;
  --fui-colorNeutralForegroundOnBrand:  #ffffff;

  /* Strokes */
  --fui-colorNeutralStroke1:          #666666;
  --fui-colorNeutralStroke1Hover:     #757575;
  --fui-colorNeutralStroke2:          #3d3d3d;
  --fui-colorNeutralStroke3:          #2b2b2b;
  --fui-colorNeutralStrokeAccessible: #adadad;
  --fui-colorNeutralStrokeDisabled:   #3d3d3d;
  --fui-colorStrokeFocus1: #000000;
  --fui-colorStrokeFocus2: #ffffff;
  --fui-colorTransparentStrokeInteractive: rgba(255,255,255,0.09);

  /* Shadows — stronger alpha on dark */
  --fui-shadow2:  0px 1px 2px rgba(0,0,0,0.4),   0px 0px 2px rgba(0,0,0,0.35);
  --fui-shadow4:  0px 2px 4px rgba(0,0,0,0.45),  0px 0px 2px rgba(0,0,0,0.35);
  --fui-shadow8:  0px 4px 8px rgba(0,0,0,0.5),   0px 0px 2px rgba(0,0,0,0.4);
  --fui-shadow16: 0px 8px 16px rgba(0,0,0,0.55), 0px 0px 2px rgba(0,0,0,0.45);
  --fui-shadow28: 0px 14px 28px rgba(0,0,0,0.6), 0px 0px 8px rgba(0,0,0,0.5);
  --fui-shadow64: 0px 32px 64px rgba(0,0,0,0.65),0px 0px 8px rgba(0,0,0,0.55);

  /* Brand — brighter green for dark bg contrast */
  --cmk-brand-primary:    #4db870;
  --cmk-brand-darkAlt:    #44a564;
  --cmk-brand-dark:       #3d9358;
  --cmk-brand-lighter:    #1a3d26;   /* active nav bg on dark */
  --cmk-brand-lighterAlt: #0f2419;

  /* Status — lighter foregrounds, dark tint backgrounds */
  --cmk-danger-fg:      #f1707b;
  --cmk-danger-bg:      #2d0e10;
  --cmk-danger-border:  #5c2226;
  --cmk-success-fg:     #54b454;
  --cmk-success-bg:     #0a200a;
  --cmk-success-border: #1f4d1f;
  --cmk-warning-fg:     #fce100;
  --cmk-warning-bg:     #2b1e00;
  --cmk-warning-border: #5c4200;
}

[data-theme="dark"] body { color-scheme: dark; }
```

**Theme toggle composable (framework-agnostic logic):**

```ts
// Apply the stored theme before first render — call from your app entry
const stored = localStorage.getItem('app-theme') // 'light' | 'dark' | null
const theme  = stored ?? 'light'
document.documentElement.setAttribute('data-theme', theme)

// Toggle function
function toggleTheme(current: 'light' | 'dark'): 'light' | 'dark' {
  const next = current === 'light' ? 'dark' : 'light'
  document.documentElement.setAttribute('data-theme', next)
  localStorage.setItem('app-theme', next)
  return next
}
```

---

## 3. Identity layer ("Tower of Guard")

These details differentiate the app from a generic Fluent clone.

### App icon glyph (28 × 28 green tile in CommandBar)

A stylized tower with battlements, a gate arch, and arrow slits. Use at 16 × 16 inside a 28px green tile (border-radius: 6px, background: `--cmk-brand-primary`).

```svg
<svg width="16" height="16" viewBox="0 0 16 16" fill="none">
  <!-- Battlements -->
  <rect x="2"   y="1" width="3" height="4" rx="0.5" fill="white"/>
  <rect x="6.5" y="1" width="3" height="4" rx="0.5" fill="white"/>
  <rect x="11"  y="1" width="3" height="4" rx="0.5" fill="white"/>
  <!-- Tower body -->
  <rect x="2.5" y="4" width="11" height="9" rx="0.5" fill="white" opacity="0.92"/>
  <!-- Gate arch (negative space cut into the white body) -->
  <path d="M5.5 13L5.5 9.5Q8 7.5 10.5 9.5L10.5 13Z" fill="currentColor"/>
  <!-- Arrow slits -->
  <rect x="3.5"  y="6" width="2" height="4" rx="0.5" fill="currentColor"/>
  <rect x="10.5" y="6" width="2" height="4" rx="0.5" fill="currentColor"/>
</svg>
```

Set the tile's `color` to `var(--cmk-brand-primary)` so the gate/slits cut out in brand green.

### Empty-state illustration (tower silhouette, 72 × 88 px)

Used on "no items yet" states. Stroke-only, brand green, 1.5px strokes:

```svg
<svg width="72" height="88" viewBox="0 0 72 88" fill="none">
  <rect x="16" y="4"  width="8"  height="10" rx="1.5" stroke="var(--cmk-brand-primary)" stroke-width="1.5"/>
  <rect x="32" y="4"  width="8"  height="10" rx="1.5" stroke="var(--cmk-brand-primary)" stroke-width="1.5"/>
  <rect x="48" y="4"  width="8"  height="10" rx="1.5" stroke="var(--cmk-brand-primary)" stroke-width="1.5"/>
  <rect x="18" y="12" width="36" height="20" rx="2"   stroke="var(--cmk-brand-primary)" stroke-width="1.5"/>
  <rect x="10" y="32" width="52" height="20" rx="2"   stroke="var(--cmk-brand-primary)" stroke-width="1.5"/>
  <rect x="4"  y="52" width="64" height="28" rx="2"   stroke="var(--cmk-brand-primary)" stroke-width="1.5"/>
  <path d="M28 80L28 64Q36 58 44 64L44 80"            stroke="var(--cmk-brand-primary)" stroke-width="1.5" fill="none"/>
  <rect x="16" y="37" width="4" height="10" rx="1"    stroke="var(--cmk-brand-primary)" stroke-width="1"/>
  <rect x="52" y="37" width="4" height="10" rx="1"    stroke="var(--cmk-brand-primary)" stroke-width="1"/>
  <rect x="33" y="16" width="3" height="10" rx="1"    stroke="var(--cmk-brand-primary)" stroke-width="1"/>
  <rect x="16" y="58" width="8" height="10" rx="1"    stroke="var(--cmk-brand-primary)" stroke-width="1"/>
  <rect x="48" y="58" width="8" height="10" rx="1"    stroke="var(--cmk-brand-primary)" stroke-width="1"/>
</svg>
```

### CommandBar bottom border

Use brand tint instead of plain neutral stroke for a subtle brand signal on every screen:
```css
.cmd-bar { border-bottom: 1px solid var(--cmk-brand-lighter); }
```

### Numeric / metric font

Use `var(--fui-fontFamilyNumeric)` (Bahnschrift / DIN Alternate) for stat tiles, counts, durations, and other numeric displays. Gives metrics a distinctive condensed character.

```css
.stat-number { font-family: var(--fui-fontFamilyNumeric); font-size: 28px; font-weight: 600; }
```

### Mono accents

Use `"Cascadia Code", Consolas, Menlo, monospace` for domains, commit SHAs, container IDs, ports, and file paths. Font size 11px. Brand-colored for primary identifiers (domains), neutral-fg3 for secondary identifiers.

### Status pulse dot

Active statuses (RUNNING, PENDING) show a small dot left of the badge:
- RUNNING: `var(--cmk-success-fg)`, `animation: pulse 2s ease-in-out infinite`
- PENDING: `var(--cmk-warning-fg)`, `animation: pulse 1.5s ease-in-out infinite`

```css
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
@media (prefers-reduced-motion: reduce) { .status-dot { animation: none; } }
```

---

## 4. Component specs

All components inherit `--cmk-*` tokens. No hardcoded hex values in component CSS.
The original JSX files in this folder are the visual reference; these specs document the new additions and refinements.

### Badge

**Appearances (11 total):**

| Name | Background | Foreground | Border |
|---|---|---|---|
| `filled-brand`     | `--cmk-brand-primary`                       | `#fff` | none |
| `filled-danger`    | `--fui-colorPaletteRedBackground3`           | `#fff` | none |
| `filled-success`   | `--fui-colorPaletteGreenBackground3`         | `#fff` | none |
| `filled-warning`   | `#f7630c`                                   | `#fff` | none |
| `filled-neutral`   | `--fui-colorNeutralForeground3`              | `#fff` | none |
| `filled-important` | `--fui-colorNeutralForeground1`              | `#fff` | none |
| `tint-brand`       | `--cmk-brand-lighterAlt`                     | `--cmk-brand-dark` | `--cmk-brand-lighter` |
| `tint-danger`      | `--cmk-danger-bg`                            | `--cmk-danger-fg`  | `--cmk-danger-border` |
| `tint-success`     | `--cmk-success-bg`                           | `--cmk-success-fg` | `--cmk-success-border` |
| `tint-warning`     | `--cmk-warning-bg`                           | `--cmk-warning-fg` | `--cmk-warning-border` |
| `ghost-brand`      | transparent                                  | `--cmk-brand-primary` | `--cmk-brand-primary` |

Sizes (min-width × height): `tiny` 6×6 · `extra-small` 10×10 · `small` 16×16 / 10px · `medium` 20×20 / 11px · `large` 24×24 / 12px · `extra-large` 32×32 / 14px

All badges: `font-weight: 600`, `border-radius: circular by default` (4px for `rounded`/`square` shapes).

**App/deployment status → appearance mapping:**
```
RUNNING    → tint-success  + pulse dot (success color)
SUCCESS    → tint-success
PENDING    → tint-warning  + pulse dot (warning color)
FAILED     → tint-danger
ERROR      → tint-danger
STOPPED    → filled-neutral
REGISTERED → tint-brand
```

### Button

Appearances: `primary` · `secondary` (default) · `outline` · `subtle` · `transparent` · `danger`
Sizes: `small` (24px, 12px font) · `medium` (32px, 12px font) · `large` (40px, 14px font)
Loading state: replace label with a Spinner (brand-colored on primary/danger, neutral otherwise).
No scale transforms on press — color-only state changes (100ms).

```
primary:     bg=brand-primary  → hover=brand-darkAlt  → active=brand-dark,  text=fg-on-brand
secondary:   bg=bg1, border    → hover=bg3             → active=bg-pressed,  text=fg1
outline:     bg=transparent    → hover=rgba(0,0,0,0.04)                      text=fg1
subtle:      bg=transparent    → hover=bg3                                   text=fg2
transparent: bg=transparent    → hover: color=brand                          text=fg2
danger:      bg=transparent, border=danger-fg → hover=danger-bg              text=danger-fg
```

### IconButton

Sizes: 32px · 36px (default) · 40px. Square, border-radius: 4px. Same `subtle` / `transparent` appearances as Button.

### Spinner

Sizes: `sm` (14px, 2px border) · `md` (20px, 2px) · `lg` (32px, 3px). On-brand variant (white for use inside primary buttons): border all sides `rgba(255,255,255,0.4)`, top `white`.

### SearchInput

32px tall. Idle: `bg3` background, `stroke2` border, magnifier icon in `fg3`. Focused: `bg1` background, `brand-primary` border. No `outline: none` — the border-color change IS the focus ring for this component.

### Avatar

Props: `name` (string, for initials + color hash) · `src` (image URL) · `size` · `presence`

Sizes (px): `tiny` 20 · `extra-small` 24 · `small` 28 · `medium` 32 · `large` 40 · `extra-large` 56 · `huge` 72. Font-size is 38% of avatar size.

Deterministic background colors from name hash (6 options):
```
{ bg: '#e0ecf8', fg: '#003966' }  // blue
{ bg: '#dff6dd', fg: '#0b6a0b' }  // green
{ bg: '#fde7e9', fg: '#750b1c' }  // red
{ bg: '#fff4ce', fg: '#7d5700' }  // yellow
{ bg: '#ede7f6', fg: '#4b369f' }  // purple
{ bg: '#e0f0ef', fg: '#005a5c' }  // teal
```

Initials: first letter of first word + first letter of last word (two-word names), or single first letter. Presence dot: 30% of avatar size, bottom-right, 2px white border.

Presence colors: `available` `#107c10` · `away` `#d39300` · `busy`/`dnd` `#d13438` · `offline` `#9e9e9e`

### Card, CardHeader, CardBody, CardFooter

```
Card:       bg=bg1, border=stroke2, border-radius=4px, shadow4 → hover shadow8 (if hoverable)
CardHeader: padding=12px 16px, border-bottom=stroke3, flex row with 12px gap
CardBody:   padding=12px 16px, flex=1, 13px text, fg2
CardFooter: padding=8px 16px, border-top=stroke3, flex-end with 8px gap
```

Selected state: `border-color=brand-primary` + `box-shadow: 0 0 0 1px brand-primary, shadow4`.

### Dialog

Portal (Teleport to body). `width: 480px` default (override per use). `border-radius: 8px`. `shadow64`.

Structure:
- Header: `padding: 20px 24px 0`, title `20px/600`, close button `32×32` (hover: `bg3`)
- Body: `padding: 12px 24px 0`, scrolls if overflow
- Footer: `padding: 20px 24px`, flex-end, 8px gap

Entrance animation: `opacity 0→1 + scale(0.96)→1 + translateY(8px)→0`, 200ms `cubic-bezier(0.1,0.9,0.2,1)`.
Dismiss: ESC key, click outside backdrop, or close-X button.
Focus trap: Tab cycles within dialog; Shift+Tab reverses. First focusable element receives focus on open.
`role="dialog"` + `aria-modal="true"` + `aria-label="{title}"`.

```css
@media (prefers-reduced-motion: reduce) { dialog animation-duration: 1ms; }
```

### Tabs

Tab bar sits on a `1px solid stroke2` bottom border. Active tab: `color=brand-primary`, `font-weight: 600`, 2px brand-primary underline flush to bottom (overrides the bar border). Hover (inactive): `bg3` background. Height: 40px per tab button. `role="tablist"` on the container, `role="tab"` + `aria-selected` on each button.

### EmptyState

Centered, `flex-column`, 32px padding. Structure: illustration (slot or built-in tower SVG) + h3 heading (20px/600) + p description (14px, fg3, max-width 360px) + CTA slot (flex row, 8px gap).

Opacity on the illustration: 0.7 (renders softer against any background).

### Skeleton

Pulse animation: `background: bg4`, opacity 1→0.5→1 at 1.4s. No shimmer gradient (Fluent guidance). `border-radius: 2px`. Variants: `text` (14px height, full width), `block` (40px height), `row` (renders `<tr>` cells for table loading states).

```css
@media (prefers-reduced-motion: reduce) { .skeleton { animation: none; opacity: 0.6; } }
```

### Toast / ToastHost

Bottom-right stack. Structure per toast: `border: 1px solid`, `border-radius: 6px`, `shadow16`, icon + message + dismiss button. Auto-dismiss after 4s (configurable). ARIA: `aria-live="polite"` on the host container.

```
success: border=success-border, color=success-fg
danger:  border=danger-border,  color=danger-fg
info:    border=stroke1,        color=fg2
```

Enter: `translateY(12px)→0 + opacity 0→1`, 200ms decelerate. Leave: `translateX(16px) + opacity→0`, 100ms accelerate.

---

## 5. App shell

```
<html data-theme="light|dark">           ← theme attribute
  <body>
    <div id="app" style="height:100%">
      <RouterView v-if="isPublic" />     ← login/setup: full viewport, no shell

      <div class="app-shell">            ← height:100%, flex-column
        <header class="cmd-bar" />      ← 48px, flex-shrink:0, z-index:10
        <div class="app-body">           ← flex:1, min-height:0, flex-row, overflow:hidden
          <nav class="nav-rail" />      ← 220px expanded / 52px collapsed
          <main />                       ← flex:1, min-width:0, overflow-y:auto
        </div>
        <ToastHost />                    ← portal, fixed bottom-right
      </div>
    </div>
  </body>
</html>
```

**Critical height rules (without these the shell collapses):**
```css
html, body, #app { height: 100%; }
.app-shell  { height: 100%; display: flex; flex-direction: column; }
.cmd-bar    { flex-shrink: 0; }
.app-body   { flex: 1; min-height: 0; display: flex; overflow: hidden; }
main        { flex: 1; min-width: 0; overflow-y: auto;
              padding: var(--cmk-space-xxl) var(--cmk-space-l); }
```

### CommandBar (48px)

Left zone (width matches nav-rail): hamburger toggle (32×32) + app icon (28×28, green tile) + app name (16px/600). App name fades to `opacity:0; width:0` when collapsed (not `display:none`, so the transition works).

Center: global `SearchInput` (260px wide, `Enter` navigates).

Right: icon buttons (36px) for secondary actions, role badge (pill, tint-brand for admin / neutral for dev), Avatar + profile popover.

Profile popover: `width:280px`, `border-radius:8px`, `shadow16`, anchored `top: calc(100% + 8px); right: 0`. Contains Avatar (large) + name/email + sign-out button. Dismiss on click outside or ESC.

Bottom border: `1px solid var(--cmk-brand-lighter)` (not plain `stroke2`).

### Nav rail

220px expanded, 52px collapsed. Transition: `width 200ms ease`. `background: bg2`, `border-right: 1px solid stroke2`. `overflow-y: auto; overflow-x: visible`.

**Item anatomy:**
```
position: relative          ← needed for accent
display: flex; align-items: center; justify-content: flex-start
height: 40px
gap: 12px
padding: 0 12px
margin: 1px 6px             ← 6px horizontal margin creates space for accent
border-radius: 4px
```

**Active state:** `background: brand-lighter`, `color: brand-dark`, `font-weight: 600`.

**Rail accent (the 3px brand-green stripe):**
```css
.nav-accent {
  position: absolute;
  left: -6px;            /* item margin is 6px → accent lands at rail x=0 */
  top: 8px; bottom: 8px;
  width: 3px;
  border-radius: 0 2px 2px 0;
  background: transparent;
  transition: background 100ms ease;
}
.nav-item--active .nav-accent { background: var(--cmk-brand-primary); }
```

**CRITICAL:** nav-rail must have `overflow-x: visible` (not `hidden`) for the accent at `left: -6px` to be visible. Since the accent is at `x = item_left - 6 = 6 - 6 = 0` (rail edge), `overflow-x: visible` is safe — nothing actually overflows the app-body.

**Label collapse:** Use `opacity: 0; width: 0` (not `display: none`) so the flex gap also closes and the icon stays centered:
```css
.nav-rail--collapsed .nav-label  { opacity: 0; width: 0; pointer-events: none; }
.nav-rail--collapsed .nav-item   { width: 40px; margin: auto; justify-content: center; padding: 0; gap: 0; }
```

**Theme toggle button:** Pin to bottom of rail using `flex: 1` spacer above it. Shows moon icon (light mode) or sun icon (dark mode). Same layout as nav items.

---

## 6. Page patterns

### List page

```
page-header (flex space-between)
  page-title-group: h2 (28px/600) + subtitle (12px fg3)
  Button primary "New ..."

toolbar (flex, gap 8px)
  SearchInput (280px)
  filter-chips (pill buttons, active = tint-brand)
  toolbar-right: view-toggle icon buttons

[loading]  → Skeleton variant="row" × 5 inside <table>
[empty]    → EmptyState (tower SVG for primary entity, generic for filtered-no-results)
[results]  → <table> OR card grid (auto-fill, minmax 280px, 1fr)
```

Table structure: `thead` has `bg3` bg, 10px/600/uppercase headers. `tbody tr.clickable:hover` uses `bg2`. Rows have `border-bottom: stroke3` (not `stroke2`).

Card grid: `Card hoverable`, `CardHeader` (name + status badge), `CardBody` (metadata grid, 2-col label/value), `CardFooter` (action buttons).

Filter chips: `height: 28px`, `border-radius: circular`, default = `bg1` border `stroke1`, active = `background: brand-lighterAlt; border-color: brand-lighter; color: brand-dark`.

### Detail page

```
app-header (flex space-between, flex-wrap)
  left: h2 (28px) + domain/id (12px mono, brand color)
  right: StatusBadge + action buttons (primary action first, then secondary, danger last)

error-msg (if any)

Tabs (brand underline, 40px per tab)

[overview tab]
  stat-tiles (4-col grid, 2-col on narrow)
    each tile: bg1, border stroke2, shadow2, 12px padding
    stat-label: 10px/600/uppercase/fg3
    stat-value: inline with badge or text
    stat-number (for counts): Bahnschrift 28px/600

  metadata card (AppCard / detail grid)

[list tabs — containers, deployments, etc.]
  section-header (flex, space-between, border-bottom stroke2)
  table or EmptyState

[editor tabs — compose, env]
  sub-tab buttons (pill variant, active = brand fill)
  <textarea> code editor: Cascadia Code mono, 12px, bg3, border stroke2
  sticky file-actions row: saved-label (success color) + primary Save button
```

Stat tiles responsive: `grid-template-columns: repeat(4, 1fr)` → `1fr 1fr` below 800px.

### Login page (two-column)

```
.login-shell (min-height: 100vh, flex, align-center, justify-center, bg=bg3)
  .login-layout (flex-row, max-width 880px, border-radius 8px, shadow28, overflow hidden)
    .brand-panel (width 340px, bg=brand-primary, flex-column, align-center, justify-center, gap 32px)
      tower SVG (100×120, white strokes, opacity 0.9)
      brand-name: 40px/700/white
      brand-tagline: 14px/rgba(255,255,255,0.75)
      feature list: checkmark icon + text

    .login-form-wrap (flex:1, bg=bg1, flex, align-center, justify-center, padding 32px)
      login-card (max-width 360px)
        card-header: app icon tile (36px green) + title (20px/600) + subtitle (12px fg3)
        form: field + error + Button primary large (width 100%)
```

Responsive: below 680px stack vertically (`flex-direction: column`), hide tower SVG and feature list on mobile.

---

## 7. Typography conventions

- **Page title:** `--cmk-text-h2` (28px), `--cmk-fw-semibold`, `--cmk-fg1`
- **Section header:** `--cmk-text-sm` (12px), `--cmk-fw-semibold`, `--cmk-fg2`, `border-bottom: 1px solid stroke2`
- **Table header:** `--cmk-text-xs` (10px), `--cmk-fw-semibold`, uppercase, `--cmk-fg3`
- **Body:** `--cmk-text-md` (14px), `--cmk-fw-regular`, `--cmk-fg1`
- **Secondary text:** `--cmk-text-sm` (12px), `--cmk-fg2`
- **Caption:** `--cmk-text-xs` (10px), `--cmk-fg3`
- **Mono (domains, SHAs, IDs):** `"Cascadia Code", Consolas, Menlo, monospace`, 11px
- **Metrics/counts:** `var(--fui-fontFamilyNumeric)`, sized per context (28px for stat tiles)
- **Code blocks / log output:** Cascadia Code 11px, `background: #1e1e1e`, `color: #d4d4d4` (VS Code dark — intentionally fixed, not theme-adaptive)

Sentence case everywhere. Imperative verbs on buttons ("Save", "Deploy", "Delete"). No emoji in UI. No gradients in component backgrounds.

---

## 8. Motion rules

- **Color transitions:** 100ms `cubic-bezier(0.33,0,0.67,1)` on `background`, `border-color`, `color`
- **Nav rail collapse:** `width 200ms ease`
- **Dialog entrance:** `opacity + scale(0.96)→1 + translateY(8px)→0`, 200ms `cubic-bezier(0.1,0.9,0.2,1)`
- **Profile popover:** `scale(0.95)→1 + translateY(-4px)→0`, 200ms decelerate
- **Toast entrance:** `translateY(12px)→0 + opacity`, 200ms decelerate
- **No scale transforms on button press** — Fluent uses color-only state changes
- Always add: `@media (prefers-reduced-motion: reduce)` guard on pulse animations and entrance animations (set duration to 1ms)

---

## 9. Global CSS baseline

Add to your root stylesheet after the token files:

```css
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body, #app { height: 100%; }
body {
  font-family: var(--cmk-font);
  font-size: var(--cmk-text-md);
  line-height: var(--cmk-lh-md);
  color: var(--cmk-fg1);
  background: var(--cmk-bg3);
  -webkit-font-smoothing: antialiased;
}

/* Buttons (global baseline — override with component classes) */
button {
  display: inline-flex; align-items: center; justify-content: center;
  gap: var(--cmk-space-xs);
  height: 32px; padding: 5px 12px;
  font-family: var(--cmk-font); font-size: var(--cmk-text-sm); font-weight: var(--cmk-fw-semibold);
  border-radius: var(--cmk-radius-md); border: 1px solid var(--cmk-stroke1);
  background: var(--cmk-bg1); color: var(--cmk-fg1);
  cursor: pointer; white-space: nowrap;
  transition: background var(--cmk-dur-fast) var(--cmk-ease),
              border-color var(--cmk-dur-fast) var(--cmk-ease),
              color var(--cmk-dur-fast) var(--cmk-ease);
}
button:hover  { background: var(--cmk-bg3); }
button:active { background: var(--cmk-bg-subtle-pressed); }
button.primary { background: var(--cmk-brand-primary); border-color: var(--cmk-brand-primary); color: var(--cmk-fg-on-brand); }
button.primary:hover  { background: var(--cmk-brand-darkAlt); border-color: var(--cmk-brand-darkAlt); }
button.danger  { background: transparent; border-color: var(--cmk-danger-fg); color: var(--cmk-danger-fg); }
button.danger:hover { background: var(--cmk-danger-bg); }
button:disabled { color: var(--cmk-fg-disabled); border-color: var(--cmk-stroke2); background: var(--cmk-bg3); cursor: not-allowed; }

/* Form elements */
input, select, textarea {
  font-family: var(--cmk-font); font-size: var(--cmk-text-md); color: var(--cmk-fg1);
  background: var(--cmk-bg1); border: 1px solid var(--cmk-stroke1);
  border-bottom-color: var(--cmk-stroke-accessible);
  border-radius: var(--cmk-radius-md); padding: 5px 8px; outline: none; width: 100%;
  transition: border-color var(--cmk-dur-fast) var(--cmk-ease);
}
input:focus, select:focus, textarea:focus { border-bottom: 2px solid var(--cmk-brand-primary); padding-bottom: 4px; }

/* Tables */
table { width: 100%; border-collapse: collapse; background: var(--cmk-bg1); border-radius: var(--cmk-radius-lg); box-shadow: var(--cmk-shadow2); overflow: hidden; }
thead { background: var(--cmk-bg3); }
th { font-size: var(--cmk-text-xs); font-weight: var(--cmk-fw-semibold); text-transform: uppercase; color: var(--cmk-fg3); padding: var(--cmk-space-s) var(--cmk-space-m); text-align: left; border-bottom: 1px solid var(--cmk-stroke2); }
td { font-size: var(--cmk-text-sm); color: var(--cmk-fg2); padding: var(--cmk-space-s) var(--cmk-space-m); border-bottom: 1px solid var(--cmk-stroke3); vertical-align: middle; }
tbody tr:last-child td { border-bottom: none; }
tbody tr.clickable:hover td { background: var(--cmk-bg2); cursor: pointer; }

/* Cards */
.card { background: var(--cmk-bg1); border-radius: var(--cmk-radius-md); border: 1px solid var(--cmk-stroke2); box-shadow: var(--cmk-shadow4); }
.card:hover { box-shadow: var(--cmk-shadow8); }

/* Overlays / Modals */
.overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.4); display: flex; align-items: center; justify-content: center; z-index: 200; }
.modal   { background: var(--cmk-bg1); border-radius: var(--cmk-radius-xl); box-shadow: var(--fui-shadow64); padding: var(--cmk-space-xxl); width: 480px; max-height: 90vh; overflow-y: auto; animation: modal-in var(--cmk-dur-normal) var(--fui-curveDecelerateMax); }
@keyframes modal-in { from { opacity: 0; transform: scale(0.96) translateY(8px); } to { opacity: 1; transform: none; } }

/* Status / error messages */
.error-msg    { color: var(--cmk-danger-fg); background: var(--cmk-danger-bg); border: 1px solid var(--cmk-danger-border); border-radius: var(--cmk-radius-md); padding: var(--cmk-space-s) var(--cmk-space-m); font-size: var(--cmk-text-sm); margin-bottom: var(--cmk-space-m); }
.state-msg    { text-align: center; padding: var(--cmk-space-xxxl) 0; color: var(--cmk-fg3); }
.section-header { display: flex; align-items: center; justify-content: space-between; padding-bottom: var(--cmk-space-s); border-bottom: 1px solid var(--cmk-stroke2); margin-bottom: var(--cmk-space-m); font-size: var(--cmk-text-sm); font-weight: var(--cmk-fw-semibold); color: var(--cmk-fg2); }

/* Badges (bare CSS — use a Badge component for full control) */
.badge { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: var(--cmk-radius-circle); font-size: var(--cmk-text-xs); font-weight: var(--cmk-fw-semibold); border: 1px solid; white-space: nowrap; }
.badge.success, .badge.running { color: var(--cmk-success-fg); background: var(--cmk-success-bg); border-color: var(--cmk-success-border); }
.badge.danger,  .badge.failed, .badge.error { color: var(--cmk-danger-fg); background: var(--cmk-danger-bg); border-color: var(--cmk-danger-border); }
.badge.warning, .badge.pending { color: var(--cmk-warning-fg); background: var(--cmk-warning-bg); border-color: var(--cmk-warning-border); }
.badge.neutral, .badge.stopped { color: var(--cmk-fg3); background: var(--cmk-bg4); border-color: var(--cmk-stroke1); }

/* Log / code output */
pre { font-family: var(--fui-fontFamilyMono); font-size: 11px; background: #1e1e1e; color: #d4d4d4; border-radius: var(--cmk-radius-md); padding: var(--cmk-space-m); overflow-x: auto; white-space: pre-wrap; word-break: break-all; max-height: 320px; overflow-y: auto; }
```

---

## 10. Accessibility checklist

- `aria-current="page"` on active nav item
- `aria-label` on all icon-only buttons and collapsed nav items (use `title` as fallback only if `aria-label` cannot be set)
- `role="dialog"` + `aria-modal="true"` + `aria-label` on modals; focus trap; dismiss on ESC
- `role="tablist"` + `role="tab"` + `aria-selected` on tab components
- `aria-live="polite"` on toast host
- Focus rings: never `outline: none` without a replacement; use `--fui-colorStrokeFocus2` (`#000` light / `#fff` dark)
- Color is never the sole status indicator — badges use text labels alongside color
- `prefers-reduced-motion` guard on every animation longer than a color transition
- Table `<th>` for header cells; `scope="col"` if needed; no layout tables

---

## 11. What NOT to do

- No hardcoded hex values in component CSS — use `var(--cmk-*)` or `var(--fui-*)`
- No Inter, Roboto, or system-ui as the primary body font (Segoe UI stack via `--fui-fontFamilyBase`)
- No purple gradients, rounded-2xl cards, or generic "AI aesthetic" patterns
- No scale transforms on button press (color-only per Fluent)
- No `overflow-x: hidden` on the nav rail (clips the accent bar)
- No `display: none / block` toggling for the nav label collapse (use `width: 0 + opacity: 0` so the flex gap closes)
- No gradient card backgrounds — flat color only
- No emoji in UI labels or buttons
- No Title Case on UI text — sentence case throughout
