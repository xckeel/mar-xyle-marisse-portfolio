# Mar Xyle Marisse — Portfolio

A professional portfolio site for Mar Xyle Marisse, Virtual Executive Assistant.
Built with Next.js 16 (App Router), React 19, and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run build
npm run start
```

## Structure

```
app/
  layout.tsx        Metadata, fonts, header/footer, client controllers
  page.tsx          Portfolio content (typed data arrays + sections)
  globals.css       Design system, components, responsive rules
  icon.svg          Favicon
components/
  SiteHeader.tsx    Sticky header, mobile menu, active section
  ScrollProgress.tsx
  RevealController.tsx
  SiteFooter.tsx
public/
  Mar Xyle Marisse.pdf        Downloadable résumé (served at /Mar%20Xyle%20Marisse.pdf)
  profile-photo.jpg           Portrait used in the hero card
  logos/forest-foundation.png
  logos/oic-logo.png
```

The original PDF, portrait and logo source files are kept in the project root.

Typography is self-hosted through `next/font/google` (Cormorant Garamond + Inter),
so no external font request is made at runtime.
