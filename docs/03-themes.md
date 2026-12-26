# 03 — Visual design

The site has one design, called **Cosmos**. Its values live in
[`src/theme/tokens.css`](../src/theme/tokens.css) and its code in
`src/components/cosmos/`. The earlier Bento, Terminal and Spatial designs were
removed in December 2026; they are still in the git history.

## Concept
Every page is a window on real space. A photo from the James Webb telescope fills
the screen, one large cosmic object moves in front of it, and titles are 3D letters
with a light that runs along their edges. The menu, titles and sky move on the same
wave.

| Page | Object | Made with |
|------|--------|-----------|
| `/` | Black hole | Light-bending simulation |
| `/experience` | One world per job: ocean planet, ice planet, ringed planet, comet, lava planet | Blender models; the comet's tails are simulated |
| `/work` | One galaxy per project: NGC 628, NGC 1566, NGC 1512 | Real photos cut into layers, turned by CSS 3D |
| `/about` | Burning star | Blender surface, simulated outer glow |
| `/contact` | Quasar | Simulation |

## Rules (the contract)
- **Page frame:** `CosmosShell` holds the menu, `<main>` and footer.
  The scene follows the URL (`sceneForPath`), so it is right in the server HTML.
  Pages with slides change it with `useScene`.
- **One scene = three files** in `public/cosmos/scenes`: `<id>.mp4` (1280x800,
  24 fps, 12 s, seamless loop), `<id>-small.mp4` (960x600, phones) and `<id>.jpg`
  (first frame). Only the scene on screen is downloaded.
- **The wave:** `wave.ts` uses the same formula as the renderer. A new video must
  repeat after `LOOP_SECONDS`, or the menu will drift away from the sky.
- **Photo credits are a licence condition** (CC BY 4.0). The footer shows them. Do
  not hide, shorten or change the credit text in `scenes.ts`.
- **Motion:** the server sends a still page. Motion starts only if the device does
  not ask for reduced motion, and "Pause motion" in the footer stops everything.
- **Titles** use letter models in `glyphs.ts`. A title with a missing letter falls
  back to the Gloock font; the tests check the current titles.
- **Adding a job or project:** add a scene to `EXPERIENCE_SCENES` or
  `PROJECT_SCENES` too. A test fails if the numbers differ.

## Type
Gloock for headings, Golos Text for body text, both self-hosted (`@fontsource`).
