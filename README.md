# D-plus Car Care — Static Website

Production-ready static site for D-plus Car Care, Coimbatore. **No build step, no
dependencies, no Node.js.** Every page is plain semantic HTML5 with one shared
stylesheet and one shared script, all paths relative.

Deploys as-is to GitHub Pages, Netlify, Vercel and Cloudflare Pages with no
configuration.

## Structure

```
/
├── index.html                  Home
├── about.html                  About / studio process
├── services.html               Services overview
├── franchise.html              Franchise enquiry
├── contact.html                Contact + booking + map
├── 404.html                    Not-found page
├── services/                   One page per service (7)
│   ├── car-painting.html
│   ├── car-washing.html
│   ├── detailing.html
│   ├── teflon-coating.html
│   ├── alteration-modification.html
│   ├── mechanic-works.html
│   └── accessories.html
├── blog/                       The journal
│   ├── index.html
│   ├── how-often-to-wash-your-car-in-coimbatore.html
│   ├── paint-correction-or-coating.html
│   └── dent-and-scratch-repair-explained.html
├── assets/
│   ├── css/main.css            All styles (no inline CSS anywhere)
│   ├── js/main.js              All behaviour (vanilla, no libraries)
│   ├── images/                 All photography + logo
│   ├── icons/                  PNG favicons + apple touch icon
│   └── fonts/                  See "Fonts" below
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── .nojekyll                   Tells GitHub Pages to serve files as-is
└── README.md
```

## Deploying

### GitHub Pages

1. Create a repository and upload **the contents of this folder** to the repo root
   (not the folder itself).
2. Settings → Pages → Build and deployment → **Deploy from a branch**, branch
   `main`, folder `/ (root)`. `.nojekyll` is already included.
3. Or leave the included workflow at `.github/workflows/deploy.yml` in place and
   choose **GitHub Actions** as the source — it deploys on every push to `main`.

`404.html` is served automatically by GitHub Pages for unknown URLs.

### Netlify / Vercel / Cloudflare Pages

Drag the folder in, or connect the repo. When asked:

- **Build command:** leave empty
- **Output / publish directory:** `/` (the repo root)

All three serve `404.html` for unknown paths automatically.

### Local preview

Every page opens directly in a browser by double-clicking `index.html` — all
paths are relative. To preview over HTTP instead:

```bash
python3 -m http.server 8080   # then open http://localhost:8080
```

## Before you go live — change these

1. **Domain.** Canonical URLs, Open Graph URLs and `sitemap.xml` currently use
   `https://www.dpluscarcare.in`. Find-and-replace that string across all `.html` files,
   `sitemap.xml` and `robots.txt` with your real domain.
   - On a GitHub **project** site the URL is `https://<user>.github.io/<repo>/`.
   - On a custom domain, add a `CNAME` file containing the bare domain.
2. **Contact details.** Phone `+919659788888`, email `info@dplus.co.in` and the
   address appear in every page footer and in the JSON-LD block on `index.html`.
3. **Business hours and geo coordinates** in the JSON-LD on `index.html` are
   approximate — confirm them.

## What runs on the page

`assets/js/main.js` (≈6 KB, no dependencies) handles:

- mobile menu drawer, closing on Escape, link click and resize
- scroll progress bar in the header
- reveal-on-scroll via `IntersectionObserver` (graceful fallback: content shows)
- animated statistics counters
- the before/after image comparison slider
- booking and franchise forms → pre-filled WhatsApp message
- footer copyright year

The services dropdown, FAQ accordions (native `<details>`) and all hover states
are pure CSS and work with JavaScript disabled.

## Fonts

Anton, Barlow and Barlow Condensed load from Google Fonts over `https` with
`preconnect` hints and `display=swap`. They are not redistributed in this
repository — the Google Fonts licence (SIL Open Font License) permits self-hosting
if you prefer: download the families, drop the `.woff2` files into
`assets/fonts/`, add `@font-face` rules at the top of `assets/css/main.css`, and
delete the two `fonts.googleapis.com` `<link>` tags from each page's `<head>`.

## Performance notes

- All images below the fold use `loading="lazy"` and `decoding="async"`; hero
  images use `fetchpriority="high"`.
- Every `<img>` carries `width`/`height` so there is no layout shift.
- One stylesheet and one deferred script per page — no render-blocking JS.
- No libraries, no polyfills, no tracking, no cookies.
- `prefers-reduced-motion` is respected throughout.

## Accessibility

Semantic landmarks (`header`, `nav`, `main`, `article`, `footer`), visible focus
rings, `aria-current` on the active nav item, labelled form fields, alt text on
every meaningful image, and 48 px minimum touch targets.
