# Loimus website

A responsive React and Vite implementation of the Loimus public website and admin booking UI.

## Run locally

```bash
npm install
npm run dev
```

The public website is available at `/`. Public sections use separate routes for
camping, experiences, sauna booking, venue hire, the event calendar, about, and
the farm map. Sauna reservations follow the demo flow through booking review,
Swish, and confirmation. The admin UI starts at `/admin`.

## Deploy to Vercel

Import the repository into Vercel. The default Vite build command (`npm run build`) and output directory (`dist`) are configured by Vercel automatically. `vercel.json` rewrites nested admin URLs to the app entry point.

The booking and inquiry forms, Swish screen, and admin data are front-end
demonstrations only; no bookings are sent, paid, or persisted.
