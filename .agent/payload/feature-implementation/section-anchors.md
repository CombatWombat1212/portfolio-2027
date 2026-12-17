# In-page section anchors: `sectionId` on blocks + `#section` on links (Payload 3.x)

**Goal:** give any block an optional anchor **id**, and let internal links target it, so a link
can point at `/about#team` and the browser scrolls to that block.

**Applies to:** any Payload 3.x app. **Part A** (below) is portable, copy-paste, and type-checks
on a stock install. **Part B** wires it into your own blocks/links (adapt to your schema).
**Part C** is an optional admin convenience that is coupled to your collections.

---

## Part A — Portable core files (create these verbatim)

> Create any parent folders that don't already exist (`src/fields/sectionId/`, `src/utilities/`).

### A1 — `src/fields/sectionId/slugify.ts`

```ts
export const slugify = (val: string): string =>
  val
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '')
    .toLowerCase()
```

### A2 — `src/fields/sectionId/field.ts`

A reusable field you add to any block or collection to expose a "Section ID".

```ts
import type { Field } from 'payload'

export const sectionId = (): Field => ({
  name: 'sectionId',
  type: 'text',
  label: 'Section ID',
  admin: {
    description: 'Optional anchor id for linking to this block, e.g. "pricing".',
  },
})
```

### A3 — `src/utilities/anchorHref.ts`

Appends `#section` to an href when present. Used wherever you render a link.

```ts
export const withAnchor = (href: string, section?: string | null): string =>
  section ? `${href}#${section}` : href
```

**Verify Part A:** from the project root, `npx tsc --noEmit` must report no new errors in
`src/fields/sectionId/**` or `src/utilities/anchorHref.ts`.

---

## Part B — Wire it into your app (adapt to your schema)

### B1 — Add the field to each block

In every block config where an anchor target makes sense:

```ts
import { sectionId } from '@/fields/sectionId/field'

export const MyBlock = {
  slug: 'myBlock',
  fields: [
    sectionId(),
    // ...your other fields
  ],
}
```

### B2 — Render the anchor id on the block wrapper

In your blocks renderer, slugify the `sectionId` and set it as the wrapper `id` (fall back to
the block's own id so every block is still addressable):

```tsx
import { slugify } from '@/fields/sectionId/slugify'

const anchorId = block.sectionId ? slugify(block.sectionId) : block.id || undefined

return (
  <div id={anchorId} key={index}>
    {/* ...render the block... */}
  </div>
)
```

### B3 — Add a `section` field to your link field

In your link field definition, add a `section` text field shown only for internal links:

```ts
{
  name: 'section',
  type: 'text',
  admin: {
    condition: (_, siblingData) => siblingData?.type === 'reference',
  },
  label: 'Anchor (optional)',
}
```

### B4 — Append the anchor when rendering the link

Where you build the href for an internal link, append the section with the helper from A3:

```tsx
import { withAnchor } from '@/utilities/anchorHref'

// after you've computed `href` for an internal reference:
const finalHref = type === 'reference' ? withAnchor(href, section) : href
```

---

## Part C — Optional: auto-list anchors in the admin UI

Instead of typing the anchor by hand (B3), you can replace the `section` field's input with a
dropdown that lists the `sectionId`s of the blocks on the **referenced** page. This is coupled
to your schema: it assumes a collection (here `pages`) with a blocks array field (here
`layout`). **It will not type-check on a stock blank template** (there is no `pages` collection),
so treat it as an adapt-and-add step, not part of Part A's check.

Point the field at a custom component:

```ts
{
  name: 'section',
  type: 'text',
  admin: {
    condition: (_, siblingData) => siblingData?.type === 'reference',
    components: { Field: { path: '@/components/SectionSelect' } },
  },
}
```

Server component — `src/components/SectionSelect/index.tsx` (adapt `pages` / `layout`):

```tsx
import * as React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

import SectionSelectClient, { type OptionsData } from './index.client'
import { slugify } from '@/fields/sectionId/slugify'

const SectionSelect: React.FC<any> = async (data) => {
  const payload = await getPayload({ config: configPromise })
  const pages = await payload.find({ collection: 'pages', draft: false, limit: 1000, overrideAccess: false })

  const optionsByPageId = pages?.docs.reduce((acc, page) => {
    if (!page.id) return acc
    acc[page.id] = (page.layout ?? []).map((block: any, i: number) => ({
      label: `Section ${i + 1} (${block?.sectionId || block?.blockName || block?.blockType})`,
      value: block?.sectionId ? slugify(block.sectionId) : block?.id!,
    }))
    return acc
  }, {} as OptionsData)

  return <SectionSelectClient path={data.path} options={optionsByPageId} />
}

export default SectionSelect
```

Client component — `src/components/SectionSelect/index.client.tsx`:

```tsx
'use client'
import * as React from 'react'
import { useEffect, useState } from 'react'
import { SelectInput, useField, useWatchForm } from '@payloadcms/ui'

export type OptionsData = Record<string, { label: string; value: string }[]>

type CustomSelectProps = { path: string; options: OptionsData }

const SectionSelect: React.FC<CustomSelectProps> = ({ path, options }) => {
  const { getDataByPath } = useWatchForm()
  const formState: { reference?: { value?: string } } = getDataByPath(path.replace(/\.section$/, ''))
  const { value, setValue } = useField<string>({ path })

  const [initialRender, setInitialRender] = useState(true)
  useEffect(() => { setInitialRender(false) }, [])
  useEffect(() => {
    if (!initialRender) setValue('')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formState?.reference?.value])

  if (!formState?.reference?.value) return <></>
  if (!options[formState.reference.value]) return <></>

  return (
    <div className="field-type select">
      <label className="field-label">Anchor (optional)</label>
      <SelectInput
        key={formState.reference.value + value}
        path={path}
        name={path}
        options={options[formState.reference.value] || []}
        value={value}
        onChange={(e) => setValue((e as any)?.value || '')}
      />
    </div>
  )
}

export default SectionSelect
```

Notes: the server component resets the anchor when the referenced page changes, and only shows
options for the page currently selected in the sibling `reference` field. Replace `pages`/`layout`
with your collection and blocks-field names, and make sure those blocks expose `sectionId` (A2 +
B1) so there is something to list.
