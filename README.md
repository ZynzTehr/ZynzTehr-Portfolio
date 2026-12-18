<p align="center">
  <img src="./client/src/assets/header.svg" alt="Jorge Bucio 3D Interactive Developer Portfolio" width="800" />
</p>

<p align="center">
  Orbital Telemetry design system · Three.js Earth · 8 WebGL2 shaders · 27 synced GitHub repositories
</p>

<p align="center">
  <a href="https://work.jorgebucio.com/">
    <img src="https://img.shields.io/badge/Live_Portfolio-work.jorgebucio.com-4474ff?style=for-the-badge&logoColor=white" alt="Live Portfolio" />
  </a>
  <a href="https://github.com/ZynzTehr">
    <img src="https://img.shields.io/badge/GitHub-@ZynzTehr-0a1124?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
</p>

---

## System overview

ZynzTehr Portfolio is a static single-page React 19 and TypeScript application built with Vite+ (`vp`) and Tailwind CSS v4, deployed to `https://work.jorgebucio.com` on Vercel. It synchronizes non-fork public repositories from the `ZynzTehr` GitHub account at build time, pairs every project with dedicated vector artwork (`ProjectArt`) and real `portfolio.webp` application snapshots or silent looping `portfolio.mp4` clips, and presents them across a 3D Three.js orbital carousel and a shader-backed repository index.

Clicking any project card expands its media inline to the left via GSAP FLIP geometry instead of opening a modal overlay. Diagonal concave notches along the top-left and bottom-right edges of the media frame display the project name and tech stack over live video or snapshot imagery, while the right column renders category, language, and date tags above the description, interactive `#topic` filter chips, and deployment links.

### Design tokens and typography

| Token | Value | Role |
| --- | --- | --- |
| `--bg-void` | `#03060f` | Root document canvas |
| `--bg-base` | `#060b19` | Primary page surface |
| `--surface-1` | `#0a1124` | HUD, card chassis, and control pills |
| `--surface-2` | `#0e1730` | Active split-stage surface and concave media notches |
| `--accent-core` | `#0d59ff` | Deep cobalt laser horizon core |
| `--accent-primary` | `#4474ff` | Primary electric sapphire accent and fluid cursor tint |
| `--accent-bright` | `#60a5fa` | Ice-blue focus rings, badges, and ASCII shader highlights |
| `Archivo` | Display font | Hero statements, HUD identity, card titles, and notched titles |
| `Plus Jakarta Sans` | Body font | Descriptions, navigation labels, and action buttons |
| `IBM Plex Mono` | Telemetry font | Tech stack chips, topic tags, repository counters, and dates |

---

## Subdirectories and system boundaries

```text
ZynzTehr-Portfolio/
├── .github/
│   ├── ISSUE_TEMPLATE/                   # Structured bug, enhancement, and agent ticket forms
│   └── workflows/ci.yml                  # Push and PR verification workflow (Oxfmt, Oxlint, tsc, build)
├── AGENTS.md                             # Repository agent configuration and verification pointers
├── docs/agents/                          # GitHub issue tracker, triage labels, and domain doc routing
├── vercel.json                           # Vercel static build and routing config for work.jorgebucio.com
├── client/
│   ├── DESIGN.md                         # Creative direction brief, visual system, and shader rules
│   ├── index.html                        # Entry HTML, canonical metadata, and Google Fonts preconnects
│   ├── vite.config.ts                    # Vite+ (Oxfmt, Oxlint, Rolldown) + Tailwind v4 config
│   ├── scripts/
│   │   ├── sync-repos.js                 # GitHub REST API repository sync -> src/data/projects.json
│   │   ├── generate-art.js               # Idempotent SVG component generator for newly added repos
│   │   └── generate-favicon.js           # Manual Sharp generator for public/assets icons and manifest
│   └── src/
│       ├── components/
│       │   ├── CardMediaPreview.tsx      # Resting SVG or cipher -> hover WebP/MP4 + DecryptReveal
│       │   ├── DevHud.tsx                # Top telemetry bar with BrandMark and identity copy
│       │   ├── Earth3D.tsx               # Three.js globe with Fresnel atmosphere and night lights
│       │   ├── Layout.tsx                # App shell, navigation chrome, and Liquid fluid cursor layer
│       │   ├── ProjectCarousel.tsx       # 3D perspective orbit and category filter tabs
│       │   ├── ProjectStage.tsx          # Inline split-stage view with diagonal top-left/bottom-right notches
│       │   ├── ScrollWidget.tsx          # Scroll progress and archive reset control
│       │   ├── canvasui/                 # 8 standalone WebGL2 shaders + DOM snapshot engine
│       │   ├── fx/                       # Pixel-ripple buttons, living glyph field, and glowing caret
│       │   └── project-arts/             # 27 hand-crafted SVG components + generated/ fallback registry
│       ├── data/
│       │   ├── projects.json             # Synced repository manifest (27 repos)
│       │   └── projects.ts               # Typed schema, category classifier, and date formatter
│       ├── pages/
│       │   ├── Landing.tsx               # GlyphRain prologue with OrbitParticles and ASCII sweeps
│       │   └── Home.tsx                  # Lazy-loaded orbit, ParticleScroll index, Laser horizon, and coda
│       └── styles/
│           ├── index.css                 # Tailwind CSS v4 import and base focus/document rules
│           ├── global.css                # Orbital Telemetry components, 3D orbit, and diagonal notches
│           └── mission.css               # Text glow tiers, pixel-ripple buttons, and prologue framing
└── README.md
```

---

## Interface

### Routes

Uses `HashRouter` at `base: "/"` on `https://work.jorgebucio.com`:

- `/#/` renders `Landing` (`GlyphRain` and `Ripple` backdrop, `OrbitParticles`, three-beat prologue sequence, and `Skip` shortcut while prefetching `Home`).
- `/#/home` renders `Home` (`DevHud`, `ProjectCarousel` or inline `ProjectStage`, click-to-unlock `ParticleScroll` repository index, viewport-bottom `Laser` horizon, and closing coda).
- Any other route renders `NotFound` (the mark's ring widens into an orbit of every system, closest match to the address first). A path that is not a file (`/nope`) gets `dist/404.html`, the same app, with HTTP 404; `main.tsx` turns it into the route `/#/nope`.
- A render error anywhere shows `FaultBoundary`'s static fault sheet (no effects, every system as plain links); a code chunk that fails to load reloads the page once first. `index.html` carries a static sheet for a bundle that never starts and for JavaScript turned off.

### Scripts (`client/package.json`)

| Command | Behavior |
| --- | --- |
| `npm --prefix client run dev` | Starts local Vite+ development server on `http://localhost:5173` |
| `npm --prefix client run sync` | Fetches `ZynzTehr` repos, generates missing SVG art, and formats `projects.json` |
| `npm --prefix client run check` | Runs `vp check` (Oxfmt formatting + type-aware Oxlint across the client sources) |
| `npm --prefix client run build` | Runs `sync` (skipped when `SKIP_REPO_SYNC=1`), `tsc -b`, and `vp build` into `client/dist/`, then copies `index.html` to `404.html` |
| `npm --prefix client run preview` | Serves the production bundle locally on `http://127.0.0.1:4173` |

### Continuous integration and deployment

- **GitHub Actions CI (`.github/workflows/ci.yml`).** Runs on `ubuntu-latest` for every `push` to `main` and every `pull_request` with read-only permissions (`contents: read`), SHA-pinned actions, Node 24, and locked `npm ci`. Executes `npm run check`, `npx tsc -b`, and a hermetic production bundle build (`SKIP_REPO_SYNC=1 npm run build`).
- **Vercel production deployment (`vercel.json`).** Deploys `client/dist` to `https://work.jorgebucio.com` using `npm --prefix client ci` and `npm --prefix client run build`. Vercel answers any path that is not a file with `404.html` and HTTP 404. Routes are in the hash, so there is no catch-all rewrite.

---

## Invariants

1. **Non-destructive SVG generation.** `client/scripts/generate-art.js` parses `ProjectArt.tsx` and never overwrites the 27 hand-crafted SVG artworks; it writes components under `src/components/project-arts/generated/` only for newly discovered repositories without a dedicated case.
2. **Hermetic CI builds.** When `SKIP_REPO_SYNC=1` is set in `.github/workflows/ci.yml`, `client/scripts/sync-repos.js` leaves the committed `client/src/data/projects.json` untouched so formatting, lint, typecheck, and bundle verification are deterministic and offline-safe.
3. **WebGL context ceiling.** Simultaneous connected WebGL/WebGL2 contexts remain within browser limits across every route and interaction (`Liquid`, `Earth3D`, `ParticleScroll`, `Laser`, and either active card hover `DecryptReveal` or `ProjectStage`'s `GlyphRain` + `Asciify`, while transient `AsciiSweep` canvases unmount immediately after each sweep completes).
4. **CORS-clean media textures.** External repository `portfolio.webp` and `portfolio.mp4` assets load from `raw.githubusercontent.com` (`Access-Control-Allow-Origin: *`) or local `client/public/media/<id>/` overrides with `crossOrigin="anonymous"` so `DecryptReveal` and `Asciify` upload frames to WebGL2 textures without tainting 2D snapshot canvases.
5. **Motion and pointer adaptation.** Animations and shaders honor `prefers-reduced-motion: reduce`, and fine-pointer shaders (`Liquid`, `DecryptReveal`, and cursor lens tracking) stand down automatically on coarse touch viewports.
6. **Disjoint diagonal notch geometry.** On both desktop (`16:10`) and mobile (`4:3`) frames, `.notch-top-left` and `.notch-bottom-right` occupy opposite corners while matching `--surface-2` (`#0e1730`) to prevent sub-pixel seams.

---

## Side effects

- **Network reads at sync time.** When `SKIP_REPO_SYNC` is unset, `client/scripts/sync-repos.js` queries `https://api.github.com/users/ZynzTehr/repos?per_page=100&sort=updated`, per-repo commit metadata, and `HEAD` checks on `raw.githubusercontent.com` with `8000ms` to `10000ms` abort timeouts (authenticated via `GITHUB_TOKEN` or `gh auth token` when available). If GitHub is unreachable or rate-limited, `sync-repos.js` logs a warning and preserves the checked-in `client/src/data/projects.json` with local `MEDIA_OVERRIDES` applied.
- **Filesystem writes at sync time.** `npm --prefix client run sync` updates `client/src/data/projects.json` and refreshes `client/src/components/project-arts/generated/`.
- **Runtime media fetches.** Hovering a card or opening `ProjectStage` loads `portfolio.webp` and optional `portfolio.mp4` from `client/public/media/<id>/` when overridden or `https://raw.githubusercontent.com/ZynzTehr/<repo>/<branch>/`.

---

## Verification

Run the full local verification suite from the repository root:

```bash
# 1. Format check, type-aware lint, and TypeScript project references
npm --prefix client run check && npx --prefix client tsc -b client

# 2. Hermetic CI build (matches .github/workflows/ci.yml) and dependency audit
SKIP_REPO_SYNC=1 npm --prefix client run build && npm --prefix client audit
```

Expected output:

- `vp check` reports `0` formatting issues, `0` warnings, and `0` lint or type errors across the client sources.
- `SKIP_REPO_SYNC=1 npm --prefix client run build` exits `0` without modifying tracked files and emits `client/dist/`.
- `npm --prefix client audit` reports `found 0 vulnerabilities`.
