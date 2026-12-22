# Sushil Thakare — Portfolio

An editorial engineer portfolio for **Sushil Thakare**, a third-year Computer Science student and software engineer looking for software engineering internships. Built around the **Night Index** direction: warm-black ground, warm-ivory Host Grotesk display type, IBM Plex Mono annotations, fixed guide rails, and real project evidence.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home — hero, about statement, selected work, right now, stack, contact |
| `/work/repotriage` | RepoTriage case study (2026) |
| `/work/stayify` | Stayify case study (2026) |
| `/work/restful-content-platform` | RESTful Content Platform case study (2026) |
| `/work/coreflux` | CoreFlux case study (2024, authored typographic cover, no repo link) |
| `*` | Not-found page with links back to home and work |

## Run locally

```bash
npm install
npm run dev       # Vite dev server
npm run build     # TypeScript check + production build
npm run preview   # Serve the production build
npm run lint      # ESLint
```

## Stack

- React 19 + TypeScript + Vite 8
- Tailwind CSS v4 (`@import "tailwindcss"`) with the Night Index design system in `src/index.css`
- React Router 7 (`BrowserRouter`)
- Framer Motion for character reveals and hero/statement entrance
- Self-hosted Host Grotesk Variable + IBM Plex Mono via `@fontsource`
- `simple-icons` brand glyphs + `lucide-react` interface icons

## Structure

```text
src/
  App.tsx                 Router, ScrollManager, guide rails, skip link
  index.css               Design system, layout, responsive and motion rules
  data/
    profile.ts            Identity, copy, stats, right-now rows, stack groups
    projects.ts           Project copy, case-study content, links, covers
    brandIcons.ts         Generated brand glyph paths (simple-icons)
  pages/                  Home, CaseStudy, NotFound
  components/
    layout/               Header, ContactSection, Footer
    sections/             Hero, AboutStatement, SelectedWork, NowSection, StackSection
    visuals/              ContourCanvas, DotLatticeCanvas, PlateCover
    motion/SplitRise.tsx  Per-character entrance primitive
    ProjectCover.tsx      Image or plate cover selector
```

## Content notes

- Project order and claims follow the approved portfolio truth: RepoTriage (2026, GitHub link only), Stayify (2026, verified Express/EJS/MongoDB/Passport stack), RESTful Content Platform (2026), CoreFlux (2024, case study only — no public repo link).
- The dead `read.cv` resume link from the incumbent build was intentionally omitted.
- Contact destinations: email (`sushil.thakare.work@gmail.com`), GitHub, and LinkedIn. The header availability pill and contact section link to the same destinations on every page.
- All project screenshots are real captures of Sushil's apps; see [ASSETS.md](./ASSETS.md) for provenance.

## Design system

Durable visual decisions, tokens, components, and rules live in [DESIGN.md](./DESIGN.md). Project truth lives in [PRODUCT.md](./PRODUCT.md); the machine-readable sidecar is at `.impeccable/design.json`.

## Accessibility and motion

- Semantic landmarks (`header`, `main`, `footer`), one `h1` per page, labelled sections, and a skip link that moves focus to `#main`.
- Visible `:focus-visible` rings on all interactive controls; compact header/footer links carry expanded hit areas of at least 44px without changing their visual size.
- Copy-email action announces success via `aria-live` and falls back to `execCommand("copy")` if the Clipboard API is unavailable.
- `prefers-reduced-motion: reduce` removes reveal travel/blur/scale transitions, renders the statement immediately, and makes scrolling instant.
- Display typography caps rem minimums with viewport units so 200% text scaling wraps or scales without clipping at 320px and 390px.
