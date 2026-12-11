# The Walled City — Intramuros Heritage Guide

A multi-page cultural heritage and visitor guide to Intramuros, Manila. Built with Astro, Tailwind CSS v4, and GSAP.

## Run locally

```sh
npm install
npm run dev
```

The local site is available at `http://localhost:4321`.

## Build

```sh
npm run build
npm run preview
```

The production build is static and is written to `dist/`.

## Pages

- `/` — destination overview and featured highlights
- `/landmarks` — heritage site catalog
- `/festivals` — annual observances, etiquette, and travel tips
- `/visit` — practical visitor information and inquiry form

Landmark and festival content is maintained in `src/data/`. Shared layouts and interface pieces are in `src/layouts/` and `src/components/`. The site includes a saved light/dark theme preference and reduced-motion-aware GSAP animations.

The visitor form is a front-end demonstration and does not send or store submissions. It directs visitors to the Intramuros Administration's official site for current assistance.

## Deploy to Vercel

Import the repository into Vercel, keep the default Astro build command (`npm run build`) and output directory (`dist`), then deploy. No server adapter or environment variables are required for this static guide.

## Content note

Opening hours, access, event schedules, and routes can change. Confirm current details with the Intramuros Administration and individual sites before travelling.
