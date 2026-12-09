# Fonts

Fonts are self-hosted and loaded with `next/font/local`. Nothing is loaded from
Google Fonts or a CDN.

The chain has four steps:

```
src/fonts/<family>/*      font files
  → src/fonts/fonts.ts    localFont() → CSS variable (--font-…)
  → layout.tsx            variable class put on <html>
  → globals.css           @theme maps it to --font-primary / --font-secondary
```

## 1. The font folder: `src/fonts/`

```
src/fonts/
├── fonts.ts                          # the only place fonts are loaded
├── mozilla/
│   ├── MozillaText-VariableFont_wght.ttf   # in use (variable, 200–700)
│   └── static/                             # NOT loaded; reference only
│       ├── MozillaText-ExtraLight.ttf
│       ├── MozillaText-Light.ttf
│       ├── MozillaText-Regular.ttf
│       ├── MozillaText-Medium.ttf
│       ├── MozillaText-SemiBold.ttf
│       └── MozillaText-Bold.ttf
└── pp-editorial-new/
    ├── PPEditorialNew-Regular.woff2
    ├── PPEditorialNew-Regular.woff
    ├── PPEditorialNew-Regular.ttf
    └── PPEditorialNew-Regular.otf
```

Conventions:

- One folder per family, named in kebab-case (`pp-editorial-new`, `mozilla`).
- Keep the vendor's original file names.
- If a family has a variable version, load that one. Static cuts go in a `static/` subfolder and are not loaded.
- Font files live in `src/fonts/`, **not** `public/`. `next/font` bundles them at build time and serves them with hashed URLs.

## 2. Loading: `src/fonts/fonts.ts`

Each family is one exported `localFont()` call. Paths are relative to `fonts.ts`.

| Export | Family | Files | Weights | CSS variable |
|---|---|---|---|---|
| `mozillaText` | Mozilla Text | `mozilla/MozillaText-VariableFont_wght.ttf` | `200 700` (variable range) | `--font-mozilla-text` |
| `ppEditorialNew` | PP Editorial New | `pp-editorial-new/PPEditorialNew-Regular.*` | `400` only | `--font-pp-editorial-new` |

```ts
import localFont from 'next/font/local'

export const mozillaText = localFont({
  src: './mozilla/MozillaText-VariableFont_wght.ttf',
  weight: '200 700',
  style: 'normal',
  variable: '--font-mozilla-text',
})
```

Rules:

- **Always set `variable`.** The rest of the system works through CSS variables. Don't use the `.className` that `localFont` returns.
- Name variables `--font-<family-kebab>`. These are raw family variables, used only in `globals.css` `@theme` (step 4).
- `weight` must match what the files actually contain. A variable font takes a range (`'200 700'`). Static files take one weight per `src` entry.
- PP Editorial New only ships **Regular (400)**. Any other weight on it will be faked by the browser. Don't do that; add the real file first.

## 3. Attaching: `src/app/(frontend)/layout.tsx`

The root layout imports each font and adds its `.variable` class to `<html>`.
That class defines the `--font-…` variable for the whole page.

```tsx
import { mozillaText, ppEditorialNew } from '@/fonts/fonts'
import './globals.css'

<html className={cn(mozillaText.variable, ppEditorialNew.variable)} lang="en">
```

When you add a font to `fonts.ts`, you **must** add its `.variable` here too.
Otherwise its CSS variable is undefined and the browser silently uses the fallback font.

The Payload admin (`src/app/(payload)/`) has its own layout and doesn't load these fonts.

## 4. Theming: `src/app/(frontend)/globals.css`

`@theme` maps the raw family variables to **semantic** roles, with a generic fallback:

```css
@theme {
  --font-primary: var(--font-pp-editorial-new), serif;
  --font-secondary: var(--font-mozilla-text), sans-serif;
}
```

| Role | Family | Used for |
|---|---|---|
| `--font-primary` | PP Editorial New (serif) | display type: `h1`, `h2`, `h6` (pronouns) |
| `--font-secondary` | Mozilla Text (sans) | `h3`–`h5`, body, caption; also the `body` default |

Because these are in `@theme`, Tailwind also generates `font-primary` and `font-secondary` utility classes.

Rules:

- **Components and styles reference only `--font-primary` / `--font-secondary`** (or the `font-primary` / `font-secondary` utilities). Never reference `--font-pp-editorial-new` / `--font-mozilla-text` directly, and never hardcode a family name.
- To swap a family, change the mapping in `@theme`. Nothing else should need to change.
- The `body` rule in `@layer base` sets `font-family: var(--font-secondary)` as the default.
- Sizes, weights, line heights and letter spacing are covered in [TYPESCALE.md](TYPESCALE.md).

## Adding a new font (checklist)

1. Put the files in `src/fonts/<family-kebab>/` (prefer a variable font, or woff2).
2. Export a `localFont()` from `src/fonts/fonts.ts` with `variable: '--font-<family-kebab>'`.
3. Add `<export>.variable` to the `<html>` `className` in `src/app/(frontend)/layout.tsx`.
4. Map it to a semantic role in `@theme` in `globals.css`, either an existing role or a new `--font-<role>`.
5. Update the tables in this file and the font roles table in [../SKILL.md](../SKILL.md).
