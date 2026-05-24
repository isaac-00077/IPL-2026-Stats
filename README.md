# IPL — React + Vite + Tailwind

A compact, responsive IPL UI built with Vite, React, Tailwind CSS and React Router. This repo demonstrates a clean component structure, graceful loading states, and a polished placeholder News UI when live data is not available.

---

**Why this repo**

- Fast dev feedback with Vite.
- Tailwind-driven responsive design without hard pixel widths.
- Intentional UX: polished loaders, skeletons and fallback content.

---

## Quick Start

1. Install dependencies

```bash
npm install
```

2. Add environment variables

Create a `.env` file in the project root (not committed). At minimum add:

```
VITE_API_KEY=your_rapidapi_key_here
```

If you don't have an API key, the app includes local fixtures so you can preview UI and layouts.

3. Start the dev server

```bash
npm run dev
```

4. Build for production

```bash
npm run build
npm run preview
```

---

## Routes & Pages

- `/` — Home: match cards listing
- `/matchDetail/:id/:team1Id/:team2Id` — Match detail and rosters
- `/pointsTable` — Points table with animated loader
- `/news` — Creative placeholder news board

---

## Key Components

- `Home.jsx` — Fetches matches and renders cards (links include team IDs)
- `MatchDetails.jsx` — Fetches match + team rosters. Includes roster-order normalization (handles cases where API returns rosters reversed) and safe loading guards.
- `PointsTable.jsx` — Shows standings with a polished loading card and skeleton rows.
- `News.jsx` & `CreativeNewsBoard.jsx` — Beautiful placeholder content for the news route (no real data required).
- `InPageNavigation.jsx` — Tabbed navigation used across detail pages.

---

## Styling & UX Notes

- Use Tailwind's responsive utilities (`sm:`, `md:`, `lg:`) and avoid fixed `px` widths.
- Prefer `grid`, `flex`, `min-w-0`, `w-full`, and `truncate` to ensure layouts don't overflow on narrow screens.
- Loading states: the PointsTable uses an animated loader and subtle skeletons. MatchDetails uses a lightweight text fallback by default.

---

## Environment & API

- The app uses the Cricbuzz endpoints via RapidAPI. Set `VITE_API_KEY` in your `.env` to enable live data.
- If the API is rate-limited or unavailable, the UI falls back to local fixtures in component files.

---

## Developer Tips

- When making responsive fixes, change Tailwind classes only and avoid modifying component logic unless necessary.
- After large JSX edits, run the dev server to catch nesting/compile errors quickly.
- Keep fixtures separate if they grow — consider `src/data/` for mock payloads.

---

## Contribution ideas

- Add tests (Jest + React Testing Library) for key components.
- Extract and centralize fixtures into a `mocks/` folder.
- Add Storybook for visual component development.

---

If you'd like, I can also:

- Add an `env.example` file with variable hints.
- Create `CONTRIBUTING.md` and PR templates.
- Wire up Prettier/ESLint autofix scripts.

Tell me which of those you'd like next and I will add them.
