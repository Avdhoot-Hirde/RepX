# RepX (Frontend-only)

This is a Vite + React frontend scaffold for *RepX* with TailwindCSS. It uses a small frontend mock API (`src/api/api.js`) that stores data in `localStorage` so you can test the UI without a backend.

## Quick start

```bash
cd RepX
npm install
npm run dev
```

## Notes
- Tailwind is configured in `tailwind.config.js`.
- The mock API lives at `src/api/api.js` and exposes the endpoints used across the app.
- Workouts, nutrition entries and user details are saved to browser `localStorage` for demo purposes.
