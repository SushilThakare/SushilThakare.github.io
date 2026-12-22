# HANDOFF

**Phase 2 complete — monochrome foundation + Kulas hero on the Night Index base. Next: Phase 3 (Selected work + case-study alignment).**

## Do not revisit
- Replacement world: redesign Sushil's portfolio to match **kulasd.site** look/feel/IA (monochrome editorial, oversized type, rotating discipline headline, ridge-line canvas hero, work/experience/stack/contact, case-study + role routes).
- **Night Index code (`49e5f62`) is the real portfolio base** — the old cyan `frontend` site is retired (`frontend` stays at `7e1083d` for reference only). Do not rebuild on the old code.
- Stack: React 19 + TypeScript + Vite + Tailwind v4 + `react-router-dom` (`BrowserRouter`) + framer-motion sparingly; Host Grotesk Variable + IBM Plex Mono.
- Content truth locked to `PRODUCT.md` / existing `src/data` — no invented facts.
- Strictly monochrome: no second accent hue (lime `#b7e36b` removed; status dots/confirmation are ivory); colour only on project imagery hover/focus. No Geist / Inter.
- Kulas header + hero layout: oversized two-line name, rotating discipline headline, ridge-line canvas, centered nav, availability label right.

## Current state (Phase 2)
- Commits on `portfolio2.0`: Phase 1 = `4c62dd5` (Night Index `49e5f62` + continuity docs), Phase 2 = `feat(phase-2): kulas foundation and hero` (tag `phase-2`). Pushed to `origin/portfolio2.0`; tags `phase-1` / `phase-2` moved to the new commits.
- Foundation (`src/index.css`): colour tokens renamed to `--color-*` (`--color-canvas` #070707, `--color-ink`, `--color-ink-muted` 7.79:1, `--color-ink-dim` 5.68:1, etc.); `--color-status: #f4f4f2`; no `--color-base`. Fonts self-hosted in `public/fonts/` (Host Grotesk Variable latin + latin-ext, IBM Plex Mono 400/500, OFL licenses) with `@font-face` in CSS, preloads in `index.html`, and `@fontsource*` deps removed.
- Header (`src/components/layout/Header.tsx`): brand left, centered nav `Work · Experience · Stack · Contact` with scroll-spy (`useActiveSection`) and underline hover/active, availability status right (off-white dot + "Available for work"); two-row layout at `<= 860px`; 44px targets. On `/work/:slug`, `Work` stays active.
- Hero (`src/components/sections/Hero.tsx`): Kulas-style — oversized two-line name, rotating discipline line ("Backend engineer building reliable APIs." ⇄ "Full-stack engineer building thoughtful products.", 3.6s crossfade in a stacked grid, `sr-only` static summary, reduced-motion pins first line), "I'm Sushil…" positioning line, "See the work" + GitHub pills, bottom-right "Open to internships / Let's talk" circle mailto link, full-bleed `RidgeLineCanvas` behind.
- `RidgeLineCanvas`: DPR capped at 2, `ResizeObserver`, `IntersectionObserver` + tab-visibility pause, pointer + scroll drift; reduced-motion static frame (verified pixel-identical across frames).
- Footer (`src/components/layout/Footer.tsx`): `© {year} Sushil Thakare` left, `Back to top` right; "Built with…" credit removed.
- Kept Night Index sections below the hero (`AboutStatement`, `SelectedWork`, `NowSection`, `StackSection`, `ContactSection`), the four `/work/:slug` case studies, NotFound, guide rails, page-title hook. Deleted unused `ContourCanvas`; hero no longer uses `SplitRise`.
- `DESIGN.md` rewritten to the monochrome/Kulas spec (updated frontmatter tokens, hero/header/footer components, canvas motion). `.impeccable/` untracked and ignored.
- Verified: `npm run build` + `npm run lint` pass; 1440/768/390 no horizontal overflow and hero fits `100svh`; nav no wrap/collision; fonts loaded 200 from `/fonts/`; 2px ink `:focus-visible` ring on skip link/header; reduced motion static canvas + pinned line; DPR 3 emulation → canvas 2880px at 1440 CSS (cap 2); case-study route renders with header/Work active/footer. QA captures in `docs/qa/phase2-*.png`.
- Known gap: header `Experience` points to `/#experience`, which has no section yet (scroll-spy ignores missing sections; clicking it on home is a no-op). Resolve in Phase 4 by adding the Experience section + `id="experience"`.

## Next — Phase 3 (Selected work + case studies)
- Align the work index with `docs/reference/kulas-work.png`: "Selected work" heading + hover hint, full-width featured card then grid, grayscale→colour on hover/focus-within only, real imagery/plates.
- Bring `/work/:slug` closer to `docs/reference/kulas-case-study.png` while keeping real evidence (problem / architecture / hard problems / outcome / stack / links), per-route meta, 1440/768/390 QA, build + lint pass.
- Full deliverables/acceptance in `docs/PHASES.md`.

## Needed from Sushil (do not invent)
- Confirm the 4 Night Index project entries (years, outcomes, links, screenshots) are accurate and current; verify the existing stats "2+ years of building" and "10+ projects shipped".
- Confirm header availability wording: "Available for work" (Kulas wording) vs profile status "Open to internships".
- Real experience / education / open-source / awards facts for Experience + `/experience/:slug`.
- Live URLs for projects.
- Final résumé URL.
- Please run the user-invoked skills **`review-animations`** and **`learn-taste`** and share corrections for `DESIGN.md`.

## Next step
Execute Phase 3 per `docs/PHASES.md` on `portfolio2.0`; use `docs/reference/kulas-work.png` and `docs/reference/kulas-case-study.png` for mood/IA only. Local backup branches `backup/kulas-phase2-old-base` (`1a9949f`) and `archive/night-index-2026-12-22` remain local-only reference; `frontend` stays at `7e1083d`.
