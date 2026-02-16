Smart Study Tracker (React + Vite + Tailwind CSS)
Tech Stack:
- React
- Vite
- Tailwind CSS
- JavaScript (ES6)


This repo contains a frontend-only React app scaffolded with Vite and Tailwind CSS. It implements a dashboard-style task calendar UI (static/mock data) following the provided prompt.

Quick start (Windows PowerShell):

```powershell
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

Notes:
- No backend or authentication — the app uses static mock data in `src/data/tasks.js`.
- UI uses Tailwind CSS classes and a simple responsive grid layout.
- UIX is the primary visual layer: see `src/uix/uix.css` and `src/components/UIX/` for the primary sidebar and navbar.
- Add or replace mock data to test behaviors.
