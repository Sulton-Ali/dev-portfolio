# 02 — Design System

Components only use *semantic tokens*, never raw colours. The values are CSS
variables on `:root` in `src/theme/tokens.css`. The site is always dark, because
real space photos fill every page.

## Tokens and Tailwind

`src/styles.css` binds the variables to Tailwind with `@theme inline`, so classes
such as `bg-background`, `text-foreground`, `text-muted` and `bg-accent` use them.
`src/components/cosmos/cosmos.css` uses the variables directly.

## Semantic token contract

Components reference only these names (never raw hex).

### Color tokens

| Token | Meaning |
|-------|---------|
| `--color-bg` | Page background |
| `--color-surface` | Card / panel background |
| `--color-surface-raised` | Elevated surface (hover, popover) |
| `--color-border` | Default border / divider |
| `--color-fg` | Primary text |
| `--color-fg-muted` | Secondary text |
| `--color-fg-subtle` | Tertiary / placeholder text |
| `--color-accent` | Brand accent |
| `--color-accent-fg` | Text/icon on accent background |
| `--color-accent-muted` | Accent tint (backgrounds, glows) |
| `--color-success` / `--color-warning` / `--color-danger` | Status |
| `--color-ring` | Focus ring color |

### Typography tokens

| Token | Meaning |
|-------|---------|
| `--font-display` | Headings |
| `--font-body` | Body text |
| `--font-mono` | Code / monospace UI |
| `--text-xs … --text-5xl` | Type scale |
| `--leading-tight / --leading-normal` | Line heights |
| `--tracking-tight / --tracking-wide` | Letter spacing |

### Spacing, radius, shadow, motion tokens

| Token | Meaning |
|-------|---------|
| `--space-1 … --space-24` | Spacing scale (4px base) |
| `--radius-sm/md/lg/xl/full` | Corner radii |
| `--shadow-sm/md/lg` | Elevation |
| `--blur-glass` | Backdrop blur amount |
| `--duration-fast/normal/slow` | Transition durations |
| `--ease-standard` | Easing curve |
| `--border-width` | Default border thickness |

## Type scale (base values)

Fluid where helpful using `clamp()`.

| Step | Size (rem) | Use |
|------|-----------|-----|
| xs | 0.75 | captions, labels |
| sm | 0.875 | secondary text |
| base | 1.0 | body |
| lg | 1.125 | lead paragraph |
| xl | 1.25 | small headings |
| 2xl | 1.5 | section headings |
| 3xl | 1.875 | page headings |
| 4xl | clamp(2.25, 4vw, 3) | hero secondary |
| 5xl | clamp(2.75, 6vw, 4.5) | hero |

## Spacing scale (4px base)

`1=4 · 2=8 · 3=12 · 4=16 · 6=24 · 8=32 · 12=48 · 16=64 · 24=96` (px)

## Layout

- Content container max-width: ~`72rem` (1152px); prose max-width ~`65ch`.
- Consistent section vertical rhythm (`--space-16`/`--space-24` between sections).
- Mobile-first. Breakpoints (Tailwind defaults): `sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536`.

## Focus & motion

- `:focus-visible` uses `--color-ring`; always visible, never removed.
- Motion follows the visitor's choice or their reduced-motion setting; see
  [Visual design](./03-themes.md).
