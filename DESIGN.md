---
name: Spider Gym
description: Interval Scoreboard strength and functional performance club pairing a solid signal-orange poster hero with a container-free matte obsidian dark system.
colors:
  obsidian-ground: "#090A0C"
  elevated-surface: "#111317"
  signal-orange: "#D8310D"
  signal-orange-hover: "#B82809"
  ink-primary: "#F5F5F3"
  ink-secondary: "#A1A3A8"
  ink-muted: "#8D919A"
  led-red: "#F44335"
  led-amber: "#F7B016"
  hairline: "rgba(255, 255, 255, 0.12)"
typography:
  poster:
    fontFamily: "'Karantina', sans-serif"
    fontSize: "15rem"
    fontWeight: 700
    lineHeight: 0.8
    letterSpacing: "0.02em"
  display:
    fontFamily: "'Karantina', sans-serif"
    fontSize: "3.5rem"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "0.02em"
  body:
    fontFamily: "'Work Sans', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  mono:
    fontFamily: "'JetBrains Mono', monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.14em"
rounded:
  none: "0px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.signal-orange}"
    textColor: "#FFFFFF"
    rounded: "{rounded.none}"
    padding: "14px 20px"
  button-primary-hover:
    backgroundColor: "{colors.signal-orange-hover}"
  button-hero-cta:
    backgroundColor: "{colors.obsidian-ground}"
    textColor: "#FFFFFF"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  button-outline:
    backgroundColor: "#0C0D10"
    textColor: "#FFFFFF"
    rounded: "{rounded.none}"
    padding: "8px 16px"
---

# Design System: Spider Gym

## Overview

**Creative North Star: "The Interval Scoreboard"**

Spider Gym combines a full-bleed solid signal-orange poster hero with a strict, container-free matte-black training ledger below the fold. Rather than housing workouts and coaches inside rounded card grids, the system borrows the physical precision of stadium shot clocks and EMOM gym timers: sharp rectangular edges (`0px` radius), `1px` structural hairlines, tabular monospace telemetry, and seven-segment LED readouts where unlit ghost segments are drawn as deliberately as lit digits.

Below the solid signal-orange opening band, every surface settles into matte obsidian (`#090A0C`) so the high-resolution transparent athlete cutout and live seven-segment clocks command all visual energy.

**Key Characteristics:**
- Solid `#D8310D` hero canvas layered behind giant condensed poster type (`Karantina`) and a crisp RGBA transparent athlete PNG cutout.
- Zero card containers: sections divide via `1px` hairline rules (`rgba(255, 255, 255, 0.12)`) and column rhythm.
- Custom CSS `clip-path` seven-segment LED numerals with explicit unlit ghost cells (`88:88`) in white, `#F44335` red, and `#F7B016` amber.

## Colors

One matte obsidian neutral ramp anchors the site below a single saturated signal-orange hero field.

### Primary
- **Signal Orange** (`#E83812`): Owns the full-bleed hero background, active timer preset selection, primary form submit button, and active training block top border.

### Secondary
- **LED Red** (`#F44335`): Used for odd-indexed timetable block clocks (`06:00`, `12:15`, `19:00`), stopped scoreboard clock digits, and form validation alerts.
- **LED Amber** (`#F7B016`): Used for active running timer digits, even-indexed timetable blocks (`09:30`, `17:30`), hover highlights on timetable titles, and focus-visible rings.

### Neutral
- **Obsidian Ground** (`#090A0C`): Primary page background, top navigation bar, and hero CTA fill.
- **Elevated Surface** (`#111317`): Subtle input background and secondary control surface.
- **Primary Ink** (`#F5F5F3`): Headings, primary row labels, and pricing numerals.
- **Secondary Ink** (`#A1A3A8`): Body copy, navigation links, and track descriptions.
- **Muted Ink** (`#6C6F76`): Shift hours, sample-rate notes, and input placeholders.
- **Structural Hairline** (`rgba(255, 255, 255, 0.12)`): Section boundaries, row dividers, and vertical table separators.

### Named Rules
**The Ghost-Cell Rule.** Seven-segment numerals always render unlit `8` background segments at 14% opacity (`rgba(255, 255, 255, 0.14)` or tinted 14% LED) so inactive clock slots carry deliberate physical structure.

**The No-Box Rule.** Never wrap training programs, coaches, or membership tiers in bordered cards or elevated boxes; separate peers strictly with `1px` hairline dividers.

## Typography

**Display & Poster Font:** `Karantina` (self-hosted `.woff2`)
**Body Font:** `Work Sans` (self-hosted variable `.woff2`)
**Mono / Telemetry Font:** `JetBrains Mono` (self-hosted variable `.woff2`)

**Character:** Compressed athletic broadside display lettering paired with utilitarian geometric sans copy and strict `tabular-nums` monospace telemetry.

### Hierarchy
- **Poster Backdrop** (`700`, `clamp(68px, 12vw, 176px)`, `0.82` line-height): Giant `SPIDER GYM` / `EVERY REP COUNTED` lettering positioned at `z-0` behind the transparent athlete PNG cutout.
- **Display** (`700`, `44px–56px`, `0.90–0.96` line-height): Uppercase condensed section titles and hero headline (`PRECISION STRENGTH & CONDITIONING`).
- **Body** (`400`, `14px–15px`, `1.45–1.6` line-height): Concise descriptions capped around `26ch–46ch` measure.
- **Label / Mono** (`400–500`, `11px–13px`, `0.12em–0.18em` tracking): Uppercase navigation, shift windows, and cadence tags with `font-variant-numeric: tabular-nums`.

## Layout

Full-width bands capped at `1440px` (`px-6 lg:px-8`) on a continuous vertical scroll. The first viewport holds the `68px` sticky matte-black navigation bar, the solid `#E83812` hero (`lg:min-h-[530px]`) in a `12`-column split (`3 / 6 / 3`), and the `5`-column `Daily Training Blocks` timetable immediately across the lower seam. Below the fold, sections alternate between `12`-column asymmetric splits (`Live Floor Scoreboard`, `Coaching Floor`, `Membership Ledger + Trial Form`) and `12`-column full-width hairline rows (`Programming Tracks`).

## Elevation & Depth

Flat by default. Depth is achieved purely through z-index layering of the transparent athlete PNG cutout (`z-10`) over the poster backdrop (`z-0`), stark contrast between `#E83812` and `#090A0C`, and `1px` hairline rules. No box shadows, glow blurs, or gradients are used.

## Shapes

Strictly architectural square corners (`0px` border radius) across every button, form input, preset chip, and segment cell.

## Components

### Buttons
- **Shape:** Sharp rectangular corners (`0px`).
- **Primary (`Book a Free Trial` / `Confirm Free Trial`):** Solid `#090A0C` inside the orange hero (`12px 20px` padding) or solid `#E83812` on dark surfaces (`14px 20px` padding), uppercase `12px` text at `0.14em` tracking.
- **Hover / Focus:** Subtle background shift (`#181A20` or `#D12E0B`) and `2px solid #F7B016` focus-visible ring.
- **Outline Navigation CTA:** `#0C0D10` background with `1px solid rgba(255,255,255,0.20)`, transitioning to `rgba(255,255,255,0.50)` border on hover.

### Seven-Segment Display (`SevenSegment`)
- **Geometry:** Pure CSS `clip-path` horizontal and vertical bars inside `0.62em × 1em` digit cells with centered colon dots (`0.24em` wide, `0.24em` gap).
- **States:** Active bars transition in `140ms cubic-bezier(0.22, 1, 0.36, 1)`; colon blinks gently when live timer is active.

### Inputs / Fields
- **Style:** `#111317` background, `1px solid rgba(255, 255, 255, 0.20)` border, `0px` radius, `14px` text.
- **Focus:** Border shifts to `#E83812` paired with `:focus-visible` amber ring.

### Navigation
- Sticky `68px` matte-black bar (`#090A0C/95`) with `SPIDER GYM` left, four centered uppercase text links (`12px`, `0.16em` tracking), outlined CTA right, and collapsible mobile menu toggle below `md`.

## Do's and Don'ts

### Do:
- **Do** keep every hero human portrait as a native RGBA transparent PNG cutout (`public/assets/plates/athlete-cutout.png`) layered over the poster typography.
- **Do** render every clock, metric, and schedule time using `SevenSegment` with explicit unlit ghost segments (`88:88` or `888%`).
- **Do** separate rows, timetable blocks, and membership tiers strictly with `1px` hairlines (`rgba(255,255,255,0.12)`).

### Don't:
- **Don't** wrap training tracks, coaches, or pricing plans in rounded card containers.
- **Don't** add neon CSS `box-shadow` glows, gradient text, or soft radial blobs behind LED numerals.
- **Don't** load external font CDNs; keep all `.woff2` fonts self-hosted under `public/fonts/`.
