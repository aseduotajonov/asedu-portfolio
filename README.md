# Asilbek Otajonov (Asedu): portfolio

English-only portfolio with two views of the same content:

- `/`: quick view for a 30-second read (name, two live projects, all projects, contact, CV).
- `/book`: the blueprint book, page by page, with take-apart drawings of each project.

All copy lives in `content/`. Change a project there and both views update.

## Commands

```
npm run dev     # local dev server
npm test        # Vitest
npm run lint
npm run build   # static build
```

Set `NEXT_PUBLIC_SITE_URL` to the final address before deploying (default `https://asedu.vercel.app`).
Design and plan: `docs/superpowers/specs/2026-12-21-portfolio-design.md`, `docs/superpowers/plans/2026-12-21-portfolio.md`.
