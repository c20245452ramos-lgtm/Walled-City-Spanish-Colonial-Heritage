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

The Vercel adapter prepares static pages and the contact API function in `.vercel/output/`.

## Pages

- `/` — destination overview and featured highlights
- `/landmarks` — heritage site catalog
- `/festivals` — annual observances, etiquette, and travel tips
- `/visit` — practical visitor information and inquiry form

Landmark and festival content is maintained in `src/data/`. Shared layouts and interface pieces are in `src/layouts/` and `src/components/`. The site includes a saved light/dark theme preference and reduced-motion-aware GSAP animations.

The visitor form sends inquiries through the Resend API endpoint at `/api/contact`. The endpoint validates submissions server-side and uses a honeypot field to filter basic bot submissions. Successful and failed submissions redirect to `/thanks` and `/error`.

## Implementation phases

### Phase 1: Setup and routing

The project uses Astro, Tailwind CSS v4, and Node.js `>=22.23.4`. Shared page chrome lives in `src/layouts/` and `src/components/`; the four core routes are `/`, `/landmarks`, `/festivals`, and `/visit`. Theme colors and design tokens are defined in `src/styles/global.css`.

### Phase 2: Data, components, and dark mode

Landmark and festival catalogs are stored in `src/data/` and rendered with reusable cards and page sections. The theme toggle saves the visitor's light/dark preference in `localStorage`.

### Phase 3: GSAP motion and quality checks

`src/scripts/animations.js` adds the home-page intro, inner-page header reveal, scroll-triggered section reveals, and a scrubbed reading-progress bar. Animations respect `prefers-reduced-motion`. The header control replays a staggered text reveal from top to bottom without reloading or scrolling the page.

### Phase 4: Final verification and deployment

Run `npm run build` to verify the production build, then check all routes and responsive/theme behavior locally. Vercel hosting and Resend delivery require the setup below; a live deployment is not configured in this repository yet.

## Resend contact setup

1. Create a Resend account, generate an API key, and verify the sender domain/address in the Resend dashboard.
2. Copy `.env.example` to `.env`. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (the inbox that receives inquiries), and `RESEND_FROM_EMAIL` (an address on the verified domain).
3. Keep `.env` local; it is ignored by Git. Never put the API key in client-side code or commit it.
4. In Vercel, add the same three variables under **Project Settings → Environment Variables** for each deployment environment, then redeploy.
5. Test the live `/visit` form and confirm delivery in the recipient inbox. The sender must be on a domain verified with Resend.

## Photo credits

The local `.svg` image files embed the following photographs. This keeps the project using SVG files while showing the original photos rather than vector illustrations.

| Photo | Credit | License / source |
| --- | --- | --- |
| Fort Santiago gate | Provided for this guide | User-supplied image |
| San Agustin Church | Patrick Roque | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) · [Commons file](https://commons.wikimedia.org/wiki/File:Ph-mm-manila-intramuros-san_agustin_church_(2014).JPG) |
| Casa Manila | Diego Delso | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · [Commons file](https://commons.wikimedia.org/wiki/File:Casa_Manila,_Manila,_Filipinas,_2023-08-27,_DD_72.jpg) |
| Baluarte de San Diego | Diego Delso | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · [Commons file](https://commons.wikimedia.org/wiki/File:Baluarte_de_San_Diego,_Manila,_Filipinas,_2023-08-27,_DD_61.jpg) |
| Manila Cathedral | Markadan | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Commons file](https://commons.wikimedia.org/wiki/File:Manila_Cathedral,_Intramuros_Manila.jpg) |
| Puerta Real | Diego Delso | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · [Commons file](https://commons.wikimedia.org/wiki/File:Puerta_Real,_Manila,_Filipinas,_2023-08-27,_DD_55.jpg) |
| Plaza San Luis Complex | Bahnfrend | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · [Commons file](https://commons.wikimedia.org/wiki/File:Plaza_San_Luis_Complex,_2018_(04).jpg) |
| Manila City Hall | Patrick Roque | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · [Commons file](https://commons.wikimedia.org/wiki/File:City_Hall_-_facade_(Padre_Burgos,_Manila;_01-01-2020).jpg) |
| Intramuros Grand Marian Procession | SwarmCheng | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · [Commons file](https://commons.wikimedia.org/wiki/File:The_Intramuros_Manila_Grand_Marian_Procession_11.jpg) |
| Flores de Mayo | Judgefloro | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) · [Commons file](https://commons.wikimedia.org/wiki/File:08966jfFlores_de_Mayo_2017_Our_Lady_of_the_Assumption_Church,_Bulakanfvf_18.jpg) |

## Deploy to Vercel

Import the repository into Vercel, use the build command `npm run build`, and configure the Resend environment variables above. The Vercel adapter enables the on-demand `/api/contact` endpoint while the public content pages remain prerendered.

## Content note

Opening hours, access, event schedules, and routes can change. Confirm current details with the Intramuros Administration and individual sites before travelling.
