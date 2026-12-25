# 06 — Deployment (Netlify)

The site runs on **Netlify** at <https://sjalolov.dev>. Pages are server-rendered
by a Netlify Function; static files come from Netlify's CDN.

## How it fits together

| Piece | Where |
|-------|-------|
| Adapter | `@netlify/vite-plugin-tanstack-start` in `vite.config.ts` |
| Build settings | `netlify.toml` (`vite build`, publishes `dist/client`) |
| Checks | `.github/workflows/ci.yml` |

## Release a change

1. Push a branch and open a pull request.
2. CI runs lint, typecheck, tests and a production build.
3. Merge to `main`. Netlify builds and publishes the site.

To undo a release, open the Netlify dashboard, go to **Deploys**, pick the last
good deploy and publish it again.

## Environment

- `VITE_SITE_URL` (optional): base URL for canonical, Open Graph and sitemap
  links. Defaults to `https://sjalolov.dev`.
- No secrets are needed.

## Dependencies

TanStack packages are pinned to exact versions, because they must match each
other and change often. Update them together, then run all the checks. Never use
`latest` as a version.
