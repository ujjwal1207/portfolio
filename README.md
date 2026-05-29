# Ujjwal Sharma — Pixel Portfolio

A retro RPG-themed portfolio with an interactive pixel wizard ("Pixl") that follows your cursor, emotes per section, talks with personality, and reacts when poked.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build      # outputs to dist/
```

## Deploy
**Vercel:** import the repo, framework preset = Vite, build command `npm run build`, output dir `dist`. `vercel.json` handles SPA routing.

**Netlify:** build command `npm run build`, publish directory `dist`.

## Customize
- All content lives in `src/data.js` (stats, quests, timeline, skills, profiles, wizard dialogue).
- The wizard sprite is `src/Wizard.jsx` — pixel art drawn as SVG rects.
- Replace `RESUME_URL` in `src/App.jsx` with your hosted resume PDF link.
- Theme colors are CSS variables in `src/index.css`.
