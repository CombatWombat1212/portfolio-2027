---
name: styling
description: Use when styling frontend UI in this project — typography, fonts, headings, body/caption text, font sizes/weights/line-height/letter-spacing, Tailwind theme tokens, or editing globals.css, tailwind.config.mjs, src/fonts/fonts.ts, or the frontend layout.tsx. Use when adding a font, changing the typescale, or matching type to the Figma design.
---

# Styling

Frontend styling uses Tailwind v4 with theme tokens in `@theme` and the typescale in `@layer components`, all in `src/app/(frontend)/globals.css`. Fonts are self-hosted with `next/font/local`.

Design source of truth: Figma › Portfolio-2026 › **Typescale** frame (node `438:96`)
https://www.figma.com/design/gPJTaWdV3vY7tFdrfMuBAB/Portfolio-2026?node-id=438-96

## Quick Reference

| Task | Solution | Details |
|---|---|---|
| Style a heading / paragraph | Use the semantic element (`<h2>`, `<p>`). It picks up its style automatically | [TYPESCALE.md#usage](reference/TYPESCALE.md#usage) |
| Look differs from meaning | Use a class: `<h2 className="type-h4">` | [TYPESCALE.md#usage](reference/TYPESCALE.md#usage) |
| Small / secondary text | `.type-caption` | [TYPESCALE.md#styles](reference/TYPESCALE.md#styles) |
| Set a font family | `font-primary` / `font-secondary` utility, or `var(--font-primary)` / `var(--font-secondary)` | [FONTS.md#4-theming-srcappfrontendglobalscss](reference/FONTS.md#4-theming-srcappfrontendglobalscss) |
| Swap a family | Change the mapping in `@theme` only | [FONTS.md#4-theming-srcappfrontendglobalscss](reference/FONTS.md#4-theming-srcappfrontendglobalscss) |
| Add a new font | 5-step checklist (files → `fonts.ts` → `layout.tsx` → `@theme` → docs) | [FONTS.md#adding-a-new-font-checklist](reference/FONTS.md#adding-a-new-font-checklist) |
| Add / change a type style | Figma first, then `globals.css` using the unit conventions | [TYPESCALE.md#changing-the-typescale](reference/TYPESCALE.md#changing-the-typescale) |
| Make type responsive | Swap in the commented `clamp()` line under the `font-size` | [TYPESCALE.md#responsive-sizes-not-active-yet](reference/TYPESCALE.md#responsive-sizes-not-active-yet) |

## Font Roles

| Role | Family | Used for |
|---|---|---|
| `--font-primary` | PP Editorial New (serif, **400 only**) | `h1`, `h2`, `h6` |
| `--font-secondary` | Mozilla Text (sans, variable 200–700) | `h3`–`h5`, body, caption; `body` default |

## Type Styles

`h1`–`h6`, `p` (body), `.type-caption`, and `.type-focus` (class only). Each also has a `.type-<name>` class (`.type-h1` … `.type-h6`, `.type-body`, `.type-caption`) and applies inside `.prose`. Full values are in [TYPESCALE.md#styles](reference/TYPESCALE.md#styles).

## Rules

1. **No ad-hoc type.** Don't restyle text with one-off Tailwind (`text-[34px] font-semibold tracking-…`). If a style is missing, add it to the typescale (and Figma).
2. **Semantic font tokens only.** Reference `--font-primary` / `--font-secondary`. Never use the raw `--font-pp-editorial-new` / `--font-mozilla-text` variables or hardcode a family name outside `@theme`.
3. **Unit conventions.** `font-size` in `rem` (16px = 1rem), `line-height` and `letter-spacing` in `%` taken straight from Figma. No px-conversion comments.
4. **No fake weights.** PP Editorial New ships only 400. Don't set another weight on `--font-primary`.
5. **Every font needs its `.variable` on `<html>`** in `src/app/(frontend)/layout.tsx`, or it silently falls back.
6. **Font files go in `src/fonts/`**, not `public/`.
7. **Keep this skill current.** When fonts or the typescale change, update the matching reference file and the tables above.

## Key Files

| File | Role |
|---|---|
| `src/app/(frontend)/globals.css` | `@theme` tokens, base resets, typescale (`@layer components`) |
| `src/fonts/fonts.ts` | The only place fonts are loaded (`localFont()`) |
| `src/fonts/<family>/` | Font files |
| `src/app/(frontend)/layout.tsx` | Attaches font `.variable` classes to `<html>` |
| `tailwind.config.mjs` | Tailwind config |

The Payload admin (`src/app/(payload)/`) has its own layout and is not covered by this styling.

## Reference Documentation

- **[FONTS.md](reference/FONTS.md)** - Font folder layout, `localFont()` loading, attaching to the layout, `@theme` mapping, adding a font
- **[TYPESCALE.md](reference/TYPESCALE.md)** - Style table, usage, unit conventions, responsive `clamp()` formula, changing the typescale
