# Mignonia

Single-page research and engineering presence for **Mignonia** — applied AI research & systems.

## Stack

- Next.js 16 (App Router, static export via `output: "export"`)
- React 19 + TypeScript
- Tailwind CSS 3.4
- Self-hosted Satoshi variable font (`app/fonts/Satoshi-Variable.woff2`)
- Inline SVG brand marks and icons (no icon library)

## Development

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
```

The static site is written to `out/`. Deploy that directory to any static host
(Cloudflare Pages, Netlify, Vercel, S3, nginx). No server runtime is required.

To preview the exported build locally:

```bash
npm start
```

## GitHub Pages

The site is published to the **`gh-pages`** branch and served at
**mignonia.com**. Source lives on `main`; `npm run deploy` builds the static
export and force-pushes `out/` to `gh-pages`.

Repository: [herambpatilofficial/mignonia](https://github.com/herambpatilofficial/mignonia)

### Deploying changes

```bash
npm run deploy
```

This copies `public/CNAME` and `public/.nojekyll` into the branch, then updates
GitHub Pages. No local build artifacts are committed to `main`.

### One-time Pages setup

1. In the repository, open **Settings → Pages** and set **Source** to
   **Deploy from a branch** → `gh-pages` → `/ (root)`.
2. Set the custom domain to `mignonia.com` (already present via
   `public/CNAME`).
3. After DNS resolves and GitHub issues the certificate, enable
   **Enforce HTTPS**.
4. If GitHub asks you to verify the domain, add the displayed
   `_github-pages-challenge-herambpatilofficial` **TXT** record.

### DNS records

At the DNS provider for `mignonia.com` (currently GoDaddy), replace the parked
apex A records with GitHub Pages:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `herambpatilofficial.github.io` |

Do not change MX, SPF, DKIM, or other email-related records. Existing GoDaddy
parking A records or forwarding rules must be removed so only the four Pages A
records remain. Propagation is usually minutes, but can take up to 24–48 hours.

The `.nojekyll` file in `public/` prevents GitHub Pages from applying Jekyll
processing to the exported Next.js output.

## Structure

```
app/
  layout.tsx        metadata, local font, theme bootstrap
  page.tsx          page composition + Organization JSON-LD
  globals.css       design tokens, base styles, component styles
  robots.ts         static robots.txt
  sitemap.ts        static sitemap.xml
components/
  BrandMark.tsx     outlined wordmark, rounded-square icon, bare glyph
  Header.tsx
  Hero.tsx
  SignalFigure.tsx  bespoke signal-extraction diagram (inline SVG)
  Thesis.tsx
  Domains.tsx
  Approach.tsx
  Contact.tsx
  Footer.tsx
  CopyEmail.tsx     clipboard micro-interaction
  ThemeToggle.tsx   persisted light/dark theme
  Reveal.tsx        viewport reveals with reduced-motion support
public/
  favicon.svg
  apple-touch-icon.png
  icon-192.png
  icon-512.png
  og.png            1200x630 social card
  site.webmanifest
  CNAME             GitHub Pages custom domain
  .nojekyll         disable Jekyll on GitHub Pages
  Satoshi-FFL.txt   font license
scripts/
  deploy-pages.mjs  build output -> gh-pages branch
```

## Design notes

- Palette and typography tokens live at the top of `app/globals.css`.
- Light mode is the default. The footer toggle persists to `localStorage` and
  applies before paint through a small head script, so there is no theme flash.
- The wordmark is outlined SVG rather than live text to eliminate font-load
  reflow. Body and headline copy use the self-hosted variable font with a
  metric-adjusted fallback.
- Motion is limited to short opacity/translate reveals and hover transitions.
  Everything collapses under `prefers-reduced-motion: reduce`.
- Social links in the footer are placeholders and should be pointed at the
  official accounts before launch.

## Brand assets

Source assets were taken from the supplied Mignonia logo set and Satoshi
distribution. The favicon, PNG launcher icons, and OG card in `public/` were
derived from those files.
