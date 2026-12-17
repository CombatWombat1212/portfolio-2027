# Install `tailwind-containers` into a fresh Payload app (Tailwind v4)

`tailwind-containers` is a small TypeScript Tailwind **v4** plugin that adds centered, responsive
container-width classes — `.container` plus any extra sizes you name (`.container-wide`,
`.container-narrow`, …) — and a matching `--container*` CSS variable for each. Container widths
only; no grid or bleed utilities.

A fresh Payload app ships Tailwind v4 with a CSS-first config (its `globals.css` starts with
`@import "tailwindcss";`), so this guide targets v4.

---

## 1. Install the package

If it's published to a registry:

```bash
npm install tailwind-containers
```

From the **public GitHub repo** (works across machines and on CI/hosts like Vercel, no credentials
needed):

```bash
npm install "github:CombatWombat1212/tailwind-containers"
# or: pnpm add -D "github:CombatWombat1212/tailwind-containers"
```

From a **local checkout** (development). The path is relative to the project you're installing
*into* (or use an absolute path):

```bash
npm install "file:../tailwind-containers"
```

Notes:

- npm stores the spec you pass **verbatim** in `package.json` (e.g. `"file:../tailwind-containers"`),
  so pass a path that resolves from the consuming project, not from wherever you copied it.
- `dist/` is committed to the repo, so installs run no build step. Under pnpm that also means no
  `onlyBuiltDependencies` allowlist entry is needed.
- The dependency tracks the repo's `master` branch; to pick up a newer plugin commit, run
  `pnpm update tailwind-containers` (or `npm update tailwind-containers`).

## 2. Load the plugin (defaults)

In the Payload app's Tailwind entry CSS — typically `src/app/(frontend)/globals.css` — add a
`@plugin` line anywhere **after** `@import "tailwindcss";`. If the file already has other `@plugin`
lines (the Payload template ships `@plugin "@tailwindcss/typography";`), sitting beside them is fine:

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";
@plugin "tailwind-containers";
```

## 3. Use the classes

```tsx
<div className="container">default width, centered</div>
<div className="container-wide">wider</div>
<div className="container-narrow">narrower</div>
```

Each class is centered and grows with the viewport up to its max width. The content width is also
exposed as a variable you can reference anywhere:

```css
.hero { max-width: var(--container); }
```

---

## 4. Verify the install (optional)

To confirm the plugin is loaded and emitting classes, compile a throwaway CSS file with the
Tailwind v4 CLI. Create `verify.css` in the project root:

```css
@import "tailwindcss";
@plugin "tailwind-containers";
@source inline("container container-wide container-narrow");
```

Compile it (run from the project root, or pass full paths for `-i`/`-o`):

```bash
npx -y @tailwindcss/cli -i verify.css -o verify-out.css
```

`verify-out.css` should contain `.container`, `.container-wide`, and `.container-narrow` rules with
responsive `max-width` media queries, plus `--container*` variables on `:root`. Delete both files
afterward.

---

## 5. Customize the sizes

`@plugin` loads the defaults. To change them, use the plugin's **factory** in a JS/TS config and
point Tailwind at it with `@config` (v4's route for a plugin that takes options):

`tailwind.config.ts` (at the app root):

```ts
import { containers } from 'tailwind-containers'

export default {
  plugins: [
    containers({
      containers: {
        // `default` powers `.container` — change its maxWidth to retune the base width
        default: {
          center: true,
          padding: { DEFAULT: '1.5rem' },
          maxWidth: { sm: '40rem', md: '48rem', lg: '64rem', xl: '72rem', '2xl': '80rem' },
        },
        // any other key `foo` becomes `.container-foo`
        wide: {
          center: true,
          padding: { DEFAULT: '1.5rem' },
          maxWidth: { lg: '72rem', xl: '84rem', '2xl': '96rem' },
        },
      },
      // optional — the plugin reads your @theme breakpoints (--breakpoint-*)
      // automatically, so you don't redeclare them. Pass `screens` only to override:
      // screens: { sm: '40rem', md: '48rem', lg: '64rem', xl: '80rem', '2xl': '96rem' },
    }),
  ],
}
```

`globals.css` — use `@config` instead of `@plugin` (drop the `@plugin` line):

```css
@import "tailwindcss";
@config "../../../tailwind.config.ts";
```

> The `@config` path is **relative to the CSS file**. From `src/app/(frontend)/globals.css` to a
> root `tailwind.config.ts` that's `../../../tailwind.config.ts`; adjust to your layout.
>
> If the app already has a `@config` line (the Payload website template ships
> `@config '../../../tailwind.config.mjs'`), don't add a second one — add `containers({ … })` to the
> `plugins` array of that existing config file and keep its current `@config` line and extension.

---

## How it works

- Breakpoints come from your project's `@theme` (`--breakpoint-*`) automatically; pass a `screens`
  option only to override them.
- `maxWidth` is keyed by breakpoint name; the plugin emits a `@media (min-width: <screen>)` rule
  raising `max-width` at each step.
- `padding` sets the horizontal gutter (`padding-inline`); pass an object to vary it per breakpoint.
- `center` (default `true`) adds `margin-inline: auto`.
- `--container*` is the content width (`max-width − 2·padding`) at each breakpoint.
