# Implement custom Lexical rich-text serialization (Payload 3.x)

**Goal:** Replace Payload's default `RichText` + `jsxConverters` rendering with a manual
recursive **walker** (`serializeLexical`) that renders a Lexical `editorState` to React. This
gives you per-node control over output markup (e.g. render underline as `<u>` instead of a
styled `<span>`).

**Applies to:** any Payload 3.x app that has `@payloadcms/richtext-lexical` installed (the
stock `blank` template does). Verified against `payload@3.95.0`.

**You will create exactly three files** under `src/components/RichText/`. The base version below
compiles against a stock editor with no custom blocks. (Custom-block support is an optional
add-on at the end.) Do not edit any other file to make the base compile.

---

## Step 1 — `src/components/RichText/nodeFormat.ts`

Lexical stores a text node's marks as a bitmask on `node.format`. Create this file with the
bit constants, verbatim:

```ts
export const IS_BOLD = 1
export const IS_ITALIC = 1 << 1
export const IS_STRIKETHROUGH = 1 << 2
export const IS_UNDERLINE = 1 << 3
export const IS_CODE = 1 << 4
export const IS_SUBSCRIPT = 1 << 5
export const IS_SUPERSCRIPT = 1 << 6
```

---

## Step 2 — `src/components/RichText/serialize.tsx`

The walker. Create it with exactly this content:

```tsx
import React, { Fragment, JSX } from 'react'
import { DefaultNodeTypes } from '@payloadcms/richtext-lexical'

import {
  IS_BOLD,
  IS_CODE,
  IS_ITALIC,
  IS_STRIKETHROUGH,
  IS_SUBSCRIPT,
  IS_SUPERSCRIPT,
  IS_UNDERLINE,
} from './nodeFormat'

// Base supports all default Lexical nodes. To also render custom BlocksFeature blocks, see
// "Optional — supporting custom blocks" below (it extends this union and adds the dispatch).
export type NodeTypes = DefaultNodeTypes

const internalDocToHref = (doc?: { value?: unknown } | null): string => {
  const value = doc?.value
  const slug =
    value && typeof value === 'object' && 'slug' in value
      ? (value as { slug?: string }).slug
      : undefined
  return slug ? `/${slug}` : '#'
}

export function serializeLexical({ nodes }: { nodes: NodeTypes[] }): JSX.Element {
  return (
    <Fragment>
      {nodes?.map((node, index): JSX.Element | null => {
        if (node == null) {
          return null
        }

        if (node.type === 'text') {
          let text = <React.Fragment key={index}>{node.text}</React.Fragment>
          if (node.format & IS_BOLD) text = <strong key={index}>{text}</strong>
          if (node.format & IS_ITALIC) text = <em key={index}>{text}</em>
          if (node.format & IS_STRIKETHROUGH)
            text = (
              <span key={index} style={{ textDecoration: 'line-through' }}>
                {text}
              </span>
            )
          if (node.format & IS_UNDERLINE) text = <u key={index}>{text}</u>
          if (node.format & IS_CODE) text = <code key={index}>{node.text}</code>
          if (node.format & IS_SUBSCRIPT) text = <sub key={index}>{text}</sub>
          if (node.format & IS_SUPERSCRIPT) text = <sup key={index}>{text}</sup>
          return text
        }

        const serializedChildrenFn = (node: NodeTypes): JSX.Element | null => {
          if (!('children' in node) || node.children == null) {
            return null
          }
          // Lexical omits `checked: false` on unchecked check-list items; backfill it.
          if (node?.type === 'list' && node?.listType === 'check') {
            for (const item of node.children) {
              if ('checked' in item && !item?.checked) {
                item.checked = false
              }
            }
          }
          return serializeLexical({ nodes: node.children as NodeTypes[] })
        }

        const serializedChildren = 'children' in node ? serializedChildrenFn(node) : ''

        switch (node.type) {
          case 'linebreak': {
            return <br key={index} />
          }
          case 'paragraph': {
            const className =
              node.format === 'center'
                ? 'text-center'
                : node.format === 'right'
                  ? 'text-right'
                  : undefined
            const children =
              node.children && node.children.length > 0 ? serializedChildrenFn(node) : <br />
            return (
              <p className={className} key={index}>
                {children}
              </p>
            )
          }
          case 'heading': {
            const Tag = node?.tag
            const className =
              node.format === 'center'
                ? 'text-center'
                : node.format === 'right'
                  ? 'text-right'
                  : undefined
            return (
              <Tag className={className} key={index}>
                {serializedChildren}
              </Tag>
            )
          }
          case 'list': {
            const Tag = node?.tag
            return (
              <Tag
                className={node.listType === 'bullet' ? 'list-disc' : 'list-decimal'}
                key={index}
              >
                {serializedChildren}
              </Tag>
            )
          }
          case 'listitem': {
            if (node?.checked != null) {
              return (
                <li
                  aria-checked={node.checked ? 'true' : 'false'}
                  role="checkbox"
                  tabIndex={-1}
                  value={node?.value}
                  key={index}
                >
                  {serializedChildren}
                </li>
              )
            }
            return (
              <li key={index} value={node?.value}>
                {serializedChildren}
              </li>
            )
          }
          case 'quote': {
            return <blockquote key={index}>{serializedChildren}</blockquote>
          }
          case 'link': {
            const fields = node.fields
            const href =
              fields.linkType === 'internal' ? internalDocToHref(fields.doc) : (fields.url ?? '#')
            return (
              <a
                key={index}
                href={href}
                {...(fields.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {serializedChildren}
              </a>
            )
          }
          case 'horizontalrule': {
            return <hr key={index} />
          }
          // These only appear if you enable them via `rootFeatures`. Left inactive.
          case 'upload':
          case 'relationship':
          case 'tab': {
            return <Fragment key={index} />
          }
          default:
            return null
        }
      })}
    </Fragment>
  )
}
```

---

## Step 3 — `src/components/RichText/index.tsx`

The wrapper component you render in pages. Create it with exactly this content:

```tsx
import React from 'react'
import { type DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

import { serializeLexical, type NodeTypes } from './serialize'

type Props = {
  data: DefaultTypedEditorState
} & React.HTMLAttributes<HTMLDivElement>

export default function RichText(props: Props) {
  const { className, data, ...rest } = props
  if (!data?.root?.children) {
    return null
  }
  return (
    <div className={className} {...rest}>
      {serializeLexical({ nodes: data.root.children as NodeTypes[] })}
    </div>
  )
}
```

---

## Step 4 — Use it (integration)

Render any Lexical field with it. Example in a React Server Component page, where `doc` is a
document you fetched that has a `content` richText field:

```tsx
import RichText from '@/components/RichText'

// ...
<RichText data={doc.content} />
```

If the project has no richText field yet, add one to any collection:

```ts
import { lexicalEditor } from '@payloadcms/richtext-lexical'
// inside a collection's `fields`:
{ name: 'content', type: 'richText', editor: lexicalEditor() }
```

---

## Step 5 — Verify

From the project root:

```bash
npx tsc --noEmit
```

**Success =** no type errors introduced by the three new files. (If the project already had
unrelated baseline errors, there must be no *new* ones in `src/components/RichText/**`.)

Expected behavior once rendered: paragraphs → `<p>`, headings → `<h1>`–`<h6>`, bullet/number
lists → `<ul>`/`<ol>`, quotes → `<blockquote>`, links → `<a>`, and the text marks map to
`<strong>`/`<em>`/`<u>`/`<code>`/`<sub>`/`<sup>` plus a line-through `<span>`.

---

## Optional — supporting custom blocks

The base walker renders all **default** Lexical nodes. If your editor uses `BlocksFeature`
(custom `blocks` and/or `inlineBlocks`), add support by changing **both** the type union **and**
the dispatch — together. (`'block'`/`'inlineBlock'` are NOT in `DefaultNodeTypes`, so adding a
`node.type === 'block'` check without extending the union is a type error.)

1. Extend the imports and the `NodeTypes` union in `serialize.tsx`:

```tsx
import {
  DefaultNodeTypes,
  SerializedBlockNode,
  SerializedInlineBlockNode,
} from '@payloadcms/richtext-lexical'
import type { YourBlock as YourBlockProps, YourInline as YourInlineProps } from '@/payload-types'

export type NodeTypes =
  | DefaultNodeTypes
  | SerializedBlockNode<YourBlockProps>
  | SerializedInlineBlockNode<YourInlineProps>
```

2. Add the dispatch **immediately before** `switch (node.type) {`, rendering your own block
   components:

```tsx
if (node.type === 'block') {
  const block = node.fields
  switch (block?.blockType) {
    case 'yourBlock':
      return <YourBlock key={index} {...block} />
    default:
      return null
  }
}

if (node.type === 'inlineBlock') {
  const block = node.fields
  switch (block?.blockType) {
    case 'yourInlineBlock':
      return <YourInlineBlock key={index} {...block} />
    default:
      return null
  }
}
```

---

## Why a walker (the payoff)

Each node's markup is now a single line you own. To change how **underline** renders, edit one
line in `serialize.tsx`:

```tsx
// black-highlight-block style instead of a plain underline:
if (node.format & IS_UNDERLINE) text = <u key={index}>{text}</u>   // then style `u` in CSS
```

The default `jsxConverters` approach hides this inside Payload's defaults and is awkward to
override — that is the whole reason to switch to the walker.
