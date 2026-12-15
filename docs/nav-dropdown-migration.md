# Nav Dropdown / Submenu — Migration Playbook

A future-agent playbook for adding **CMS-driven dropdown (submenu) navigation** to the
Header of this project. The pattern is ported from two reference Payload codebases that
both implement it identically:

- `Cascadia/cascadia-web` → `src/globals/Header/navbar/navbar.config.ts` + `src/fields/submenu.ts`
- `Payblocks v2.5.1` → same file layout (identical approach)

This doc exists because the feature was built once, reviewed, and then intentionally
shelved. Everything needed to rebuild it faithfully is below. Nothing from this feature is
currently in the codebase — `master` does **not** contain it.

---

## 1. What the feature is

The nav is **not** a flat list of links. Each nav row is one of several *block types*, so a
single row can be either a plain link **or** a labelled group of sublinks (a dropdown).

In Payload terms: the Header's `navItems` field changes from `type: 'array'` (rows of
`{ link }`) to `type: 'blocks'` with two block types:

- **`link`** — a single top-level link, no dropdown.
- **`sub`** — a dropdown: a trigger `label` plus a `subitems` array, each subitem being a
  full `link()` with an optional `description` blurb.

The frontend branches on `item.blockType`: `'link'` renders a `CMSLink`; `'sub'` renders a
dropdown (trigger + panel of sublinks). The schema is component-agnostic — it just models
"a nav row that is either a link or a labelled set of sublinks." How the dropdown looks and
behaves is a separate concern (see Phase 2).

### Why `sub` is a separate file but `link` is defined inline

In the source `navbar.config.ts`, the `link` block is written **inline** inside the
`blocks: [...]` array, while the larger/shared `submenuBlock` is **extracted** to
`src/fields/submenu.ts` and imported. Mirror that:

- Inline a block when it's used in exactly one place and is trivial (our `link`).
- Extract to a file when it's larger or reused (our `sub`).

A block needs a `slug` because that string is stored as `blockType` on every saved row and
is the discriminator Payload keys the union on — it's the block's identity, not a label.

---

## 2. How to work through this (staged process)

Do this in **reviewable stages**, one coherent task per stage, and **stop after each stage
for review**. Each stage should leave the project type-clean before moving on. Rules of the
road that were agreed for this project:

- **Type-check with plain `pnpm exec tsc --build`.** Do *not* use `--force` (slow, crashes
  here) and don't chain `&& echo ...` noise.
- **Regenerate Payload types with `pnpm generate:types` only when the schema changed** — it's
  the slow step (minutes). `tsc` does not type-check these on its own during `next dev`, so a
  schema change can look fine in dev yet fail a real `tsc --build`.
- Only fix type errors **you introduce**; don't "fix" pre-existing ones unless asked.
- **No self-referential code comments** (no "Phase 1 / we'll do X in Phase 2" notes in the
  source). Documenting stages belongs here, not in the code.

---

## 3. Phase 1 — Schema & data

Goal: the schema and seed data, type-clean. No real dropdown UI yet.

### 3a. Create `src/fields/submenu.ts`

```ts
import type { Block } from 'payload'

import { link } from '@/fields/link'

export const submenuBlock: Block = {
  slug: 'sub',
  labels: {
    plural: 'Dropdowns',
    singular: 'Dropdown',
  },
  fields: [
    {
      name: 'label',
      type: 'text',
      required: true,
    },
    {
      name: 'subitems',
      type: 'array',
      label: 'Sub Navigation Items',
      required: true,
      minRows: 1,
      maxRows: 10,
      hooks: {
        // Payload keeps a row in the submitted data even after it has been "removed" in the
        // admin UI. The orphaned row is flagged with `_status: 'deleted'`, but validation
        // still runs on it and throws spurious "required" errors on nested fields like
        // `link.label`. Strip deleted/empty rows before validation so the rules only apply
        // to rows the user actually kept. (Ported from Cascadia's submenu.ts.)
        beforeValidate: [
          ({ value }) => {
            if (Array.isArray(value)) {
              return value.filter((row) => {
                if (row?._status === 'deleted') return false
                const link = row?.link
                return Boolean(link?.label || link?.reference || link?.url)
              })
            }
            return value
          },
        ],
      },
      fields: [
        link({
          appearances: false,
        }),
        {
          name: 'description',
          type: 'text',
        },
      ],
    },
  ],
}
```

**Adaptations from source (deliberate, keep them):**
- Dropped the source's `icon()` field — this project has no `Icon` component.
- Dropped `localized: true` — this project has no localization.
- Renamed the source's `Description` field to lowercase `description`.
- Kept `slug: 'sub'` to match the source so render logic can be lifted too.

### 3b. Convert `navItems` in `src/Header/config.ts`

Add the import and change `navItems` from an array to a blocks field:

```ts
import { link } from '@/fields/link'
import { submenuBlock } from '@/fields/submenu'
// ...
{
  name: 'navItems',
  type: 'blocks',
  maxRows: 6,
  admin: {
    initCollapsed: true,
  },
  blocks: [
    {
      slug: 'link',
      fields: [
        link({
          appearances: false,
        }),
      ],
    },
    submenuBlock,
  ],
},
```

Note: the old array field had `admin.components.RowLabel: '@/Header/RowLabel#RowLabel'`.
**Remove it** — a `blocks` field labels each row by its block type, so a RowLabel component
is not used here.

### 3c. Delete the now-orphaned `src/Header/RowLabel.tsx`

It's only referenced by the field removed in 3b. (In this repo it wasn't even present in
`importMap.js`, so deleting it needs no importmap regen. If a future state does register it,
also drop its entry or run `pnpm generate:importmap`.)

### 3d. Fix the latent bug in `src/Footer/RowLabel.tsx`

This file is wired to the **Footer's** `navItems` but is typed against **`Header['navItems']`**
(a copy-paste bug):

```ts
// before
import { Header } from '@/payload-types'
const data = useRowLabel<NonNullable<Header['navItems']>[number]>()
// after
import { Footer } from '@/payload-types'
const data = useRowLabel<NonNullable<Footer['navItems']>[number]>()
```

It compiles today only because `Header['navItems']` and `Footer['navItems']` happen to have
the same shape. The moment the Header's `navItems` becomes a blocks union (3b), this file
stops compiling. Fixing it to use `Footer['navItems']` is correct regardless.

### 3e. Update the header seeds

Each Header `navItems` row must now carry a `blockType`. The **Footer** `navItems` is still a
plain array — leave it untouched.

- `src/endpoints/seed/index.ts` — the header `navItems` rows (`Work`, `Contact`): add
  `blockType: 'link',` to each `{ link: {...} }` row.
- `src/endpoints/seed/initial.ts` — the header `navItems` rows (`Work`, `Fun`, `Me`): same,
  e.g. `{ blockType: 'link', link: ref(home.id, 'Work', 'work') }`.

### 3f. Keep the frontend compiling (`src/Header/Nav/index.tsx`)

Changing `navItems` to blocks breaks the old `navItems.map(({ link }) => ...)`. Minimum
baseline — **unstyled, functional boilerplate**, no dropdown behavior yet:

```tsx
{navItems.map((item, i) => {
  if (item.blockType === 'link') {
    return <CMSLink key={i} {...item.link} appearance="link" />
  }

  if (item.blockType === 'sub') {
    return (
      <div key={i}>
        <span>{item.label}</span>
        {item.subitems?.map((subitem, j) => (
          <CMSLink key={j} {...subitem.link} />
        ))}
      </div>
    )
  }

  return null
})}
```

### 3g. Regenerate + type-check

```
pnpm generate:types
pnpm exec tsc --build
```

Stop here for review.

---

## 4. Phase 2 — Dropdown UI

Replace the Phase 1 `sub` boilerplate in `src/Header/Nav/index.tsx` with a real dropdown:

- The `label` becomes a trigger that reveals its `subitems` on hover/focus (desktop) and
  expands inline (mobile).
- Proper keyboard behavior: open/close, arrow-through items, Escape to close, focus
  management.
- Decide whether the per-subitem `description` line renders.

**The one real decision — the primitive:**

1. **Match the source:** add the Radix-based shadcn `navigation-menu` + `accordion`
   components and lift the source's `navbar1.tsx` markup (desktop `NavigationMenu`, mobile
   `Accordion`). Closest to the reference, but pulls in new UI dependencies.
2. **Roll a lightweight dropdown** in this project's own styling via a small open/close
   state toggle (or `<details>`). Minimal deps, but you write the a11y yourself.

Note: this project currently has only a small set of `src/components/ui/*` primitives
(button, card, input, select, checkbox, label, textarea, pagination) — **no `navigation-menu`
or `accordion`** — so option 1 means adding them.

The links already flow correctly: `CMSLink` is spread (`{...subitem.link}`), and because
`link()` in this repo includes the `section` anchor picker, sublinks get anchor-target
support for free.

Stop for review.

---

## 5. Phase 3 — Polish (optional)

- Keyboard/a11y hardening and focus trapping in the dropdown.
- Mobile accordion parity with desktop.
- Any admin-side niceties (e.g. a RowLabel-equivalent is not available for blocks, but block
  `labels` and the `label`/first-subitem can be surfaced via admin config if desired).

---

## 6. Verification checklist

- `pnpm generate:types` then `pnpm exec tsc --build` → clean.
- In the admin, the Header `navItems` field offers **Link** and **Dropdown** block choices.
- A `Dropdown` row requires a label and at least one subitem; removing a subitem row in the
  UI does not throw a false "required" error (the `beforeValidate` hook).
- Front end renders top-level links and, for dropdowns, the trigger + its sublinks.
- The Footer nav is unaffected.
