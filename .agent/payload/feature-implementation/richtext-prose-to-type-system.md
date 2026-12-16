# Phase 4 — Replace `prose` with the `type-*` system in RichText

A future-agent guide for swapping the RichText renderer off Tailwind Typography (`prose`)
and onto this project's own `type-*` typography system — the way the reference repos
(Cascadia / Payblocks) do it. Written so you don't have to re-read the source codebases.

> Prerequisite: the manual `serializeLexical` walker from Phases 1–3 is in place
> (`src/components/RichText/serialize.tsx` + `index.tsx` + `nodeFormat.ts`).

---

## 1. How styling works today

Two layers, both in play:

1. **`src/components/RichText/index.tsx`** wraps output in a `prose` container:
   `cn('payload-richtext', { 'mx-auto prose md:prose-md': enableProse }, className)`.
2. **`src/app/(frontend)/globals.css`** (`@layer components`) defines typography as grouped
   selectors — e.g.:
   ```css
   h1, .type-h1, .prose h1 { font-family: var(--font-primary); font-size: 5.625rem; ... }
   p,  .type-body, .prose p  { font-family: var(--font-secondary); font-size: 1rem; ... }
   ```

Key consequence: **bare element selectors (`h1`…`h6`, `p`) are styled globally**, so headings
and paragraphs already get the right fonts *with or without* `prose`. What `prose` adds on top
is everything the bare tags and `.type-*` classes do **not** cover (see §4): vertical spacing,
list markers/indent, blockquote, links, code, etc.

The walker emits bare semantic HTML (`<p>`, `<h2>`, `<ul>`, `<a>`, `<blockquote>`…) with no
typography classes, relying on the wrapper + global rules. That's the current parity story.

---

## 2. Goal

Drop `prose` and instead apply `type-*` classes explicitly per element inside the walker —
the Cascadia approach — so typography is driven entirely by this project's system and is
tunable per-usage.

**Reference:** Cascadia `src/components/RichText/serialize.tsx` — its `defaultStyles` map and
the `overrideStyle` / `extendStyle` merge logic (roughly lines 48–91), and how each node case
applied `mergedStyles?.[tag]` to the element's `className`.

---

## 3. Steps

1. **Stop applying prose.** In `index.tsx`, drop `'mx-auto prose md:prose-md'` from the
   wrapper (keep `payload-richtext`, `container`/`max-w-none`). Optionally add back a
   `mx-auto max-w-*` for measure.
2. **Add a style map to `serialize.tsx`** mirroring Cascadia's `defaultStyles`:
   ```ts
   const defaultStyles = {
     h1: 'type-h1 mb-4', h2: 'type-h2 mb-4', h3: 'type-h3 mb-3', h4: 'type-h4 mb-2',
     h5: 'type-h5 mb-2', h6: 'type-h6 mb-2',
     p: 'type-body mb-3', li: 'type-body',
     // add as you flesh out §4: a, blockquote, ul, ol, code
   }
   ```
3. **Apply per element** in each case: `className={cn(defaultStyles[tag], alignmentClass)}`.
   Headings/paragraphs: `defaultStyles[Tag]` / `defaultStyles.p`. Lists: wrapper spacing +
   markers. Listitems: `defaultStyles.li`.
4. **(Optional) Re-add per-usage tuning.** Port Cascadia's `overrideStyle` (replaces defaults)
   and `extendStyle` (merges via `cn`) props through `RichText` → `serializeLexical`, if you
   want callers to adjust styling the way Cascadia does. Skip if you don't need it.
5. **Clean up `globals.css`.** Once nothing renders inside `.prose`, you can remove the
   `.prose <tag>` selectors from the grouped rules (leave the bare-tag and `.type-*` selectors).
   Leave them if anything else on the site still uses `prose`.

---

## 4. What the `type-*` system is missing (bolster it)

Today `type-*` only sets **fonts** (family, size, weight, line-height, letter-spacing) for
`type-h1`–`type-h6`, `type-body`, `type-caption`. `prose` is currently covering everything
below. To match Cascadia/Payblocks' more fleshed-out typography, add:

| Gap | What's needed | Notes |
|-----|---------------|-------|
| **Vertical spacing** | margins / rhythm between blocks | `type-*` has none; Cascadia bakes `mb-*` into its style map (step 2). Decide: in the map, or new `type-*` rules. |
| **Lists** | markers + indent + item spacing | e.g. `list-disc`/`list-decimal`, `ps-7`, `space-y-*` (Cascadia: `mt-4 mb-2 space-y-3 ps-7`). |
| **Blockquote** | border / padding / italic | no `type-*` or bare-tag rule exists. |
| **Links** | color + underline + hover | `<a>` has no global rule; `prose` currently styles links. Add a `type-link` or style in the walker. |
| **Inline code / code block** | mono font, background, padding | no rule today. |
| **Images / `<hr>`** | spacing, max-width, divider style | relevant if you finalize the `upload`/`horizontalrule` nodes. |
| **`type-caption` wiring** | it exists but isn't mapped to any node | use for figure/media captions. |
| **`h5`/`h6`** | already defined here; Cascadia only mapped h1–h4 | map them if the editor enables those sizes. |

Good order: spacing first (biggest visual gap), then lists, then links/blockquote/code.

---

## 5. Verification

- `pnpm exec tsc --build` clean.
- Compare a representative richtext field (e.g. Media caption, a Work content body) before/after
  — headings/paragraphs should be unchanged (bare-tag rules), the differences will be spacing,
  lists, links, quotes, and code.
- Confirm nothing else on the site depended on the `.prose` selectors before deleting them.
