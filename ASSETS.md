# Asset Provenance

Every visual asset shipped by this portfolio and where it came from.

## Project screenshots (`src/assets/projects/`)

All six WebP files are real screenshots of Sushil Thakare's own projects, captured from the running local builds and resized for responsive delivery. No generative imagery, stock photography, or third-party mockups are used. Each raster's origin is also embedded in an adjacent `.webp.json` sidecar written with `impeccable embed-prompt`.

| File | Dimensions | Origin | Form |
| --- | --- | --- | --- |
| `repotriage-1600.webp`, `repotriage-800.webp` | 1600×1000, 800×500 | RepoTriage running locally at `localhost:3000` — repository input, Analyze button, previous runs | Real UI screenshot, resized to WebP |
| `stayify-1600.webp`, `stayify-800.webp` | 1600×1000, 800×500 | Stayify running locally at `localhost:8080/listings` — listings grid, header, stay cards | Real UI screenshot, resized to WebP |
| `restful-1600.webp`, `restful-800.webp` | 1600×1000, 800×500 | RESTful Content Platform running locally at `localhost:3000/posts` — feed, example posts, edit/delete controls | Real UI screenshot, resized to WebP |

CoreFlux has no public build or screenshot; its cover is an authored CSS plate (`src/components/visuals/PlateCover.tsx`), not a raster.

## Authored vector and procedural visuals

- **Hero contour field** — `src/components/visuals/ContourCanvas.tsx`: original procedural canvas line art (layered sine contours), drawn at runtime; no external source image.
- **Contact dot lattice** — `src/components/visuals/DotLatticeCanvas.tsx`: original procedural canvas dot field with subtle pointer proximity response; no external source image.
- **CoreFlux typographic plate** — `src/components/visuals/PlateCover.tsx` and `.plate*` rules in `src/index.css`: authored radial contour rings, container-relative wordmark, and mono labels; no raster.
- **Favicon** — `public/favicon.svg`: authored `S` monogram on a rounded `#070707` tile.

## Icons

- **Technology brand glyphs** — `src/data/brandIcons.ts`: generated from `simple-icons` v16 (package content CC0; brand marks remain the property of their respective owners: React, TypeScript, Next.js, Tailwind CSS, Vite, Framer, HTML5, CSS3, Node.js, Express, Passport, LangChain, Prisma, EJS, Drizzle, Hono, PostgreSQL, MongoDB, Docker, Google Cloud, Nginx, Git, GitHub, Vercel, Redis). Rendered monochrome in ivory; original brand colours are not displayed.
- **Interface icons** — `lucide-react` (ISC License): arrows, copy, check, and navigation glyphs.

## Typography

Self-hosted through `@fontsource` packages, so no runtime font CDN requests are made:

- **Host Grotesk Variable** — `@fontsource-variable/host-grotesk` (weight 300–800, latin/latin-ext). SIL Open Font License 1.1.
- **IBM Plex Mono** — `@fontsource/ibm-plex-mono` (weights 400 and 500, latin subset). SIL Open Font License 1.1.

## Removed incumbent assets

The rebuild removed the previous placeholder imagery and unused files: `src/assets/hero.png`, `src/assets/projects/styify.png`, `src/assets/react.svg`, `src/assets/vite.svg`, and `public/icons.svg`. None are referenced by the shipping app.
