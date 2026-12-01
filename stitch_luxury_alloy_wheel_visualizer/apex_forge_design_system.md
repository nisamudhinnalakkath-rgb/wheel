---
name: "Apex Forge Wheels — Motorsport Dark"
description: "Matte obsidian black, carbon dark gray, and aggressive crimson red design system for Apex Forge Wheels responsive web app."
---

## Overview

Apex Forge Wheels pairs matte obsidian black (`#08080A`) and carbon dark gray (`#121216`) surfaces with elevated `#19191F` studio cards, `#2A2A35` hairline borders, and aggressive crimson red (`#E50914`) interactive highlights.

## Colors

```yaml
colors:
  primary: "#E50914"
  on-primary: "#FFFFFF"
  primary-container: "#930007"
  on-primary-container: "#FFDAD5"
  crimson-glow: "#FF5447"
  surface: "#08080A"
  on-surface: "#FFFFFF"
  surface-container-low: "#121216"
  surface-container: "#19191F"
  surface-container-high: "#22222A"
  on-surface-variant: "#A1A1AA"
  metallic-highlight: "#D4D4D8"
  outline: "#2A2A35"
  outline-variant: "#3F3F4E"
  success: "#22C55E"
  on-success: "#000000"
  warning: "#FACC15"
  on-warning: "#000000"
```

## Typography

Bold geometric motorsport sans-serif (**Space Grotesk**) for uppercase hero and section titles, paired with **Inter** for clean UI copy and **JetBrains Mono** for tabular specs, offsets, and pricing.

```yaml
typography:
  display-xl:
    fontFamily: "Space Grotesk"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 60px
    letterSpacing: -1px
  display-xl-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 21px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.4px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
```

## Layout & Spacing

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

Stepped obsidian-to-carbon surfaces with `#2A2A35` borders, glassmorphic overlays, and `0 0 24px rgba(229, 9, 20, 0.45)` crimson glow on primary CTAs and active selections.

## Shapes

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

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

Direct, motorsport-grade technical precision with tabular numerals for all offsets, PCDs, weights, and pricing.
