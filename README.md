# BharatDocSeva — MVP v1

Browser-based PDF compression for Indian government and job portal uploads.
All compression happens client-side — files never leave the user's device.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
# → http://localhost:5173

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Testing

```bash
# Run the full test suite
npm test

# Run with coverage report
npm run test:coverage
```

Tests live in `tests/` and cover: scanned PDFs, image-heavy PDFs, government forms,
resumes, corrupted PDFs, password-protected PDFs, progress callbacks, and all 4 presets.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + Vite 5 |
| Language | TypeScript (strict) |
| Styling | TailwindCSS 3 + Inter font |
| Animation | Framer Motion |
| Icons | lucide-react |
| PDF processing | pdf-lib (metadata cleanup) + PDF.js (render) |
| Testing | Vitest + jsdom |

---

## Project Structure

```
pdf-compress-web/
├── index.html                  # Entry HTML — SEO + security headers
├── vite.config.ts              # Build config — code splitting
├── vercel.json                 # Vercel deployment + headers
├── tailwind.config.ts
├── .github/
│   └── workflows/
│       └── ci.yml              # GitHub Actions — lint, test, build
├── public/
│   ├── bg.png                  # Background image
│   ├── favicon.svg
│   ├── _headers                # Cloudflare Pages security headers
│   └── _redirects              # Cloudflare Pages SPA routing
├── tests/
│   ├── setup.ts                # jsdom + pdfjs mocks
│   ├── compression.test.ts     # 13 automated tests
│   └── fixtures/               # PDF test files (generated)
└── src/
    ├── main.tsx                # App entry + ErrorBoundary
    ├── App.tsx                 # Root layout
    ├── index.css               # Tailwind base
    ├── types/
    │   └── index.ts            # Shared TypeScript types
    ├── lib/
    │   ├── compression.ts      # Core two-pass compression engine
    │   └── utils.ts            # Formatters, download helper
    ├── hooks/
    │   └── useCompressor.ts    # File state management
    └── components/
        ├── ErrorBoundary.tsx   # Top-level error boundary
        ├── Header.tsx          # Sticky header + dark mode
        ├── UploadZone.tsx      # Drag-and-drop upload
        ├── PresetCards.tsx     # Govt / Passport / Resume / Custom
        ├── CompressionPanel.tsx # Per-file progress + download
        ├── TrustSection.tsx    # Trust badges
        ├── HowItWorks.tsx      # 3-step explainer
        └── Footer.tsx
```

---

## Compression Engine

Two-pass pipeline (`src/lib/compression.ts`):

**Pass 1 — pdf-lib cleanup** (fast, ~1 s)
- Strips XMP/Photoshop metadata blobs
- Recompresses content streams with Flate
- Works well on text-heavy PDFs

**Pass 2 — PDF.js render → JPEG → pdf-lib reassembly** (thorough)
- Renders every page at the target DPI via `<canvas>`
- Encodes each page as JPEG at the preset quality
- Rebuilds the PDF from scratch
- Effective on scanned or image-heavy PDFs

The smaller of the two passes is returned. If neither beats the original, the original is returned unchanged. Password-protected PDFs are rejected early with a clear error message.

### Presets

| Preset | Target | JPEG quality | Use case |
|---|---|---|---|
| Govt Portal | 200 KB | 55% | EPFO, GST, NPS, job portals |
| Passport Upload | 300 KB | 65% | Passport, Aadhaar workflows |
| Resume Upload | 500 KB | 78% | Job applications — preserves text quality |
| Custom | slider | slider | Full control |

---

## Deployment

### GitHub Actions (CI)

Every push to `main` or `develop` automatically runs:

1. `npx tsc --noEmit` — TypeScript type-check
2. `npm test` — full Vitest suite
3. `npm run build` — production build
4. Uploads `dist/` as a build artifact (retained 7 days)

The workflow file is at `.github/workflows/ci.yml`. No secrets or environment variables are required — the app is fully static with no backend.

---

### Vercel

**Option A — CLI**

```bash
npm install -g vercel
vercel          # first deploy (follow prompts)
vercel --prod   # subsequent production deploys
```

**Option B — GitHub integration (recommended)**

1. Push your repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Framework: **Other** (Vite handles its own build)
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click **Deploy**

`vercel.json` is already configured with:
- All security headers (CSP, HSTS, X-Frame-Options, etc.)
- Long-term cache for `/assets/*` and `/bg.png`
- SPA rewrite (`/*` → `/index.html`)

---

### Cloudflare Pages

**Option A — CLI**

```bash
npm run build
npx wrangler pages deploy dist --project-name bharatdocseva
```

**Option B — Dashboard**

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com) → Pages → Create a project
2. Connect your GitHub repo
3. Build command: `npm run build`
4. Build output directory: `dist`
5. Click **Save and Deploy**

`public/_headers` and `public/_redirects` are already in place and will be picked up automatically by Cloudflare Pages for security headers and SPA routing.

---

## Security

| Control | Implementation |
|---|---|
| No server uploads | 100% browser-side processing |
| Content-Security-Policy | Set via server headers (Vercel + Cloudflare configs) |
| HSTS | `max-age=63072000; includeSubDomains; preload` |
| X-Frame-Options | `DENY` — prevents clickjacking |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Permissions-Policy | Camera, mic, geolocation blocked |
| Source maps | Disabled in production |
| npm audit | 0 vulnerabilities |
| Licenses | MIT / ISC / Apache-2.0 — all permissive, commercial-safe |

---

## Performance

- Code-split chunks: `react`, `pdfjs`, `pdflib`, `motion`
- PDF.js worker resolved at build time via `new URL(...)` — version-safe, no CDN dependency
- Lazy-imported inside `compressPDF()` — only loads when the user compresses
- Background image served with `Cache-Control: immutable`
- No analytics, no trackers, no third-party requests except Google Fonts

---

## Future Roadmap

- Merge multiple PDFs
- PWA / offline support
- SEO landing pages per use case (under 200 KB, passport upload, etc.)
- Optional server-side fallback for very large files

---

## License

