# 05 — Pages

| Route file | Path | Page |
|------------|------|------|
| `routes/index.tsx` | `/` | Home |
| `routes/experience.tsx` | `/experience` | Experience |
| `routes/work.tsx` | `/work` | Projects |
| `routes/about.tsx` | `/about` | About |
| `routes/contact.tsx` | `/contact` | Contact |
| `routes/$.tsx` | any other | Not found (real HTTP 404) |

Every route file only sets the SEO tags and points to a page component in
`src/components/cosmos/pages.tsx`. `__root.tsx` adds the skip link and
`CosmosShell` (sky, menu, CV button, photo credits).

- **Home** — name, `profile.intro`, and a link to Experience.
- **Experience** — one full-screen slide per workplace from
  `content/experience.ts`, each with its own world.
- **Projects** — one slide per project from `content/projects.ts`, each with its own
  galaxy. A detail page (`/work/:slug`) is deferred.
- **About** — `profile.bio`, location, and all skill groups.
- **Contact** — email, social links and a contact file (.vcf). No form, no backend.

Slides change with the buttons, the arrow keys or a swipe.

## Cross-page concerns

- **SEO:** title, description, canonical and Open Graph tags come from
  `src/lib/seo.ts`. The share image is `public/og.png`.
- **Sitemap:** add new pages to `src/routes/sitemap[.]xml.ts`.
- **CV:** `profile.resumes` has English and Russian PDFs. The button starts with the
  visitor's browser language.
