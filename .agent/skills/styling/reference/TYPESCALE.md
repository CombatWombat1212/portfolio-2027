# Typescale

The typescale is defined in `src/app/(frontend)/globals.css`, inside `@layer components`.

Source of truth: Figma › Portfolio-2026 › **Typescale** frame (node `438:96`).
https://www.figma.com/design/gPJTaWdV3vY7tFdrfMuBAB/Portfolio-2026?node-id=438-96

## Styles

| Style | Selectors | Font | Size | Weight | Line height | Letter spacing |
|---|---|---|---|---|---|---|
| Heading 1 | `h1`, `.type-h1`, `.prose h1` | primary | `5.625rem` (90px) | 400 | 130% | -2% |
| Heading 2 | `h2`, `.type-h2`, `.prose h2` | primary | `3.75rem` (60px) | 400 | 130% | none |
| Heading 3 | `h3`, `.type-h3`, `.prose h3` | secondary | `2.125rem` (34px) | 600 | 130% | -5% |
| Heading 4 | `h4`, `.type-h4`, `.prose h4` | secondary | `1.5rem` (24px) | 500 | 140% | -5% |
| Heading 5 | `h5`, `.type-h5`, `.prose h5` | secondary | `1rem` (16px) | 700 | 150% | -2% |
| Heading 6 (pronouns) | `h6`, `.type-h6`, `.prose h6` | primary | `1.038rem` (16.611px) | 400 | 100% | -5% |
| Body | `p`, `.type-body`, `.prose p` | secondary | `1rem` (16px) | 400 | 150% | -2% |
| Caption | `.type-caption` | secondary | `0.875rem` (14px) | 400 | 150% | -2% |
| Focus | `.type-focus` | secondary | `1.4375rem` (23px) | 400 | 100% | -5% |

"primary" is `var(--font-primary)` and "secondary" is `var(--font-secondary)`. See [FONTS.md](FONTS.md).

## Usage

- Use the semantic element when it fits (`<h2>`, `<p>`). It picks up its style automatically.
- When the look and the meaning differ, use the class: `<h2 className="type-h4">` gives an h2 for the document outline that looks like an h4.
- Badges in the BadgePile (Focus List block): `.type-focus` (class only, no element or `.prose` mapping).
- Captions and other small text: `.type-caption`.
- Don't restyle type with ad-hoc Tailwind (`text-[34px] font-semibold tracking-…`). If the design needs a style that doesn't exist, add it to the typescale (and Figma) rather than one-off overriding it.
- `@layer base` resets `font-size` and `font-weight` on `h1`–`h6` (`unset`). The `@layer components` rules then win over that reset.

## Unit conventions

These are deliberate. Keep them when editing or adding styles:

- **font-size: `rem`**, converted from the Figma px value at 16px = 1rem.
- **line-height: `%`**, taken directly from Figma.
- **letter-spacing: `%`**, taken directly from Figma's percent value (e.g. `-2%`). In CSS, a percentage letter-spacing is relative to the font size, the same as Figma's, so it scales with the type.
- No px-conversion comments next to values.

## Responsive sizes (not active yet)

Type is currently a fixed size at every viewport. Each `font-size` has a commented-out
fluid version directly below it, using this formula:

```css
font-size: clamp(MIN, MIN + ((100vw - 20rem) / 44) * (MAX - MIN), MAX);
```

- It scales linearly from a `20rem` (320px) viewport to a `64rem` (1024px) viewport. `(100vw - 20rem) / 44` equals `1rem` at 64rem, so the multiplier is just `MAX - MIN`.
- `MAX` is the current desktop size.
- The current `MIN` values are **placeholders** (rough ratios of desktop), not from the design. Replace them once mobile type is designed in Figma.
- To activate one, swap the fixed `font-size` for the `clamp()` line. Use the same formula for any new styles.

## Changing the typescale

1. Change it in Figma first (or confirm the Figma value).
2. Update `globals.css` using the unit conventions above.
3. Update the table in this file and the style list in [../SKILL.md](../SKILL.md).
