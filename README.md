# dev-portfolio

The portfolio website of Sultonali Jalolov, live at [sjalolov.dev](https://sjalolov.dev).

One set of content, shown through three visual themes: **Bento**, **Terminal** and
**Spatial** (3D). Every theme supports light and dark mode.

Built with TanStack Start, React 19, TypeScript, Tailwind CSS v4 and Three.js, and
hosted on Netlify.

## Run it locally

You need Node.js 22 and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

## Check your changes

```bash
pnpm check      # lint and formatting (add --write to fix)
pnpm typecheck
pnpm test
pnpm build
```

CI runs the same checks on every pull request.

## Change the content

All text lives in `src/content/`: `profile.ts`, `experience.ts`, `projects.ts`,
`skills.ts` and `socials.ts`. The résumé PDFs are in `public/cv/`.

## Learn more

- [docs/](./docs/README.md): architecture, design system, themes and deployment
- [AGENTS.md](./AGENTS.md): conventions for people and AI agents
