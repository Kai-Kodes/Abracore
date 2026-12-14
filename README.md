# ABRACORE GLOBAL PRIVATE LIMITED

Official corporate engineering and industrial solutions website for **ABRACORE GLOBAL PRIVATE LIMITED** (`https://kai-kodes.github.io/Abracore/`).

Designed for procurement leaders, plant engineers, EPC contractors, and PSU stakeholders across heavy industry, the site pairs high-contrast editorial typography with 2D architectural vector schematics, interactive solution tooling, and restrained GSAP ScrollTrigger choreography.

## Live Deployment

- **GitHub Pages:** https://kai-kodes.github.io/Abracore/
- **Repository:** https://github.com/Kai-Kodes/Abracore

## Key Architectural Modules

- **`src/components/VerticalsSection.tsx`**: Asymmetric desktop sticky split-screen showcase for the four business verticals (HSE & Safety Consulting, Engineering & EPC Solutions, Safety Technology & Digitalisation, and Industrial Products & Technology Representation). Features tabular numeric indexing (`01` through `04`), a ScrollTrigger-driven brushed gold vertical progress rail, `clip-path: inset(...)` visual wipes, and stacked responsive cards on mobile via `src/hooks/useMediaQuery.ts`.
- **`src/components/FacilityBlueprint.tsx`**: Custom orthographic SVG industrial process plant schematic rendered in `1.5px` Navy (`#0F233C`) and Gold (`#C89D3C`) vector lines with animated circuit signal pulses and four interactive zones (Process & Containment Perimeter, Structural & Piping Infrastructure, Aerial & Control Telemetry Network, and Gas & Fire Detection Manifold) that update an adjacent specification panel and pre-fill the inquiry form.
- **`src/components/SolutionConfigurator.tsx`**: Three-step interactive engagement configurator (Sector selection across 9 industrial domains, Operational Priority multi-select, and Facility Scale) that synthesizes a Recommended Engagement Blueprint with matched Abracore verticals and applicable standards (OISD, DGFASLI, PESO, ISO 45001, Process Safety Management), wiring directly into `#contact`.
- **`src/components/GlobalCorridorMap.tsx` & `src/components/PartnershipsSection.tsx`**: Lightweight SVG dot-matrix world map on `#0F233C` Navy with interactive technology corridor hubs (Europe / DACH, North America, East Asia, Middle East), quadratic Bezier flow arcs terminating in India, and synced transfer-focus cards.
- **`src/components/IndustryIcons.tsx` & `src/components/IndustriesSection.tsx`**: Bespoke `1.5px`-stroke architectural SVG icons tailored to each of the 9 target industrial sectors with CSS stroke-draw hover feedback.
- **`src/components/ContactAndFooter.tsx`**: Validated enterprise inquiry form accepting pre-filled scope payloads (`InquiryPrefill`) from both the Facility Blueprint and the Solution Configurator, paired with corporate contact details and legal documentation modals.
- **`src/data/abracoreContent.ts`**: Single structured source of truth for corporate copy, vertical deliverables, industry metadata, methodology steps, corridor coordinates, and asset path resolution (`import.meta.env.BASE_URL`).

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 6
- **Styling & Typography:** Tailwind CSS v4 (`@tailwindcss/vite`), Plus Jakarta Sans (`@fontsource/plus-jakarta-sans`), IBM Plex Sans (`@fontsource/ibm-plex-sans`), and Lucide icons (`lucide-react`)
- **Motion & Smooth Scrolling:** GSAP + ScrollTrigger (`gsap`) paired with Lenis (`lenis`) and reduced-motion guards (`src/utils/motion.ts`)
- **CI/CD:** Automated build and deployment via `.github/workflows/deploy.yml` to GitHub Pages

## Design System

- **Navy Blue:** `#0F233C` (primary dark anchor sections, footer) and `#173152` (elevated dark cards)
- **Brushed Gold:** `#C89D3C` (hover `#B0862B` with metallic diagonal `.btn-gold-sheen` hover sweep, structural accents, active progress indicators, and SVG vector highlights)
- **Off-White & Surface:** `#FAF8F5` (primary editorial background), `#FFFFFF` (elevated light cards), and `#E5E2DC` (hairline borders)
- **Off-Black & Charcoal:** `#181A1F` (primary headings) and `#3A3F4B` (body text on light surfaces)

## Local Development & Build

```bash
# Install dependencies
npm ci

# Start local development server (base path: /)
npm run dev

# Type-check and build production bundle
npm run build

# Build with GitHub Pages base path (/Abracore/)
GITHUB_ACTIONS=true npm run build

# Preview production build locally
npm run preview
```
