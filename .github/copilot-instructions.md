# GitHub Copilot / AI Agent Instructions for Anonymous-frontend ✅

## Quick summary
- React + Vite single-page frontend (client-only). Main entry: `src/main.jsx` (BrowserRouter must wrap the app). Routes live in `src/App.jsx`.
- Styling: Tailwind (imported in `src/App.css`) + MUI components used together frequently.
- No backend in this repo — components call a local API at `http://localhost:4040` (see `NewsHomePage.jsx` and `Tech.jsx`).
- Dev/test/build commands (see `package.json`):
  - `npm run dev` — start Vite dev server (HMR)
  - `npm run build` — build for production
  - `npm run lint` — run ESLint (config in `eslint.config.js`)

---

## Architecture & flow 💡
- App bootstrap: `src/main.jsx` mounts `<App/>` inside `<BrowserRouter>` (comment in file: "MUST wrap everything").
- Routing: `src/App.jsx` uses `react-router-dom` with two routes by default:
  - `/` → `src/components/NewsHomePage.jsx`
  - `/tech` → `src/components/Tech.jsx`
- Data flow: components fetch data directly (in `useEffect`) from API endpoints:
  - `GET http://localhost:4040/api/news` (news homepage)
  - `GET http://localhost:4040/api/news/category/TECH` (tech page)
  - Data is consumed in-place — no global store (Redux/Context) in current codebase.
- Layout pattern: pages follow a Hero + sidebar + grid layout. See `NewsHomePage.jsx` for exact slicing logic:
  - hero = `news[0]`
  - sidebar = `news.slice(1, 5)`
  - remaining = `news.slice(5)`

---

## Project-specific conventions / gotchas 🔧
- Navigation: components use `window.location.href` (imperative) rather than `Link` from `react-router-dom`. If you add/modify routes, prefer `Link` for client-side navigation.
- API endpoints are hard-coded to `localhost:4040`. If you need to change the backend host, prefer adding `VITE_API_URL` and using `import.meta.env.VITE_API_URL` instead of editing many files.
- Styling: mixture of MUI components and Tailwind utility classes — expect both approaches in components.
- ESLint config: `eslint.config.js` sets `no-unused-vars` to ignore names starting with capital letters or underscore (`varsIgnorePattern: '^[A-Z_]'`). Be aware when renaming or adding helpers.
- Images: components use local fallback URLs (unsplash links) if API image is missing. Follow same pattern when adding new pages.

---

## Useful files to inspect 📁
- `src/main.jsx` — entry + BrowserRouter requirement
- `src/App.jsx` — routes; where new routes should be added
- `src/components/NewsHomePage.jsx` — homepage layout & API usage (hero/sidebar/remaining slicing)
- `src/components/Tech.jsx` — section page; shows alternative image fallback logic
- `src/components/Navbar/Navbar.jsx` — nav items and search UI (imperative nav)
- `eslint.config.js` — lint rules & conventions
- `vite.config.js` — dev tooling (Vite + Tailwind plugin)

---

## Development checklist for common tasks ✅
- Start the frontend:
  - npm install
  - npm run dev
- If features require the API, make sure a compatible backend runs at `http://localhost:4040` or set `VITE_API_URL` and update fetch calls.
- Lint before pushing: `npm run lint` (ESLint is configured for `.js`/`.jsx`).

---

## Small refactor suggestions (actionable examples) ✨
- Replace hardcoded API URLs with a single env variable:
```js
// example
const API = import.meta.env.VITE_API_URL || 'http://localhost:4040';
fetch(`${API}/api/news`)
```
- Prefer `react-router-dom` navigation for route changes to avoid full page reloads:
```jsx
import { Link } from 'react-router-dom';
// instead of `onClick={() => window.location.href = '/tech'}`
<Link to="/tech">Tech</Link>
```
- Extract repeated fetch logic to a small `lib/api.js` helper if you need to add auth or shared error handling.

---

## What is NOT in the repo (so don't assume) ⚠️
- No backend service — you must run or mock the API separately.
- No tests or CI configuration present yet.

---

## When you need clarification or an update ✍️
If parts of the backend contract or desired navigation behavior change, update these instructions and add a short note in `README.md` about running the backend at `http://localhost:4040` or setting `VITE_API_URL`.

---

If any of these points are unclear or you want more examples (e.g., a quick PR that adds `VITE_API_URL` + a small `api.js` helper), tell me which part you'd like me to implement or clarify next. ✅
