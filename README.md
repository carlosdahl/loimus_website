# Loimus website

A responsive React and Vite implementation of the Loimus public website and admin booking UI.

## Run locally

```bash
npm install
npm run dev
```

The public website is available at `/`; the admin UI starts at `/admin`.

## Deploy to Vercel

Import the repository into Vercel. The default Vite build command (`npm run build`) and output directory (`dist`) are configured by Vercel automatically. `vercel.json` rewrites nested admin URLs to the app entry point.

The booking form and admin data are front-end demonstrations only; no bookings are sent or persisted.
