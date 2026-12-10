# Spec: `polaroid-tool` — photo → polaroid renderer

Status: ready for implementation
Owner: av mishra (AV-01)
Target: standalone repo `AV-01/polaroid-tool`, deployed to `https://av-01.github.io/polaroid-tool/`
Reference implementation / source of truth: `AV-01/AV-01.github.io` (the personal site; cited below as *the site*)

---

## 1. What this is

A small, client-only web tool that turns any photo (phone or camera) into the site's polaroid card:

- upload / drag-drop / paste photos
- pan + zoom to frame the shot
- live preview of the exact polaroid (real frame art, date stamp, shadow)
- download the finished polaroid PNG (or JPEG), or just the cropped photo
- batch mode with a zip download

No backend, no uploads, no accounts, no storage. Photos never leave the browser.

### Non-goals

- No RAW support (Canon `.cr2` / `.cr3`). Show a clear error.
- No photo editing beyond crop/zoom/rotate-90.
- No stickers, no text notes, no Firestore, no sharing links.
- No server-side rendering concerns beyond SvelteKit static prerender.
- No custom domain; no replacing the site's apex page.

---

## 2. Deployment constraints (read first)

GitHub Pages has exactly one user site per account, served from the `<user>.github.io` repo. That repo is already the personal site, so this tool **cannot** take `https://av-01.github.io/`. It must deploy as a **project page**:

- repo: `AV-01/polaroid-tool` (public — Pages on the free tier requires a public repo)
- URL: `https://av-01.github.io/polaroid-tool/`
- SvelteKit must build with `base: '/polaroid-tool'`; every asset URL in Svelte components must use `{base}` from `$app/paths`.

Publish via **GitHub Actions** (recommended) using `actions/upload-pages-artifact` + `actions/deploy-pages`. In repo Settings → Pages → *Build and deployment* → Source: **GitHub Actions**. Do not add a `CNAME`.

The personal site may link to the tool from its `/misc` page — that is a separate edit, not part of this repo.

---

## 3. Stack

Match the site's stack so the code and style transfer cleanly:

- SvelteKit 2 + Svelte 5, Vite 6
- Tailwind 3 (copy `tailwind.config.js` font families)
- `@sveltejs/adapter-static`
- Optional runtime deps (dynamic import only): `jszip` (batch zip), `heic2any` (HEIC decode)
- No Firebase, no mdsvex, no analytics

`package.json` scripts:

```json
{
  "scripts": {
    "dev": "vite dev",
    "build": "vite build",
    "preview": "vite preview",
    "check": "svelte-kit sync && svelte-check --tsconfig ./jsconfig.json"
  }
}
```

`svelte.config.js`:

```js
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default {
  preprocess: [vitePreprocess()],
  kit: {
    adapter: adapter({ fallback: '404.html', strict: false }),
    paths: { base: '/polaroid-tool' },
    prerender: { entries: ['*'] }
  }
};
```

`.github/workflows/deploy.yml` (push to `main`):

```yaml
name: deploy
on:
  push: { branches: [main] }
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: build }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: github-pages
    steps:
      - uses: actions/deploy-pages@v4
```

Local dev URL is `http://localhost:5173/polaroid-tool/` (the base applies in dev too). Preview of a production build: `npm run build && npm run preview` → `http://localhost:4173/polaroid-tool/`.

---

## 4. Assets copied from the site (handoff list)

| Asset | Source path in the site | Destination | Notes |
|---|---|---|---|
| Polaroid frame art | `static/images/polaroid.png` | `static/images/polaroid.png` | 657×794 RGBA. Do not modify. Art credited to Kyle He; keep the credit line. |
| Date font | `static/fonts/Helvetica_LT_Std_Condensed.woff2` | `static/fonts/Helvetica_LT_Std_Condensed.woff2` | Used only for the printed date. |
| Theme tokens | `src/app.css` (`:root`, `:root[data-theme="dark"]`) | `src/app.css` | Copy the variables verbatim. |
| Theme switch | `src/lib/components/ThemeToggle.svelte` | same path | Copy as-is, adjust import paths. |
| Theme pre-paint script | `src/app.html` inline `<script>` | `src/app.html` | Prevents a light flash before hydration. |
| Polaroid geometry | `src/lib/components/notes/PolaroidCard.svelte` | — | Source of truth for percentages, see §6. |
| Date format | `src/routes/notes/+page.svelte` (`todayString`) | — | `'12/05/2026'` style. |
| Button look | `src/routes/notes/+page.svelte` (`action-button` classes) | — | 3px border, `rounded-xl`, lowercase. |

Fonts for UI text come from Google Fonts, same link as the site's `app.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300..800&family=Host+Grotesk:ital,wght@0,300..800;1,300..800&display=swap" rel="stylesheet">
```

Because the app lives under a sub-path, register the Helvetica font in `src/app.html` (CSS `url('/fonts/...')` would break):

```html
<style>
  @font-face {
    font-family: "HelveticaCondensed";
    src: url("%sveltekit.assets%/fonts/Helvetica_LT_Std_Condensed.woff2") format("woff2");
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
</style>
```

---

## 5. UX

```mermaid
flowchart LR
  A[empty state / drop zone] -->|file added| B[decoding]
  B -->|ok| C[ready: live preview]
  B -->|bad file| E[error state for that file]
  C -->|drag / wheel / pinch| C
  C -->|download| D[PNG / JPEG saved]
  C -->|add more| F[batch filmstrip]
  F -->|download all| G[.zip saved]
```

### 5.1 States

- **empty** — drop zone visible, preview placeholder shows a grey polaroid silhouette with the caption "no photo yet".
- **decoding** — per-file spinner in the filmstrip, preview placeholder, controls disabled.
- **ready** — polaroid preview live; controls enabled.
- **error (per file)** — red status text under the filmstrip; the file stays listed so it can be removed.
- **processing batch** — progress text "processing 2 / 5", download-all disabled.

### 5.2 Interactions

- Drop zone: click, keyboard (Enter/Space), drag-over highlight, paste from clipboard (`paste` event on `window`).
- Drag inside the preview pans the photo; wheel zooms (clamped, `preventDefault` only inside the preview); two-finger pinch zooms on touch; double-click resets.
- Arrow keys pan by 2% of the aperture; `+` / `-` zoom; `r` rotates 90°.
- "reset" = cover fit, zoom 1, offsets 0, rotation 0.
- Every control is a real `<button>`; labels are lowercase.

---

## 6. Polaroid rendering spec (the important part)

### 6.1 Geometry

The frame art is `657 × 794` px. All coordinates below are in *base units*; the exported image is `657·s × 794·s` for scale `s ∈ {1, 2, 3}` (default 2).

| Item | Value |
|---|---|
| Canvas | 657 × 794 |
| Aperture (photo window) | x = 48.02, y = 48.04, w = 560.93, h = 577.00 — i.e. insets left/right 7.31%, top 6.05%, bottom 21.28% |
| Aperture ratio | 560.93 : 577.00 ≈ 0.972 : 1 |
| Aperture corner radius | 0.6% of width = 3.94 (site: `rounded-[0.6cqi]`) |
| Inner background (behind photo, visible only on load) | `#e8e4db` |
| Frame overlay | full canvas `static/images/polaroid.png`, drawn last, alpha preserved |
| Frame shadow | **preview only**: CSS `filter: drop-shadow(0 4px 6px rgba(0,0,0,0.2))` — never baked into the export |

The aperture rect is the source of truth; the frame PNG is drawn on top, exactly like the site's `PolaroidCard`, so the result is identical by construction.

### 6.2 Date stamp

- Right offset 12.43% of width (≈ 81.7 base px), bottom offset 24.19% of height (≈ 192.1 base px) — this places it over the bottom-right of the *photo*, not on the white strip, matching the site.
- Font: `HelveticaCondensed`, fallback `system-ui, sans-serif`; size 4.4% of width ≈ 28.9 base px (site: `text-[4.4cqi]`).
- Letter spacing 0.08em; fill `#F6F4C5`; outline `#000` at 0.08% of width ≈ 0.53 base px; site also uses 0.04% shadow offsets — approximate by stroking with `lineJoin: 'round'` and a 0.5px outer shadow if needed.
- Text: `new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' })` → `12/05/2026`. Editable in the UI; toggle "print date".
- Wait for the font before the first draw: `await document.fonts.load('400 28.9px HelveticaCondensed')` (or `document.fonts.ready`).

### 6.3 Renderer contract

One function used by **both** preview and export, so they cannot diverge:

```ts
const BASE_W = 657, BASE_H = 794;
const APERTURE = { x: 0.0731 * BASE_W, y: 0.0605 * BASE_H, w: 0.8538 * BASE_W, h: 0.7267 * BASE_H };
const APERTURE_RADIUS = 0.006 * BASE_W;

type Crop = { zoom: number; offsetX: number; offsetY: number; rotation: 0 | 90 | 180 | 270 };

interface RenderOpts {
  scale: number;        // 1 | 2 | 3 (export), or cssWidth/BASE_W * devicePixelRatio (preview)
  showFrame: boolean;   // false → photo only (aperture crop, no frame, no date)
  date: string | null;  // null → no date
}

function renderPolaroid(
  ctx: CanvasRenderingContext2D,
  photo: ImageBitmap,
  crop: Crop,
  opts: RenderOpts,
) { /* see below */ }
```

Algorithm:

1. `canvas.width = round(BASE_W * scale)`, `canvas.height = round(BASE_H * scale)`; `ctx.setTransform(scale, 0, 0, scale, 0, 0)`.
2. `ctx.clearRect(0, 0, BASE_W, BASE_H)`.
3. Save + clip to the aperture rounded rect; fill `#e8e4db`.
4. Draw the photo, cover-fitted into the aperture:
   - `s = max(APERTURE.w / photo.width, APERTURE.h / photo.height) * crop.zoom`
   - rotate around the aperture centre by `crop.rotation`
   - `ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'`
   - clamp `crop.offsetX/Y` so the image always covers the aperture (no gaps), accounting for rotation by using the rotated bounding box.
5. Restore.
6. If `showFrame`: `ctx.drawImage(frameBitmap, 0, 0, BASE_W, BASE_H)`.
7. If `date` and `showFrame`: draw the date (right/bottom anchored as in §6.2).

Preview rules:

- The preview `<canvas>` gets CSS size `width: 100%; max-width: min(520px, 55vh * 657/794)`, `aspect-ratio: 657 / 794`.
- Backing store = CSS size × `devicePixelRatio`, clamped to `scale ≤ 3`, re-rendered on `ResizeObserver`.
- Redraw inside `requestAnimationFrame`; drag state is a plain object, no Svelte reactivity in the hot path.
- No blur, no CSS filters on the photo itself — the CNV output is the preview.

Export rules:

- Render into an offscreen canvas at `scale = 1 | 2 | 3` (selector labels "1× 657px", "2× 1314px", "3× 1971px").
- PNG: `canvas.toBlob(cb, 'image/png')` — preserves the frame's transparent rounded corners.
- JPEG: fill `#fff` under the frame first (JPEG has no alpha), quality 0.92.
- Filename `polaroid-YYYYMMDD-HHmmss.png` (local time, zero-padded).
- Photo-only export: canvas sized `round(APERTURE.w * s) × round(APERTURE.h * s)`; `showFrame: false`, no date.

---

## 7. Image pipeline

### 7.1 Decode

1. Validate `file.type` against `image/jpeg, image/png, image/webp, image/avif, image/gif`. Accept `.heic/.heif` only through the optional `heic2any` path (§7.5).
2. Prefer `await createImageBitmap(file, { imageOrientation: 'from-image' })`; fall back to `new Image()` + object URL + `await img.decode()`.
3. Downscale the working bitmap so the long edge ≤ 4096 px (canvas limits on iOS; also keeps zoom drags fast). Keep the original `File` in state so the export can use a higher-res decode if needed — but never exceed 4096 either.
4. Revoke every object URL after decode; keep one decoded bitmap for the selected item, release others.

### 7.2 Errors

Per-file, non-fatal, announced via `aria-live="polite"`:

- `couldn't read that file` — decode failure / unsupported type
- `raw files aren't supported — export a jpeg from your camera or lightroom` — for `.cr2/.cr3/.nef/.arw/.dng/.raf`
- `heic needs converting first` — when `heic2any` is absent or fails; add "or export as jpeg from photos"
- `file is too big (max 30mb)` — reject before decoding; limit batch to 20 files

### 7.3 Crop math

- Cover fit default (`zoom = 1`), zoom range `1 … 4`.
- Rotations are quarter turns only; recompute the cover scale from the rotated bitmap dimensions.
- Offset clamp: `maxOffset = (scaledBitmap - aperture) / 2` per axis, after rotation.

### 7.4 Concurrency

Decode one file at a time; batch export sequentially, `await` each file, update progress text. No `Promise.all` over 20 large decodes.

### 7.5 HEIC (v1.1, feature-flagged)

Lazy `await import('heic2any')` on the first `.heic/.heif` upload; convert to JPEG blob, then continue as normal. If the import or conversion fails, show the error copy above. Keep the bundle free of heic2any for JPEG-only users.

---

## 8. Layout & visual style

Match the site exactly: lowercase everything (`body { text-transform: lowercase }`), display/sans font pairing, warm neumorphic tokens, dashed separators, 3px-border buttons.

### 8.1 Tokens (copy verbatim from the site's `src/app.css`)

Light: `--page-bg #fff`, `--surface #f5f5f4`, `--surface-hover #e7e5e4`, `--foreground #1c1917`, `--muted #625d58`, `--border #d6d3d1`, `--link #c2410c`, `--link-hover #9a3412`, `--focus #ea580c`, `--danger #b91c1c`, `--success #166534`.

Dark (`:root[data-theme="dark"]`): `--page-bg #191a1c`, `--surface #242529`, `--surface-hover #303237`, `--foreground #efede8`, `--muted #b8b3aa`, `--border #45474d`, `--link #fdba74`, `--link-hover #fed7aa`, `--focus #fb923c`, `--danger #ffa5a5`, `--success #a2dfae`.

Behavioural rules from the site:

- `html[data-theme]` set by an inline pre-paint script (localStorage `theme`, else `prefers-color-scheme`); `data-theme-ready` added on mount to enable 180 ms background/colour transitions.
- Theme toggle follows the system when no local preference exists, syncs across tabs via the `storage` event.
- `:focus-visible { outline: 2px solid var(--focus); outline-offset: 3px; }`
- `@media (prefers-reduced-motion: reduce)` disables transitions/animations.

### 8.2 Page shell

```
max-width 1100px, padding 1rem, padding-bottom 4rem
header: "polaroid tool" (font-display, 3xl, semibold)
        right: "← av mishra" link (link-highlight) + ThemeToggle
        tagline: "turn any photo into a polaroid" (muted, base)
hr: border-top dashed var(--border), margins 1.5rem
footer: "made by av mishra · frame art from kyle he" (sm, muted)
```

### 8.3 Wireframe

```
┌───────────────────────────────────────────────────────────────┐
│ polaroid tool                          ← av mishra   [theme]  │
│ turn any photo into a polaroid                                │
│ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─  │
│ ┌───────────────────────────────┐  ┌────────────────────────┐ │
│ │  drop zone / preview panel    │  │  add photos            │ │
│ │                               │  │  ─ ─ ─ ─ ─ ─ ─ ─ ─     │ │
│ │        ┌───────────┐          │  │  [▣][▣][▣]   +        │ │
│ │        │           │          │  │  ─ ─ ─ ─ ─ ─ ─ ─ ─     │ │
│ │        │  polaroid │          │  │  crop                  │ │
│ │        │  preview  │          │  │  [rotate] [reset]      │ │
│ │        └───────────┘          │  │  zoom  ──●────         │ │
│ │                               │  │  ─ ─ ─ ─ ─ ─ ─ ─ ─     │ │
│ │  drop a photo here, or click   │  │  size  [1×][2×][3×]   │ │
│ │  to choose · jpeg png webp    │  │  format [png][jpg]     │ │
│ │                               │  │  [x] print date 12/05/26│ │
│ │                               │  │  [download polaroid]   │ │
│ │                               │  │  [download photo only] │ │
│ └───────────────────────────────┘  └────────────────────────┘ │
│ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─  │
│ filmstrip: [thumb][thumb][thumb]        [download all (.zip)] │
└───────────────────────────────────────────────────────────────┘
```

CSS grid: `grid-template-columns: minmax(0, 1.4fr) minmax(280px, 0.6fr)`, gap 1.5rem. Stack under 800 px with the preview first, controls second, filmstrip third.

### 8.4 Components & states

- **Drop zone** (only when no file): `border: 2px dashed var(--border)`, `rounded-2xl`, `background: var(--surface)`, min-height 360 px, centred text, muted hint. Dragover: `border-color: var(--focus)`, `background: var(--surface-hover)`.
- **Preview panel**: `background: var(--surface)`, `border: 1px solid var(--border)`, `rounded-2xl`, padding 1.5rem. Polaroid centred with the site's shadow; date printed live.
- **Buttons**: `border: 3px solid currentColor`, `rounded-xl`, `padding: .7rem .9rem .5rem`, `font-size: 1.6rem` (desktop) / 1.05rem (≤ 480 px), lowercase, `background: transparent`; hover `background: var(--surface-hover)`; active `translateY(1px)`; disabled `opacity: .5; cursor: default`. Primary (download) uses `var(--link)` for border/text.
- **Segmented selectors** (size/format): same border look, thinner (2px); the selected chip gets `background: var(--surface-hover)` and bold.
- **Filmstrip**: thumbnails 64×64, `object-cover`, `rounded-lg`, 1px border; selected thumb gets a 2px `var(--focus)` ring; 16 px remove button top-right. Hidden when only one file.
- **Status line**: `aria-live="polite"`, `font-sans text-sm`, `var(--muted)`; errors use `var(--danger)`.

### 8.5 Preview quality bar (acceptance)

- Preview and export are pixel-identical modulo scale: same renderer, same clip, same overlay, same date.
- The frame's transparent rounded corners show the panel background through them in preview; exported PNG keeps alpha (JPEG gets `#fff`).
- Date text is crisp at DPR ≥ 2; no wrapping; numeric only, never lowercased.
- No layout shift when a file is added (preview box has a fixed aspect ratio).
- Dark mode: preview panel, buttons, filmstrip and focus rings all remain legible; the polaroid itself never changes colour (it carries `color-scheme: light`).
- 390 px wide: preview fits, controls stack, no horizontal scroll.

---

## 9. Accessibility

- Drop zone is a `<label for>` bound to a visually hidden `<input type="file" multiple accept="image/*">`; Enter/Space opens it.
- Canvas: `role="img"`, `aria-label="preview of <filename>, framed as a polaroid"`.
- Status/error text in an `aria-live="polite"` region.
- Theme switch: `role="switch"`, `aria-checked`, `aria-label="dark mode"` (copy the site component).
- Keyboard: arrows pan, `+`/`-` zoom, `r` rotate, `d` download, `Escape` clears selection.
- Reduced motion respected; no autoplay/animation on the frame.

---

## 10. Performance

- Object URLs revoked; bitmaps closed (`bitmap.close()`) when replaced.
- One decoded full-size bitmap at a time; preview draws from the working bitmap.
- Thumbnails: 64 px dataURL generated once per file.
- ZIP created lazily via dynamic `import('jszip')` on first "download all".
- No external requests besides Google Fonts and (optionally) the heic wasm.

---

## 11. Acceptance tests

| # | Test | Expected |
|---|---|---|
| 1 | Upload a phone JPEG with EXIF orientation 6 | Upright, cover-fit, no gaps |
| 2 | Upload a 4032×3024 portrait photo | Preview smooth; pan/zoom clamped |
| 3 | Export polaroid PNG at 2× | 1314×1588, alpha corners, frame identical to `polaroid.png` |
| 4 | Export photo-only at 2× | 1122×1154 (round(560.93·2) × round(577·2)) |
| 5 | Add 3 photos, download all | Zip contains 3 uniquely named PNGs |
| 6 | Reload page | Saved theme applies with no light flash |
| 7 | HEIC upload without heic2any | Clear error message; file not added |
| 8 | RAW upload | Clear error message |
| 9 | Keyboard-only pass | All controls reachable; focus ring visible |
| 10 | 390×844 | Stacked layout, no horizontal scroll, pinch zoom works |
| 11 | Dark/light toggle | Tokens swap, polaroid art unaffected |
| 12 | Preview vs export at 1× | Same pixels (compare via canvas diff, tolerance ≤ 1%) |

Commands: `npm run check`, `npm run build && npm run preview`, then open `http://localhost:4173/polaroid-tool/`.

---

## 12. Out of scope / future

- Standard instant-film preset (1050×1275 @ 300 dpi) — future option, not v1.
- Stickers/notes overlay (the site's `/notes` builder owns that).
- HEIC auto-convert in the default path (see §7.5).
- PWA/offline install.

---

## 13. Definition of done

- [ ] Repo builds with `base: '/polaroid-tool'`; assets resolve under the sub-path
- [ ] GitHub Actions deploy is green; page loads at `https://av-01.github.io/polaroid-tool/`
- [ ] Live preview matches the site's polaroid at 1× (same frame, aperture, date position)
- [ ] Export produces correct PNG/JPEG dimensions and transparency
- [ ] Batch + zip works with progress and per-file errors
- [ ] Dark/light themes, reduced motion, keyboard support per §9
- [ ] Acceptance table §11 passes
