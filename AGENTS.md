# AGENTS.md

## Project
Portfolio for Sushil Thakare (third-year CS student, full-stack/backend-leaning). Rebuild target: **kulasd.site** look/feel/IA — monochrome editorial, oversized type, rotating discipline headline, ridge-line canvas hero, grayscale→colour project grid, per-project `/work/:slug` and per-role `/experience/:slug` pages, "Say hello." contact. The working base is the Night Index redesign (Home, 4 case-study routes, 404); Phases 2–4 bring it in line with kulasd.site.

## Stack
React 19, TypeScript, Vite, Tailwind v4, `react-router-dom` (`BrowserRouter`), framer-motion (use sparingly), lucide-react, simple-icons. Fonts: Host Grotesk Variable + IBM Plex Mono (self-hosted, not Geist/Inter).

## Read order every session
1. AGENTS.md
2. docs/HANDOFF.md
3. docs/PHASES.md
4. DESIGN.md
5. PRODUCT.md
6. `git log --oneline -10`

## Session rules
- Load the `impeccable` skill first; run `.agents/skills/impeccable/scripts/impeccable context` once (base dir fallback: `/Users/sushil/.agents/skills/impeccable`). Read `reference/craft-floor.md` before any UI edit.
- Work only on the phase marked "current" in docs/HANDOFF.md. Locked decisions in DESIGN.md / HANDOFF.md are not reopened without asking.
- Verify UI with the `browser` skill at 1440, 768 and 390 px (screenshots into docs/qa/).
- End every session: rewrite docs/HANDOFF.md, update docs/PHASES.md, run `npm run build` and `npm run lint`, commit `feat(phase-N): …` or `chore(...)`, tag `phase-N`, push `portfolio2.0`.

## Design non-negotiables
- Palette: near-black canvas, off-white ink, grey secondary, hairline rules. NO cyan `#38bdf8`, NO violet/purple gradients, NO second accent hue (no lime `#b7e36b` — status dots are off-white). Colour only appears as hover-colour on project imagery. All readable text ≥ 4.5:1 contrast.
- Type: distinctive display face, NOT Geist and NOT Inter. Every font declared in CSS must be loaded and self-hosted in `public/fonts/`.
- Colour tokens use `--color-*` names (canvas token is `--color-canvas`); never name a colour token `--color-base` (Tailwind compiles `.text-base{color:var(--color-base)}` → invisible text).
- Motion: subtle; `prefers-reduced-motion` static; nothing stays `opacity: 0` in print/static capture.
- Touch targets ≥ 24px (44px preferred); visible `:focus-visible`; real anchors; semantic headings.
- Content truth: never invent employers, dates, awards, metrics, screenshots, live links. Missing content goes into typed `src/data/*.ts` + a "needed from Sushil" list in HANDOFF.md.
- No dead code/assets; no `live-inject` script in committed index.html.

## Skill routing
Use the `skill` tool with these exact ids:
- Always: `impeccable`.
- Building UI/interactions/polish: `emil-design-eng`.
- Motion: `animate` (single motion), `choreograph` (staggered/sequenced), `animation-performance` (frame budget), `interrupt-ui` (interruptible), `gestures` (drag/pointer physics), `remove-animations` (subtract), `find-animation-opportunities` (propose), `animation-vocabulary` (names).
- Quality passes: `fix-layout-shift`, `mobile-native`, `break-ui`, `better-interface` (its `better-*` sub-skills are not installed — pair with `impeccable critique`), `improve-animations`.
- Research: `ui-research` before inventing a hard interaction; `pick-ui-library` before adding a dep.
- USER-INVOKED ONLY (do not auto-load; ask Sushil to run them): `ask-emil`, `learn-taste`, `pick-ui-library`, `prototype`, `review-animations`. At the end of every phase ask Sushil to run `review-animations` and `learn-taste` (turn his corrections into DESIGN.md rules).
- Not relevant to this static site: `neon*`, `ask-sonner` (unless a toast lib is chosen), `write-swift`, `animate-expo`. `apple-design` only as a reference for springs/typography.
- Verification: the harness `browser` skill (or browse tools).
