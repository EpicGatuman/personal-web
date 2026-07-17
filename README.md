# personal-web

Personal site of **Matías Mora Molina** — Mathematics & Data Science student at
CFIS, UPC (Barcelona), working at the seam of probability, optimization, and real
systems.

Live: https://matiasmora.dev · Source: https://github.com/matiasmoram/personal-web

## What it is

A single-page portfolio: intro, selected work, experience, education (with
distinctions), awards, skills, and contact. The whole interface is available in
**English, Català, and Castellà** through a language toggle in the nav.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **Tailwind CSS v4**
- **Motion** for entrance animations (progressive enhancement, reduced-motion aware)
- **next/font**: Spectral (display), Geist (UI), JetBrains Mono (data/labels)
- Deployed on **Vercel**

## Structure

```
src/
  app/
    layout.tsx      # fonts, metadata, LocaleProvider
    page.tsx        # section composition
    globals.css     # design tokens (OKLCH) + shared classes
  components/       # one component per section (hero, work, education, …)
  lib/
    data.ts         # language-neutral facts (projects, roles, education, links)
    i18n.tsx        # locale provider + all translated copy (en / ca / es)
```

Content lives in two places: language-neutral facts (links, dates, tags,
distinctions) in `src/lib/data.ts`, and every translated string in
`src/lib/i18n.tsx`, keyed by id.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build + typecheck
npm run lint
```

## Editing content

- Add or change a project, role, or degree → `src/lib/data.ts`.
- Change any visible text or add a translation → `src/lib/i18n.tsx`.
- Colors, fonts, and spacing tokens → `:root` in `src/app/globals.css`.
