# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A marketing site (one page plus legal pages) for Renee Klein, an independent hair stylist in Porto, Portugal (hairbyreneeklein.com). Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 3. The original scaffold came from Rocket.new, which is why the README is generic.

## Commands

- `npm run dev`: dev server at http://localhost:4028. `npm run start` does the same thing. It is **not** a production server.
- `npm run build`: production build.
- `npm run serve`: runs the production build with `next start` on port 4001.
- `npm run type-check`: `tsc --noEmit`. Run this after TypeScript changes, because `next.config.ts` sets `typescript.ignoreBuildErrors: true` and the build won't catch type errors.
- `npm run format`: Prettier over `src/`.

There is no test suite. There is also no lint script, even though the README lists `lint` and `lint:fix`.

## Deployment

The site is self-hosted, not on Netlify, even though `@netlify/plugin-nextjs` is in devDependencies. To deploy: push to GitHub, then on the server run `ssh nodejs@hairbyreneeklein 'cd /var/www/hairbyreneeklein && npm run deploy'`. The `deploy` script in `package.json` runs `git pull && npm run build && pm2 restart hairbyreneeklein`. It doesn't run `npm install`, so after a dependency change, run `npm ci` on the server first. pm2 runs the site as `hairbyreneeklein` (`npm run serve`). The same server and pm2 also run other sites (the tailgate sites), so only restart `hairbyreneeklein`. nginx (`nginx.conf` in the repo, for reference) terminates TLS and proxies to the Node process.

## Architecture

- **Single page, plus legal pages.** `src/app/imprint/page.tsx` holds the legally required business details (from `src/data/legal.json`), in English and Portuguese. `src/app/privacy/page.tsx` is the bilingual privacy notice; update it whenever a third-party service, embed or tracker is added or changed. Everything else is the home page. `src/app/page.tsx` puts together the sections from `src/app/components/` (Hero, About, Services, Reviews, Visit), with the shared `Header` and `Footer` from `src/components/`. Section links are in-page anchors (`#about`, `#visit`, and so on; written `/#about` in the shared Header and Footer so they work from the legal pages), which also serve as the JSON-LD `@id`s.
- **Content lives in JSON.** Most business content is in `src/data/`: `siteContent.json` (name, contact, social, booking URL), `services.json` (services and prices, each with its own Setmore booking URL), and `hours.json` (a day is either `opens`/`closes` or a `message`). Edit content there rather than in the components. Pricing changes about once a year, and hours may change.
- **Structured data.** `page.tsx` builds schema.org JSON-LD (Person + HairSalon) from those same JSON files. If you change the shape of the data, keep it valid JSON-LD. The HairSalon's name, address and phone must match her Google Business Profile ("Hair by Renee Klein"). APO Studio is the larger studio she works inside, and its name is what's on the door. It appears as `containedInPlace`, not as the business name.
- **Reviews** are currently hard-coded in `ReviewsSection.tsx`. The plan is to fetch them automatically from Google Business Profile.
- **Google Map** loads only on click (`ClickToLoadMap`), so Google gets no visitor data without consent. Don't replace it with a plain iframe.
- **Booking** goes through Setmore (`reneeklein.setmore.com`), not through the site.
- **Icons**: `components/ui/AppIcon` looks up Heroicons by string name (for example, `"ScissorsIcon"` in `services.json`). Unknown names fall back to a question-mark icon.
- **Scroll-reveal animation**: add `data-reveal` (and optionally `data-reveal-delay="ms"`) to an element. `RevealObserver` adds the `reveal-ready`/`reveal-in` classes defined in `src/styles/tailwind.css`, and it respects `prefers-reduced-motion`.
- **Theme**: colors are CSS variables in `src/styles/tailwind.css`, mapped to Tailwind names (`primary`, `accent`, `muted`, and others) in `tailwind.config.js`. Use those names, not hex values. The fonts are DM Sans (body) and Fraunces, loaded in `layout.tsx`.
- `NEXT_PUBLIC_SITE_URL` sets `metadataBase`, `robots.ts` and `sitemap.ts`. It defaults to localhost.
- Path alias: `@/*` → `src/*`.

## Client constraints

- **Show her email address only on the imprint and privacy pages.** It is legally required there, for complaints, legal and privacy matters. Never present it as a way to book or contact her, and never put it on other pages or in the JSON-LD. The domain has no email. Contact is by phone, SMS or WhatsApp, using her US number.

## Style

Prettier: single quotes, semicolons, 2-space indentation, 100-character lines. Many existing files use tabs. Match the file you're editing rather than reformatting whole files.
