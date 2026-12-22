# HANDOFF

**Phase 1 — Night Index base + continuity docs committed; next: Phase 2 (foundation + Kulas hero).**

## Do not revisit
- Replacement world: redesign Sushil's portfolio to match **kulasd.site** look/feel/IA (monochrome editorial, oversized type, ridge-line canvas, work/experience/stack/contact, case-study + role routes).
- **Night Index code (`49e5f62`) is the real portfolio base** — the old cyan `frontend` site is retired (kept at `frontend`/`7e1083d` for reference only). Do not rebuild on the old code.
- Stack: React 19 + TypeScript + Vite + Tailwind v4 + `react-router-dom` (`BrowserRouter`) + framer-motion sparingly; Host Grotesk Variable + IBM Plex Mono.
- Content truth locked to `PRODUCT.md` / existing `src/data` — no invented facts.
- No second accent hue (remove Night Index lime `#b7e36b`); no Geist / Inter.

## Current state (Phase 1)
- `portfolio2.0` = Night Index redesign: Home (`Hero`, `AboutStatement`, `SelectedWork`, `NowSection`, `StackSection`, `ContactSection`, `Footer`) + `/work/:slug` case studies (RepoTriage, Stayify, RESTful Content Platform, CoreFlux) + `*` NotFound. Guide rails, contour canvas, project images, page titles.
- Added continuity docs: `AGENTS.md`, `docs/HANDOFF.md`, `docs/PHASES.md`, `docs/reference/**` (Kulas captures + observations); `.gitignore` ignores agent dirs.
- `DESIGN.md` (Night Index token/typography spec), `PRODUCT.md`, `ASSETS.md`, `README.md` remain from the Night Index commit.
- Old Phase 2 attempt (Kulas hero/foundation built on the old `frontend` code) is parked on local branch `backup/kulas-phase2-old-base` (`1a9949f`) for reference only.
- `npm run build` and `npm run lint` pass on the Night Index base.

## Phase 2 target (Kulas hero on top of Night Index)
- Rename CSS colour tokens to `--color-*` (`--color-canvas` from `--bg`, etc.); no `--color-base`.
- Remove lime accent → monochrome off-white status dot.
- Self-host fonts in `public/fonts/` + preload in `index.html` (drop runtime `@fontsource` imports).
- Header in Kulas style: wordmark left, nav centered (`Work · Experience · Stack · Contact`; `#experience` target arrives in Phase 4), availability right, scroll-spy active state, underline hover, two-row mobile layout.
- Hero in Kulas style: status/availability, oversized two-line name, rotating discipline line ("Backend engineer building reliable APIs." ⇄ "Full-stack engineer building thoughtful products."), "I'm Sushil…" positioning line, "See the work" + GitHub pills, bottom-right talk circle, animated monochrome ridge-line canvas (DPR-capped, offscreen-paused, reduced-motion static).
- Footer basics (© year left, Back to top right).
- Night Index's `ContourCanvas` becomes unused → delete.

## Next phases (summary — full list in docs/PHASES.md)
- **Phase 3:** Align Selected work + case-study routes with Kulas (featured + grid, grayscale→colour on hover/focus-within, typography, per-route meta).
- **Phase 4:** Experience section + `/experience/:slug` (real entries only; graceful empty/education state), align Stack groups and "Say hello." contact to Kulas with copy-email feedback and LinkedIn/GitHub/résumé.
- **Phase 5:** Hardening, QA, cleanup (dead code/assets, README), OG/canonical, deploy.

## Needed from Sushil (do not invent)
- Confirm the 4 Night Index project entries (years, outcomes, links, screenshots) are accurate and current.
- Real experience / education / open-source / awards facts for the Experience section + role routes.
- Live URLs for projects.
- Final résumé URL (and confirm whether `/work/coreflux` etc. should link to repos or live sites).
- Please run the user-invoked skills **`review-animations`** and **`learn-taste`** and share corrections for `DESIGN.md`.

## Next step
Execute Phase 2 per `docs/PHASES.md` on `portfolio2.0`; use `docs/reference/` for Kulas mood/IA only. Checkout concerns: local backup branches `backup/kulas-phase2-old-base` and `archive/night-index-2026-12-22` are not pushed.
