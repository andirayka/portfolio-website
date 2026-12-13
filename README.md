# Andi Rayka — Portfolio

A calm, gallery-grade editorial portfolio for `andirayka.netlify.app`, built with Astro in a
zero-runtime-framework architecture: pure `.astro` components, modular CSS custom properties,
inline SVG, and one small vanilla TypeScript script for the phone emulator. Fonts are
self-hosted through Astro's built-in Fonts API (Google provider, `latin` subset only,
optimized fallbacks) — no third-party requests at runtime.

The centrepiece is a stationary, upright smartphone emulator (no 3D tilt) on a sticky desktop
column. Scrolling the four flagship chapters (Hyperscal, ABBA, Songstats, Mabaat) switches the
active app in sync; every app is hands-on:

- **Hyperscal** — online/offline switch; offline submissions land in a visible sync queue that flushes on reconnect.
- **ABBA** — Manual (~7m) vs Auto-Dispatch (~20s) with conflict warning and nearest-cleaner highlight.
- **Songstats** — Before (Legacy) vs After (Optimized) with API deduping and lazy charts (~2s faster).
- **Mabaat** — Cold Fetch vs RTK Cached replay with progressive above-the-fold paint.

The phone also has a terracotta action button (runs the active app's signature demo), a power
button (Always-On lock screen), a Dynamic Island with contextual micro-toasts, and a four-control
dock: Home, Interact, X-Ray (architectural callouts), and Auto-Test (a Maestro-style playback
with a touch indicator and live step checks). An archive ledger below the chapters opens shipped
dossiers in the phone.

## Run locally

Requires Node.js `>=22.23.4` (see `.nvmrc`).

```sh
npm ci
npm run dev
```

## Verify

```sh
npm run check   # astro check — 0 errors, 0 warnings
npm run build   # static output to dist/
npm test        # content/link assertions against dist/
```

## Editing content

- Chapters, archive entries, proof strip, and links: `src/data/content.ts`
- Phone screens markup: `src/components/Phone.astro`
- Emulator behaviour: `src/scripts/emulator.ts`
- Design tokens and layout: `src/styles/global.css`
- Page assembly and metadata: `src/pages/index.astro`

## Deploy

Netlify builds on push (`netlify.toml`: Node 22, `dist/` publish). `public/_headers` sets
immutable caching for `/_astro/*` and basic security headers.

No backend, analytics, trackers, or phone number anywhere on the page.
