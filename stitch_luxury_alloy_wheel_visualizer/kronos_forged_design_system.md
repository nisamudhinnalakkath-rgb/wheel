---
name: "Kronos Forged — Automotive Performance"
description: "High-contrast matte black and crimson red design system engineered for luxury forged alloy wheel e-commerce and AI wheel visualization."
---

## Overview

Kronos Forged embodies precision motorsport engineering and aggressive automotive luxury. The interface pairs deep matte-black and carbon-gray surfaces with razor-sharp geometry, subtle metallic silver borders, translucent glassmorphism overlays, and high-voltage crimson red accents. Designed for enthusiasts and performance car owners, every view prioritizes tactile wheel finishes, technical fitment clarity, and instant AI visualization.

## Colors

The palette is anchored in matte black (`#0A0A0A`) and carbon fiber dark gray (`#141414`) to make metallic wheel finishes pop, punctuated by bold crimson red (`#E50914`) for primary actions, active states, and AI visualizer highlights.

- **Primary / Crimson Red (`#E50914`):** Reserved for primary CTAs, active filter states, red notification badges, and glowing interactive borders.
- **Matte Black (`#0A0A0A`) & Carbon Gray (`#141414`):** Layered dark surfaces that eliminate glare and frame high-contrast product photography.
- **Metallic Silver (`#C8C6C5`) & Crisp White (`#FFFFFF`):** High-legibility typography and subtle 1px hairline borders.

```yaml
colors:
  matte-black: "#0A0A0A"
  carbon-gray: "#141414"
  crimson-red: "#E50914"
  on-crimson-red: "#FFFFFF"
  crimson-glow: "#FF5447"
  metallic-silver: "#C8C6C5"
  primary: "#E50914"
  on-primary: "#FFFFFF"
  primary-container: "#930007"
  on-primary-container: "#FFDAD5"
  surface: "#0A0A0A"
  on-surface: "#FFFFFF"
  surface-container-low: "#101010"
  surface-container: "#141414"
  surface-container-high: "#1C1B1B"
  surface-container-highest: "#262626"
  on-surface-variant: "#C8C6C5"
  outline: "#313030"
  outline-variant: "#474646"
  success: "#22C55E"
  on-success: "#000000"
  error: "#FF5449"
  on-error: "#000000"
```

## Typography

A high-impact contrast pairing: **Sofia Sans Extra Condensed** delivers aggressive, motorsport-inspired display headlines with tight tracking, **Afacad Flux** provides crisp geometric legibility for UI controls and descriptions, and **Spline Sans Mono** renders technical wheel specs (bolt patterns, offsets, weights, and pricing) with tabular precision.

```yaml
typography:
  display-xl:
    fontFamily: "Sofia Sans Extra Condensed"
    fontSize: 64px
    fontWeight: 800
    lineHeight: 64px
    letterSpacing: -0.5px
  display-xl-mobile:
    fontFamily: "Sofia Sans Extra Condensed"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.25px
  display-lg:
    fontFamily: "Sofia Sans Extra Condensed"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 50px
    letterSpacing: -0.25px
  display-lg-mobile:
    fontFamily: "Sofia Sans Extra Condensed"
    fontSize: 30px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Sofia Sans Extra Condensed"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Sofia Sans Extra Condensed"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Sofia Sans Extra Condensed"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0.25px
  title-lg:
    fontFamily: "Afacad Flux"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Afacad Flux"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Afacad Flux"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Afacad Flux"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Afacad Flux"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Afacad Flux"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.5px
  label-md:
    fontFamily: "Afacad Flux"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.5px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Desktop-first 12-column grid within a `1360px` max-width container (`24px`–`48px` page gutters), collapsing cleanly to single-column stacks on mobile. Built on a strict `4px` / `8px` spacing scale to keep dense spec grids and studio visualizer panels aligned.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 32px
```

## Elevation & Depth

Depth is achieved through surface-tier stepping (`#0A0A0A` canvas -> `#141414` carbon cards -> `#1C1B1B` elevated controls), crisp `1px` metallic hairline borders (`#313030` / `#474646`), subtle glowing crimson borders on active selections, and translucent glassmorphism (`backdrop-blur-md`) on the sticky top header and visualizer overlay controls.

## Shapes

Sleek, aggressive automotive geometry with sharp edges and minimal corner rounding (`2px`–`4px` on buttons, inputs, and cards), paired with circular swatches (`9999px`) for wheel finish selectors.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Mechanical and immediate. Hover highlights, filter switches, and wheel selection borders snap within `120ms` using crisp deceleration, while AI preview transitions and comparison sliders glide smoothly without layout shifts.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Authoritative, precision-driven, and performance-obsessed.
- **Capitalisation:** All-caps condensed display for hero statements and section titles; title case for navigation and product names; sentence case for descriptions.
- **Action labels:** Verb-first and outcome-focused (`Launch AI Wheel Visualizer`, `Generate AI Preview`, `Try on Car`, `Quick View`).
- **Specs & Pricing:** Always formatted in monospace tabular numerals (`5x112`, `ET35`, `8.4 kg`, `$1,280`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
