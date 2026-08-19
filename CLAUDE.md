# Sazón al Paso — landing page

Single-page landing for a home-delivered lunch business in Bogotá: menu, daily route,
company orders and an order form that writes to Firestore.

**Stack:** React 18 + Vite 5 + Tailwind 3 + Firebase (Firestore).

## Language rule

**Code is English, content is Spanish.** File names, component/function/variable names and
comments are written in English. The strings the visitor actually sees — everything in
`src/content/site.js`, form labels, error messages, aria-labels — stay in Spanish, because the
business and its customers are in Bogotá.

A few things intentionally still carry Spanish names because they're not "code" in that sense —
don't rename them as a drive-by:

- **Firestore schema**: the `pedidos` collection and its fields (`nombre`, `telefono`, `tipo`,
  `cantidad`, `zona`, `direccion`, `mensaje`, `estado`, `origen`, `creado`) are validated by
  `firestore.rules` and already match what's deployed. Renaming them means touching the deployed
  rules and the live data shape — do it deliberately, not as part of an identifier cleanup.
- **Content-shape keys** inside `src/content/site.js` (`titulo`, `detalle`, `etiqueta`, `hora`,
  `zona`, `pista`, `puntos`, `texto`, `nombre`, `precio`, `nota`, `eslogan`, `ciudad`, `horario`,
  `correo`, `instagram`, `whatsapp`) — these describe the content, not the logic.
- **Tailwind design tokens** in `tailwind.config.js` and the custom classes in `src/index.css`
  (`rotulo`, `contenedor`, `titulo-seccion`, `boton-primario`, `boton-secundario`, `campo`,
  `campo-error`, `revelar`, `revelar-visible`, color names `tinta`/`papel`/`crema`/`naranja`/
  `candela`/`aji`, animations `vapor`/`rodar`/`flotar`) — renaming these touches every className
  string across every component for no functional gain.
- `README.md` stays in Spanish — it's documentation for the business owner, not code.

## Structure

```
src/
  components/
    Pot.jsx          brand logo in SVG, shared by layout and sections
    layout/           Nav, Footer, WhatsappButton — present on every page
    sections/         Hero, Tray, Route, Companies, OrderForm — App.jsx's <main>, in order
  content/            site.js — all of the site's text and data (edit here first)
  hooks/              useReveal (scroll) and useBogotaMinutes (active route stop), one per file
  lib/                firebase.js (real SDK, lazy-loaded) and firebase.preview.js (mock for preview)
```

- Content (copy, prices, zones, schedule) lives only in `src/content/site.js`. Don't hardcode
  text in components.
- Colors and fonts are configured in `tailwind.config.js`.
- The Firebase SDK loads lazily (dynamic `import()`) only when the order form is submitted —
  don't break that by adding static `firebase/*` imports at the top of a file.
- `firestore.rules` allows *creating* orders from the client and blocks read/update: don't relax
  those rules unless the user explicitly asks for it.
- `vite.preview.config.js` aliases `../../lib/firebase` (the exact specifier used from
  `src/components/sections/OrderForm.jsx`) to `firebase.preview.js`. If that import's relative
  path ever changes, update the alias regex too — it's an exact string match, not a resolved path.

## Commands

```bash
npm run dev       # local server, http://localhost:5173
npm run build     # production build
npm run preview   # serve the production build
npm run deploy    # build + firebase deploy --only hosting
npx vite build --config vite.preview.config.js   # single-file HTML preview (dist-preview/)
```

## Installed skills

In `.claude/skills/` (used via the Skill tool):

- `dev` — starts the local server (`npm run dev`).
- `frontend-design` (anthropics/skills) — visual design direction when building or reworking UI.
- `ui-ux-pro-max` (nextlevelbuilder) — palettes, typography, UX guidance and icons for interface design.
- `react-best-practices` (vercel-labs/agent-skills) — React performance rules (some are Next.js/Vercel-specific; this project is Vite, so only the plain-React rules apply, not the Vercel/Next ones).
- `skill-creator` (anthropics/skills) — for creating or editing this repo's skills.
- `seo-aeo-best-practices` (sanity-io/agent-toolkit) — SEO/AEO checklist (metadata, JSON-LD, EEAT, AI-answer readiness); some code samples in it are Next.js/Sanity-specific and don't apply here, only the guidance does.

## Conventions

- Components in `PascalCase.jsx`, hooks in `useSomething.js`, everything under `src/`.
- Comments only when they explain a non-obvious reason (why, not what); `src/lib/firebase.js` is
  the example to follow.
- No test suite or linter configured in this repo yet — don't assume they exist.
