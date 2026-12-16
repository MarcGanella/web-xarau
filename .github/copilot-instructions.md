# Copilot instructions for Web Xarau

## Project shape

- This is a Vite + React 19 marketing site for an autoescuela. The app entry point is `src/main.jsx`, which initializes `BrowserRouter` with `basename={import.meta.env.BASE_URL}` and loads `./i18n` before rendering `App`.
- Routing is centralized in `src/App.jsx`: root landing page, `/contactar`, `/zonas`, `/zonas/:slug`, and legal routes (`/privacidad`, `/nota-legal`, `/cookies`, `/devoluciones`). Use the same route naming and pattern when adding pages.
- The codebase is component-first but content-heavy: shared sections live under `src/components/*`, page sections under `src/pages/*`, and static copy is mostly controlled by the i18n JSON files in `src/i18n/resources/{es,ca}/`.

## Data and localization patterns

- Translation is handled by `i18next` with namespaces such as `common`, `home`, `zones`, and `zoneDetail` (`src/i18n/index.js`). When adding text, add keys to the matching JSON resource file, not inline strings.
- Example: `Header.jsx` calls `useTranslation("common")` and switches language with `i18n.changeLanguage(lng)`; `Home.jsx` composes section components rather than carrying all page content in one file.
- Content like exam zones is currently static mock data in `src/components/ZonasExamen/mockData.js`. New zones belong there and should include `id`, `slug`, `nombre`, `descripcion`, `ciudad`, and a thumbnail URL; the route detail page resolves by slug.

## Styling and component conventions

- CSS is intentionally local: component and page styles are kept next to the component (for example `src/components/Header/header.css`, `src/pages/home/home.css`, `src/components/ZonasExamen/zonasExamen.css`). Import the CSS in the component file.
- Shared design tokens belong in `src/styles/tokens.css`; keep app-wide colors/spacing there instead of repeating values in many files.
- Follow existing naming patterns: JSX component names are PascalCase (`Hero`, `Header`, `ZonasExamen`), CSS classes use BEM-like block names (`zone-card`, `city-filter-btn`, `lang-switch`), and `Link` is used for internal navigation instead of `a` tags.

## Important behavior to preserve

- `App.jsx` includes a `ScrollToTop` effect that scrolls to `hash` anchors or resets to top on route changes. Preserve this when adding routes.
- The header uses `useLocation()` to manage active nav states and hash-based navigation for links like `/#quienes-somos`.
- The deployment setup is GitHub Pages oriented: `vite.config.js` uses a base URL and the build command copies `dist/index.html` to `dist/404.html` (`package.json` `build` script).

## Validation workflow

- Install dependencies: `npm install` in `Web Xarau/`.
- Local dev server: `npm run dev`.
- Production build: `npm run build`.
- Lint: `npm run lint`.
- Deploy: `npm run deploy` (uses `gh-pages -d dist`).

## When editing

- Prefer extending existing patterns instead of introducing a new state/data layer. This project is mostly static, not API-driven.
- If you add a new page or section, update the route in `src/App.jsx`, the relevant translation files, and any local CSS file or shared tokens.
- For new “Zona de examen” pages, follow the structure already used by `ZonasExamen.jsx` and `ZonaDetalle.jsx` rather than building a separate data architecture.
