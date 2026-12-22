# Phases

## Phase 1 — Night Index base + continuity docs ✅
- **Goal:** get the real redesigned portfolio (Night Index) onto `portfolio2.0` with the project continuity docs.
- **Deliverables:** Night Index code (Home, 4 `/work/:slug` case studies, 404, project images, Host Grotesk + IBM Plex Mono); `AGENTS.md`, `docs/HANDOFF.md`, `docs/PHASES.md`, `docs/reference/**`; agent-dir `.gitignore` entries.
- **Acceptance:** build + lint pass; `portfolio2.0` local + remote at the new Phase 1 commit; tag moved.
- **Commit/tag:** `chore(phase-1): add continuity docs to Night Index portfolio base` / `phase-1` (`4c62dd5`).

## Phase 2 — Foundation & Kulas hero ✅
- **Goal:** bring the Night Index base onto the Kulas monochrome foundation + hero.
- **Deliverables:** CSS colour tokens renamed `--color-*` (`--color-canvas`, etc.; no `--color-base`); lime accent removed (monochrome, `--color-status: #f4f4f2`); self-hosted/preloaded fonts in `public/fonts/` (OFL licenses included, `@fontsource*` deps removed); Kulas header (wordmark, `Work · Experience · Stack · Contact`, availability, scroll-spy, mobile two-row); Kulas hero (two-line name, rotating "Backend engineer building reliable APIs." / "Full-stack engineer building thoughtful products.", "I'm Sushil…" positioning, "See the work" + GitHub pills, talk circle); animated monochrome ridge-line canvas (DPR-capped at 2, offscreen/tab-hidden paused, reduced-motion static frame); footer basics (`© year` + `Back to top`, credit line removed); `DESIGN.md` updated to final spec.
- **Acceptance:** 1440/768/390 screenshots in `docs/qa/` (`phase2-*.png`), no horizontal overflow, positioning line visible ≥ 4.5:1, build + lint pass, reduced-motion static verified, DPR cap verified.
- **Skills:** `impeccable`, `emil-design-eng`, `animate`, `animation-performance`, `mobile-native`, `fix-layout-shift`.
- **Commit/tag:** `feat(phase-2): kulas foundation and hero` / `phase-2`.

## Phase 3 — Selected work + case-study routes (Kulas alignment) — CURRENT
- **Goal:** align the work index and `/work/:slug` pages with kulasd.site while keeping real project evidence.
- **Deliverables:** "Selected work" heading + hint; full-width featured card + grid; grayscale→colour on hover/focus-within only; real project imagery/placeholders; case-study pages with problem/architecture/hard problems/outcome/stack/links; per-route meta.
- **Acceptance:** all 4 slugs render real content, placeholders hold layout, keyboard focus reveals colour, 1440/768/390 screenshots in `docs/qa/`, build + lint pass.
- **Commit/tag:** `feat(phase-3): selected work and case studies` / `phase-3`.

## Phase 4 — Experience, Stack, Contact
- **Goal:** complete the Kulas single-page IA + role routes.
- **Deliverables:** Experience section (`id="experience"` so the header link activates) + `/experience/:slug` (real entries only; graceful empty/education state); Stack in 3 groups styled to Kulas; "Say hello." with pointer-reactive field (reduced-motion safe), large email, Copy email feedback, LinkedIn/GitHub/résumé; back-to-top.
- **Acceptance:** no invented entries, copy feedback works, reduced-motion static, 1440/768/390 screenshots in `docs/qa/`, build + lint pass.
- **Commit/tag:** `feat(phase-4): experience, stack and contact` / `phase-4`.

## Phase 5 — Hardening, QA, cleanup, deploy
- **Goal:** ship-ready, clean, audited build.
- **Deliverables:** dead code/assets removed (temp canvases/backups; unused deps); README; OG/Twitter/canonical/theme-color; 404 route verified; mobile-native pass; layout-shift pass; break-ui worst-case pass; `impeccable detect --json --changed`; `$impeccable audit` + `$impeccable polish`; final critique score; production build + deploy notes.
- **Acceptance:** clean detect/audit, no dead assets, 404 + meta verified, deploy notes written.
- **Commit/tag:** `feat(phase-5): hardening, QA and deploy` / `phase-5`.

## Master-prompt mapping
`##1–##2` → Phase 2; `##3` → Phase 3; `##4` → Phase 4; `##5` → Phase 5; `##6` → cross-phase content truth & continuity (Phase 1 + every phase).
