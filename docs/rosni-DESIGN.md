---
version: alpha
name: "Cropin AgTech Light"
description: "Cropin's design system pairs a deep agricultural green (#134300) with a vivid cyan-blue (#12a5da) and a fresh leaf-green (#79c25c) to signal agri-tech authority. The layout uses full-bleed photographic heroes with semi-transparent overlay cards, a white sticky header, and a consistent card grid with soft diffuse shadows. Typography is exclusively Roboto, scaling from 16px body to 60px display, with weight 500–700 for headings. CTAs use fully-rounded pill buttons in cyan-blue. The overall tone is confident, data-forward, and nature-grounded."
colors:
  pure-white: "#ffffff"
  sky-tint: "#e4f8ff"
  cyan-blue: "#12a5da"
  deep-forest-green: "#134300"
  muted-gray: "#69727d"
  near-black: "#000000"
  leaf-green: "#79c25c"
  light-gray: "#efefef"
typography:
  display-xl:
    fontFamily: "Roboto"
    fontSize: "60px"
    fontWeight: "600"
    lineHeight: "60px"
  display-l:
    fontFamily: "Roboto"
    fontSize: "54px"
    fontWeight: "700"
    lineHeight: "67.5px"
  display-m:
    fontFamily: "Roboto"
    fontSize: "54px"
    fontWeight: "500"
    lineHeight: "67.5px"
  heading-1:
    fontFamily: "Roboto"
    fontSize: "40px"
    fontWeight: "600"
    lineHeight: "50px"
  heading-2:
    fontFamily: "Roboto"
    fontSize: "36px"
    fontWeight: "500"
    lineHeight: "48.6px"
  heading-3:
    fontFamily: "Roboto"
    fontSize: "20px"
    fontWeight: "500"
    lineHeight: "27px"
  body:
    fontFamily: "Roboto"
    fontSize: "16px"
    fontWeight: "400"
    lineHeight: "24px"
  body-small:
    fontFamily: "Roboto"
    fontSize: "15px"
    fontWeight: "400"
    lineHeight: "15px"
  caption:
    fontFamily: "Roboto"
    fontSize: "13.6px"
    fontWeight: "400"
    lineHeight: "17px"
  body-large:
    fontFamily: "Roboto"
    fontSize: "18px"
    fontWeight: "400"
    lineHeight: "24.3px"
rounded:
  radius-sm: "4px"
  radius-md: "8px"
  radius-card: "12px"
  radius-lg: "20px"
  radius-pill: "50px"
  radius-full: "100px"
spacing:
  space-1: "5px"
  space-2: "8px"
  space-3: "10px"
  space-4: "12px"
  space-5: "14px"
  space-6: "15px"
  space-7: "16px"
  space-8: "20px"
  space-9: "25px"
  space-10: "30px"
  space-11: "40px"
  space-12: "50px"
  space-13: "60px"
  space-14: "80px"
  space-15: "100px"
  space-16: "130px"
---

## Overview

Cropin's design system pairs a deep agricultural green (#134300) with a vivid cyan-blue (#12a5da) and a fresh leaf-green (#79c25c) to signal agri-tech authority. The layout uses full-bleed photographic heroes with semi-transparent overlay cards, a white sticky header, and a consistent card grid with soft diffuse shadows. Typography is exclusively Roboto, scaling from 16px body to 60px display, with weight 500–700 for headings. CTAs use fully-rounded pill buttons in cyan-blue. The overall tone is confident, data-forward, and nature-grounded.

**Signature traits:**
- Single-family weight hierarchy: Builds hierarchy from Roboto across 4 weights rather than multiple families.
- Soft, rounded geometry: Generous corner rounding up to 100px.
- Layered elevation: Depth comes from 5 validated shadow tokens.

## Colors

The palette uses 8 validated color tokens across 1 theme profile. Semantic roles stay attached to observed usage so generation agents can choose accents without inventing new color meaning.

**Semantic naming:**
- **action-text** maps to `cyan-blue`: Role "text" is grounded by usage context "Primary CTA buttons, links, active states, hover backgrounds on form submit".
- **action-border** maps to `leaf-green`: Role "border" is grounded by usage context "Form submit button background, active border color, brand accent on icons and highlights".
- **surface-text** maps to `deep-forest-green`: Role "text" is grounded by usage context "Footer background, dark section backgrounds, deep brand color".
- **action-background** maps to `pure-white`: Role "background" is grounded by usage context "Page background, card surfaces, header background, button text".

### Text Scale
- **Cyan Blue** (#12a5da): Primary CTA buttons, links, active states, hover backgrounds on form submit. Role: text. {authored: rgb(18, 165, 218), space: rgb}
- **Deep Forest Green** (#134300): Footer background, dark section backgrounds, deep brand color. Role: text. {authored: rgb(19, 67, 0), space: rgb}
- **Muted Gray** (#69727d): Secondary body text, captions, footer secondary text. Role: text. {authored: rgb(105, 114, 125), space: rgb}
- **Near Black** (#000000): Primary body text, headings, nav links. Role: text. {authored: rgb(0, 0, 0), space: rgb}

### Interactive
- **Leaf Green** (#79c25c): Form submit button background, active border color, brand accent on icons and highlights. Role: border. {authored: rgb(121, 194, 92), space: rgb}
- **Light Gray** (#efefef): Dividers, progress bar borders, subtle separators. Role: border. {authored: rgb(239, 239, 239), space: rgb}

### Surface & Shadows
- **Pure White** (#ffffff): Page background, card surfaces, header background, button text. Role: background. {authored: rgb(255, 255, 255), space: rgb, alpha: 0.38}
- **Sky Tint** (#e4f8ff): Light tinted section backgrounds, feature highlight panels. Role: background. {authored: rgb(228, 248, 255), space: rgb}

## Typography

Typography uses Roboto across extracted hierarchy roles. Keep hierarchy mapped to these token rows before adding decorative type styles.

Uses Roboto throughout for a uniform feel. Weight range spans semi-bold, bold, medium, regular. Sizes range from 13.6px to 60px.

### Font Roles
- **Headline Font**: Roboto
- **Body Font**: Roboto

### Type Scale Evidence
| Role | Font | Size | Weight | Line Height | Letter Spacing | Stack / Features | Notes |
|------|------|------|--------|-------------|----------------|------------------|-------|
| Hero display headline, largest page title | Roboto | 60px | 600 | 60px | normal | Roboto, sans-serif | Extracted token |
| Hero headline variant, section hero text | Roboto | 54px | 700 | 67.5px | normal | Roboto, sans-serif | Extracted token |
| Hero sub-headline, large section title | Roboto | 54px | 500 | 67.5px | normal | Roboto, sans-serif | Extracted token |
| Section headings, major content titles | Roboto | 40px | 600 | 50px | normal | Roboto, sans-serif | Extracted token |
| Sub-section headings | Roboto | 36px | 500 | 48.6px | normal | Roboto, sans-serif | Extracted token |
| Card titles, feature headings, callout labels | Roboto | 20px | 500 | 27px | normal | Roboto, sans-serif | Extracted token |
| Primary body copy, paragraph text | Roboto | 16px | 400 | 24px | normal | Roboto, sans-serif | Extracted token |
| Button labels, small UI text | Roboto | 15px | 400 | 15px | normal | Roboto, sans-serif | Extracted token |
| Captions, metadata, fine print | Roboto | 13.6px | 400 | 17px | normal | Roboto, sans-serif | Extracted token |
| Lead paragraphs, hero sub-copy | Roboto | 18px | 400 | 24.3px | normal | Roboto, sans-serif | Extracted token |

## Layout

Responsive system uses 3 breakpoint tier(s): mobile, tablet, desktop.

This system uses a 5px base grid with scale values 5, 8, 10, 12, 14, 15, 16, 20, 25, 30, 40, 50, 60, 80, 100, 130.

### Responsive Strategy
- **mobile (320-1499px)**: Constrain layout for small viewports and prioritize vertical stacking.
- **tablet (768-1366px)**: Increase spacing and column structure for medium-width viewports.
- **desktop (1024-99999px)**: Expand layout density and horizontal composition for wide viewports.

### Spacing System
| Token | Value | Px | Notes |
|------|-------|----|-------|
| space-1 | 5px | 5 | Extracted spacing token |
| space-2 | 8px | 8 | Extracted spacing token |
| space-3 | 10px | 10 | Extracted spacing token |
| space-4 | 12px | 12 | Extracted spacing token |
| space-5 | 14px | 14 | Extracted spacing token |
| space-6 | 15px | 15 | Extracted spacing token |
| space-7 | 16px | 16 | Extracted spacing token |
| space-8 | 20px | 20 | Extracted spacing token |
| space-9 | 25px | 25 | Extracted spacing token |
| space-10 | 30px | 30 | Extracted spacing token |
| space-11 | 40px | 40 | Extracted spacing token |
| space-12 | 50px | 50 | Extracted spacing token |
| space-13 | 60px | 60 | Extracted spacing token |
| space-14 | 80px | 80 | Extracted spacing token |
| space-15 | 100px | 100 | Extracted spacing token |
| space-16 | 130px | 130 | Extracted spacing token |

## Elevation & Depth

Keep depth flat unless validated shadow or interaction evidence appears in the extraction payload. Do not invent shadows beyond this evidence boundary.

### Shadow Evidence
| Shadow Token | Layers | Details |
|--------------|--------|---------|
| shadow-card | 1 | 0px 0px 20px 0px rgba(0, 0, 0, 0.06) |
| shadow-card-hover | 1 | 0px 6px 20.8px 0px rgba(0, 0, 0, 0.08) |
| shadow-subtle | 1 | 0px 1px 2px 0px rgba(0, 0, 0, 0.05) |
| shadow-overlay | 1 | 0px 0px 15px 0px rgba(0, 0, 0, 0.15) |
| shadow-lifted | 1 | 0px 5px 15px 0px rgba(0, 0, 0, 0.15) |

### Interaction Signals
| Theme | Signal | Evidence |
|-------|--------|----------|
| Light | outline-color | rgb(0, 0, 0) ; rgb(255, 255, 255) ; rgb(18, 165, 218) |
| Light | outline-width | 3px ; 0px |
| Light | outline-offset | 0px |
| Light | transform | matrix(1, 0, 0, 1, 0, 0) ; matrix(1, 0, 0, 1, 0, -25.5) ; matrix(1, 0, 0, 1, 2539, 1424.23) |

## Shapes

Shape language maps directly to rounded tokens. Keep component corners consistent with the role mapping below before introducing bespoke geometry.

### Radius Roles
| Token | Value | Px | Role Mapping |
|------|-------|----|--------------|
| radius-sm | 4px | 4 | Subtle corner |
| radius-md | 8px | 8 | Control corner |
| radius-card | 12px | 12 | Control corner |
| radius-lg | 20px | 20 | Card corner |
| radius-pill | 50px | 50 | Large surface corner |
| radius-full | 100px | 100 | Large surface corner |

### Geometry Evidence
| Radius Token | Shape | Units |
|--------------|-------|-------|
| radius-sm | 4px | px |
| radius-md | 8px | px |
| radius-card | 12px | px |
| radius-lg | 20px | px |
| radius-pill | 50px | px |
| radius-full | 100px | px |

## Components

(none detected)

## Do's and Don'ts

Guardrails protect Single-family weight hierarchy, Soft, rounded geometry, Layered elevation without adding unsupported visual claims.

| Do | Don't |
|----|---------|
| Do maintain consistent spacing using the base grid | Don't make unsupported claims about absent visual features |
| Do maintain WCAG AA contrast ratios (4.5:1 for normal text) | Don't mix rounded and sharp corners in the same view |
| Do use the primary color only for the single most important action per screen |  |
| Do verify evidence before writing new design-system guidance |  |

## Responsive Evidence

### Breakpoints
| Name | Width | Key Changes |
|------|-------|-------------|
| Mobile | <= 200px | only screen and (max-width: 200px) |
| Mobile | <= 420px | (max-width: 420px) |
| Mobile | <= 440px | (max-width: 440px) |
| Mobile | <= 479px | (max-width: 479px) |
| Mobile | <= 500px | (max-width: 500px) |
| Mobile | <= 525px | (max-width: 525px) |
| Mobile | <= 544px | (max-width: 544px) |
| Mobile | <= 600px | (max-width: 600px) |
| Mobile | <= 700px | only screen and (max-width: 700px) |
| Mobile | <= 750px | only screen and (max-width: 750px) |
| Mobile | <= 767px | (max-width: 767px) |
| Breakpoint 12 | <= 768px | (max-width: 768px) |
| Breakpoint 13 | <= 782px | only screen and (max-width: 782px) |
| Breakpoint 14 | <= 900px | only screen and (max-width: 900px) |
| Breakpoint 15 | <= 921px | (max-width: 921px) |
| Breakpoint 16 | <= 921.9px | (max-width: 921.9px) |
| Breakpoint 17 | <= 991px | (max-width: 991px) |
| Breakpoint 18 | <= 992px | (max-width: 992px) |
| Breakpoint 19 | <= 1024px | (max-width: 1024px) |
| Breakpoint 20 | <= 1150px | (max-width: 1150px) |

## Agent Prompt Guide

### Example Component Prompts
- Create button component using validated primary color role and spacing tokens.
- Create card component with mapped radius role and evidence-backed elevation.
- Create form input component using inferred typography hierarchy and border roles.

### Iteration Guide
1. Start with extracted palette and typography roles only.
2. Map spacing and radius directly from token tables before visual polish.
3. Apply component patterns one section at a time and compare against source intent.
4. Keep elevation claims tied to explicit evidence in output.
5. Iterate with smallest diffs and re-check section hierarchy after each change.
