# Rosni Component Library & Design Token Integration

This directory hosts the reusable 2D UI primitives, global section layouts, and interactive visuals for the **Rosni B2B Corporate Website** (rosni.in).

## Directory Structure

- `ui/`: Standard 2D UI primitives built to match Cropin design system shapes and actions (Button, Card, Input, Tabs, Accordion, Dialog, Badge, AnimatedCounter).
- `sections/`: Shared global layouts (Header, Footer).
- `visuals/`: Interactive 2D SVG/Canvas visuals (HeroVisual, ParticleField, AnimatedLineChart, ScrollReveal).

---

## Modifying Design Tokens

All core design variables are configured in two central files:

1. **CSS Custom Properties**: Located in [src/index.css](file:///d:/rosni-demo/src/index.css) under the `:root` pseudo-class.
   Update these hex values to change the color profile of the website globally:
   - `--color-cyan-blue`: Primary CTA links and button backgrounds.
   - `--color-leaf-green`: Secondary brand highlight, border accents, and positive progress charts.
   - `--color-deep-forest-green`: Dark backgrounds (such as the Footer and impact stats strips).
   - `--color-sky-tint`: Very light tint panels.

2. **Tailwind Configurations**: Located in [tailwind.config.js](file:///d:/rosni-demo/tailwind.config.js).
   This extends standard utility classes to utilize the CSS custom properties, including the 5px spacing grid (e.g. `p-space-8`, `gap-space-4`), border radius rules (e.g. `rounded-card`), and shadows (e.g. `shadow-card`, `shadow-overlay`).

---

## Where to Drop Real Copy & Imagery

- **Home Page**: Edit [src/pages/Home.tsx](file:///d:/rosni-demo/src/pages/Home.tsx)
  - Replace stats in the `stats` array (farmers reached, tons handled, prediction accuracy).
  - Update logos in the scrolling marquee (`logos` array).
  - Add real product details in the Product Suites `Tabs` block.
  
- **About Page**: Edit [src/pages/About.tsx](file:///d:/rosni-demo/src/pages/About.tsx)
  - Update values descriptions in the `values` array.
  - Modify timeline items in the `milestones` array.
  - Swap out leadership names, roles, bios, and avatars in the `leadership` array.

- **Solutions Page**: Edit [src/pages/Solutions.tsx](file:///d:/rosni-demo/src/pages/Solutions.tsx)
  - Edit features, mock metrics, and FAQs under `pillars` for *Farm Intelligence*, *Agri Marketplace*, and *Farmer Advisory*.

- **Impact & ESG Page**: Edit [src/pages/Impact.tsx](file:///d:/rosni-demo/src/pages/Impact.tsx)
  - Adjust target stats (water savings, pesticide reductions, soil organic carbon gains) and sustainability narrative text.
  - Customize Recharts data values in the `<AnimatedLineChart />` component [src/components/visuals/AnimatedLineChart.tsx](file:///d:/rosni-demo/src/components/visuals/AnimatedLineChart.tsx).

- **Careers Page**: Edit [src/pages/Careers.tsx](file:///d:/rosni-demo/src/pages/Careers.tsx)
  - Update culture descriptions.
  - Modify or append job openings to the `openings` array.

- **Newsroom Page**: Edit [src/pages/News.tsx](file:///d:/rosni-demo/src/pages/News.tsx)
  - Modify the press release cards by updating items inside the `articles` array.

- **Contact Consultation**: Form submissions are handled in [src/pages/Contact.tsx](file:///d:/rosni-demo/src/pages/Contact.tsx) under `onSubmit`. Hook this method up to your email server or CRM API endpoint (e.g., Salesforce or HubSpot).
