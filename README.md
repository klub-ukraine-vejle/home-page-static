# Klub Ukraine - React Static Site

React version of the Klub Ukraine website. The markup, stylesheets, fonts, images and scripts are the original ones, so the pages look and behave as before. The build outputs plain static files that can be hosted anywhere.

## How it works

- Every original page (`index.html`, `uk.html`, `da.html`, `uk/node/*.html`, `uk/school.html`, `da/node/*.html`) is a React component in `src/pages/`, with the same DOM as the original page. A page only contains what is unique to it (its navigation data and body text); the repeated markup lives in `src/components/`.
- `npm run build` bundles the app, then prerenders every page to the **same URL as before** (e.g. `dist/uk/node/1.html`). Pages are complete HTML without JavaScript, and React hydrates them in the browser.
- The original stylesheets are linked from each page's `<head>` (see `scripts/page-meta.json`). The original site scripts and the Font Awesome kit are loaded by `src/legacy.js` after hydration.
- Static files (`core/`, `themes/`, `sites/`, RSS feeds, `CNAME`) live in `public/` and are copied to `dist/` unchanged.

## Development

Requires Node.js 20.19+ or 22.12+ (needed by Vite 8).

```bash
npm install
npm run dev      # http://localhost:3000, pages served at their original paths
npm run build    # static site in dist/ (dist-ssr/ is a temporary build step output)
npm run preview  # serve dist/ locally
```

## Project Structure

```
src/
├── main.jsx              # Client entry: hydrates the page named in #root[data-page]
├── entry-server.jsx      # Server entry used for prerendering and the dev server
├── routes.js             # Output path -> page component
├── legacy.js             # Loads the original site scripts and Font Awesome
├── components/
│   ├── Layout.jsx        # Page wrapper (skip link, footer, overlay); `route` makes links relative
│   ├── Header.jsx        # Site header; uses MainMenu, LanguageSwitcher
│   ├── MainMenu.jsx      # Primary navigation built from a menu data array
│   ├── LanguageSwitcher.jsx
│   ├── MainFrame.jsx     # Main area: breadcrumb, page title, content region
│   ├── Node.jsx          # NodeFull (node page), NodeTeaser + FrontpageView (front page list)
│   ├── Footer.jsx
│   └── PageContext.js    # Provides the page route; `useHref` builds relative links
├── data/menus.js         # Navigation of each page (shared when identical)
└── pages/                # One component per page: header props, menu and body content
scripts/
├── shell.js              # Builds the surrounding HTML document (head, body, settings)
├── prerender.mjs         # Writes every page into dist/
└── page-meta.json        # Per-page <head>, <html>/<body> attributes and page settings
public/                   # Static assets copied as-is to dist/
vite.config.js            # Vite config, including the dev server that serves pages at their original paths
.github/workflows/        # GitHub Pages build and deploy
```

## Editing content

Edit the page component in `src/pages/` (for example `src/pages/UkHomePage.jsx` for `uk.html`) to change its text, and `src/data/menus.js` to change a navigation menu. Markup shared by all pages is changed once in `src/components/`. To change a page's title, stylesheets or other `<head>` content, edit its entry in `scripts/page-meta.json`.

## Deployment

The site is deployed to GitHub Pages by `.github/workflows/deploy.yml`: every push to `master` runs `npm ci` and `npm run build`, then publishes `dist/`. It can also be started manually from the Actions tab, and pull requests only run the build.

One-time repository setup (Settings → Pages):

- **Source**: GitHub Actions.
- **Custom domain**: `klub-ukraina.dk`. The `CNAME` file in `public/` is copied to `dist/`, but the Actions-based deployment ignores it, so the domain must be set in these settings.

The contents of `dist/` also work on any other static hosting (Netlify, S3, ...), since links and assets are relative, exactly as in the original pages.
