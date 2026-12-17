# Nav dropdowns (menu items with sub-links)

**Goal:** a navigation list where each item is **either** a plain link **or** a dropdown that
expands to several sub-links.

**The core idea:** model "dropdown-ness" at the **block level**, never as a flag on a link. The nav
is a `blocks` field offering a `link` block and a `dropdown` block; the dropdown block holds a
nested `array` of links. (This is the common pattern in production Payload sites — a
`sub`/`submenu` block that contains links.) To go further, a dropdown's panel can hold richer content blocks instead of a
plain link list (a mega-menu) — see Part C.

---

## Part A — Portable core (create verbatim; this is what gets type-checked)

> Create the parent folder if it doesn't exist (`src/fields/`).

### A1 — `src/fields/navItems.ts`

```ts
import type { Field } from 'payload'

// One link row — reused by both the plain link block and each dropdown sub-link.
const linkFields: Field[] = [
  { name: 'label', type: 'text', required: true },
  { name: 'url', type: 'text', required: true },
  { name: 'newTab', type: 'checkbox', label: 'Open in new tab' },
]

export const navItems: Field = {
  name: 'navItems',
  type: 'blocks',
  blocks: [
    // A plain top-level link.
    { slug: 'link', fields: linkFields },
    // A dropdown: a label plus a list of sub-links.
    {
      slug: 'dropdown',
      fields: [
        { name: 'label', type: 'text', required: true },
        { name: 'subLinks', type: 'array', minRows: 1, fields: linkFields },
      ],
    },
  ],
}
```

### Verify (Part A)

From the project root:

```bash
npx tsc --noEmit
```

Expect no output and exit code 0.

---

## Part B — Wire it into your app

1. Add `navItems` to wherever your nav lives — typically a `Header` global:

   ```ts
   import type { GlobalConfig } from 'payload'
   import { navItems } from '../fields/navItems'

   export const Header: GlobalConfig = {
     slug: 'header',
     fields: [navItems],
   }
   ```

   Register the global in your Payload config's `globals` array, then run
   `payload generate:types`.

2. Render it (React Server Component example — no UI library required):

   ```tsx
   type LinkRow = { label: string; url: string; newTab?: boolean }
   type NavBlock =
     | ({ blockType: 'link' } & LinkRow)
     | { blockType: 'dropdown'; label: string; subLinks: LinkRow[] }

   function NavLink({ label, url, newTab }: LinkRow) {
     return (
       <a href={url} target={newTab ? '_blank' : undefined} rel={newTab ? 'noopener noreferrer' : undefined}>
         {label}
       </a>
     )
   }

   export function Nav({ items }: { items: NavBlock[] }) {
     return (
       <nav>
         {items.map((item, i) => {
           if (item.blockType === 'link') return <NavLink key={i} {...item} />
           return (
             <div key={i} className="group relative">
               <button type="button">{item.label}</button>
               {/* Panel — reveal on hover/focus/click with your own CSS or a menu primitive */}
               <ul className="hidden group-hover:block absolute">
                 {item.subLinks.map((sub, j) => (
                   <li key={j}>
                     <NavLink {...sub} />
                   </li>
                 ))}
               </ul>
             </div>
           )
         })}
       </nav>
     )
   }
   ```

   Any headless menu primitive handles open/close + accessibility (Radix `NavigationMenu`, shadcn
   `NavigationMenu`, Headless UI, or a `useState` toggle). On mobile, swap the hover panel for an
   accordion.

---

## Part C — Optional extensions

### Internal (reference) links

To let editors link to a content document instead of typing a URL, extend `linkFields` with a type
switch and a relationship. **This requires an existing collection** (e.g. `pages`), so it is *not*
part of the stock compile-test in Part A — replace `'pages'` with your collection's slug:

```ts
const linkFields: Field[] = [
  { name: 'label', type: 'text', required: true },
  {
    name: 'type',
    type: 'radio',
    defaultValue: 'reference',
    options: [
      { label: 'Internal', value: 'reference' },
      { label: 'Custom URL', value: 'custom' },
    ],
  },
  {
    name: 'reference',
    type: 'relationship',
    relationTo: 'pages', // ← your content collection's slug
    maxDepth: 1,
    admin: { condition: (_, siblingData) => siblingData?.type === 'reference' },
  },
  {
    name: 'url',
    type: 'text',
    admin: { condition: (_, siblingData) => siblingData?.type === 'custom' },
  },
  { name: 'newTab', type: 'checkbox', label: 'Open in new tab' },
]
```

Resolve the href at render time: for `type === 'reference'`, build it from the related doc
(e.g. `` `/${reference.slug}` ``); for `type === 'custom'`, use `url`.

### Mega-menu (rich dropdown panels)

For panels richer than a link list, swap the dropdown's `subLinks` array for a nested `blocks`
field whose block types are your content blocks (card grid, feature list, featured banner, …), and
render each via a block-switch component. It's the same pattern one level deeper — `navbar4` in the
reference projects does exactly this.
