# Erick Castillo-Canas — Portfolio

A single-page portfolio for remote Senior BI, Analytics Engineering and Data Engineering roles. It covers BI architecture, Microsoft Fabric, Power BI semantic modeling and analytics engineering.

Built with **Vite + React + TypeScript + Tailwind CSS v4**. The fonts (Inter, JetBrains Mono) are self-hosted through `@fontsource-variable`. The build is fully static.

## Sections

1. **Hero**: positioning, availability and a system card for the Northbank pipeline
2. **01 / Flagship**: Northbank 311, a Microsoft Fabric lakehouse case study. It includes an accessible 3-tab Power BI viewer with a lightbox, a metrics strip, the staffing decision and the architecture flow.
3. **02 / Projects**: a grid rendered from `src/data/projects.ts`
4. **03 / Enterprise Impact**: OPAAC work, described without internal data
5. **04 / Stack**: a 3-column capability matrix
6. **05 / Contact**: the footer

## Commands

```sh
npm install
npm run dev        # local dev server
npm run build      # type-check (tsc -b) + production build to dist/
npm run preview    # serve the built dist/ locally
```

## Adding case studies

The project grid comes from **`src/data/projects.ts`**, which exports a typed `Project[]`:

```ts
{ id, number, title, subtitle?, summary, stack: string[], status: 'Live' | 'In Progress' | 'Queued', repoUrl?, liveUrl?, caseStudyAnchor?, statusNote? }
```

When a project ships, set its `status` to `'Live'` and add a `repoUrl` (and/or `liveUrl`). Only Live cards are linked. The Northbank content (dashboards, metrics, pipeline) is in `src/data/northbank.ts`, and the contact details are in `src/data/site.ts`.

## Notes

- `vite.config.ts` uses `base: './'`, so `dist/` works from any host path. Images are referenced as `./images/...` from `public/images/`.
- `og:image` points to `/images/01-service-operations.png`. Once the production domain is known, change it to an absolute URL so social previews resolve reliably.
- All Northbank 311 records are synthetic and describe a fictional city.
