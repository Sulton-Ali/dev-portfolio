# 01 — Architecture

## Tech stack

| Concern | Choice | Why |
|---------|--------|-----|
| Framework | TanStack Start (Vite-based, SSR) | File routing, SSR/streaming, server functions, type-safe routing |
| UI library | React 19 + TypeScript (strict) | Standard, fits TanStack ecosystem |
| Routing | `@tanstack/react-router` (via Start) | Type-safe, file-based, loaders |
| Styling | Tailwind CSS v4 | CSS-first config; CSS variables hold the design values |
| Icons | `lucide-react` | Consistent, tree-shakeable |
| Animation | CSS and a small wave script | See [Visual design](./03-themes.md) |
| Linting/format | **Biome** | Fast, single tool (confirmed) |
| Package manager | pnpm | Fast, disk-efficient |
| Runtime (prod) | Netlify Functions | Built by `@netlify/vite-plugin-tanstack-start` |

> **Version note for the implementing agent:** TanStack Start's exact APIs and
> server/deploy adapter have evolved. When scaffolding, follow the *current*
> official docs (start.tanstack.com) and verify package names/versions rather
> than hard-coding from memory. This doc describes intent and structure, which
> is stable across versions.

## Layered design

Three layers, each with one job:

| Layer | Folder | Job |
|-------|--------|-----|
| Routes | `src/routes` | Address, SEO tags, which page to show |
| Components | `src/components` | How the page looks and moves |
| Content | `src/content` | Typed text and data: profile, experience, projects |

**Rule of thumb:**
- *Content* never imports from *components*.
- *Components* read **semantic tokens** (CSS variables), never hard-coded colors.

See [Design System](./02-design-system.md) for the token contract and
[Visual design](./03-themes.md) for how the pages look.

## Proposed project structure

```
dev-portfolio/
├── docs/                       # these documents
├── public/
│   ├── cv/                     # résumé PDFs, English and Russian
│   ├── cosmos/                 # scene videos, posters, 3D letters
│   ├── og/                     # static Open Graph images
│   └── favicon / icons
├── src/
│   ├── router.tsx              # router instance
│   ├── routes/
│   │   ├── __root.tsx          # root layout: <html>, head, page frame
│   │   ├── index.tsx           # /         Home
│   │   ├── experience.tsx      # /experience
│   │   ├── about.tsx           # /about
│   │   ├── work.tsx            # /work
│   │   │                        # work.$slug.tsx → DEFERRED (v1.1)
│   │   └── contact.tsx         # /contact
│   ├── content/                # CONTENT LAYER (typed data)
│   │   ├── types.ts
│   │   ├── profile.ts
│   │   ├── experience.ts
│   │   ├── skills.ts
│   │   ├── projects.ts
│   │   ├── socials.ts
│   │   └── index.ts
│   ├── theme/
│   │   └── tokens.css          # colours, fonts and other design values
│   ├── components/
│   │   ├── primitives/         # Link, ExternalLink
│   │   └── cosmos/             # sky, 3D titles, slides, pages
│   ├── lib/
│   │   ├── seo.ts              # meta/OG helpers
│   │   ├── vcard.ts            # builds .vcf contents
│   │   └── utils.ts
│   ├── styles.css              # Tailwind entry + global base (scaffold default)
│   ├── router.tsx              # router instance (scaffold)
│   └── routeTree.gen.ts        # generated route tree (do not edit)
├── package.json                # alias: imports["#/*"] → ./src/*
├── tsconfig.json               # paths: #/* and @/* → ./src/*
├── biome.json
├── pnpm-workspace.yaml
├── vite.config.ts              # plugins: devtools, tailwindcss, tanstackStart, netlify, react
├── vitest.config.ts            # unit tests (jsdom), separate from the app build
├── .github/workflows/ci.yml    # lint, typecheck, test, build
└── README.md
```

## Data flow

1. **Content** is static, typed TypeScript in `src/content`. Imported directly by
   components — no fetching, no DB. (Static = trivially fast and cacheable.)
2. **Routes** render on the server, so text, SEO tags and the right background
   image are in the first HTML.
3. There are no server functions and no database.

## Performance principles

- Ship static content; avoid client data fetching on first paint.
- Load only the scene on screen; phones get smaller videos.
- Optimize images (`public/` assets sized & compressed; use modern formats).
- Respect `prefers-reduced-motion`.

## Accessibility principles

- Semantic HTML, landmark regions, skip-to-content link.
- Keyboard navigable.
- Color-contrast AA for all text, also over the photos.
- Focus-visible styles defined at the token level.
