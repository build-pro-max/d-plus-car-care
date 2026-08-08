# D-plus Car Care — Website

Static website for D-plus Car Care, Coimbatore. No build step, no dependencies.

## Files

- `index.html` — the entire site (all pages, routing, styles, logic)
- `support.js` — runtime required by `index.html`
- `uploads/` — all images and the logo

## Run locally

Because the page loads `support.js` and images, serve the folder over HTTP
(opening `index.html` directly via `file://` may block script loading):

```bash
# Python 3
python3 -m http.server 8080
# then open http://localhost:8080
```

Any static server works (`npx serve`, VS Code Live Server, etc.).

## Publish on GitHub Pages

1. Create a repository and push these files to the root of the `main` branch.
2. Repo **Settings → Pages → Source: Deploy from a branch → main / (root)**.
3. The site goes live at `https://<user>.github.io/<repo>/`.

## Routing

Navigation uses hash routes (`#/home`, `#/about`, `#/services`,
`#/services/<slug>`, `#/franchise`, `#/contact`), so GitHub Pages needs no
rewrite rules — deep links work as-is.
