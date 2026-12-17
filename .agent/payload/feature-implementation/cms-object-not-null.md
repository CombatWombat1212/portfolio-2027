# `cmsObjectNotNull`: narrowing populated relationships (Payload 3.x)

**Goal:** one shared type guard to replace the scattered `typeof x === 'object'` checks people
write on relationship and upload fields.

**Why:** In generated Payload types, a relationship or upload field is typed as either the ID
(`string` or `number`, depending on the DB adapter) or the populated document, and it can also be
`null` or `undefined`. You only get the document when `depth` populates it, so components have to
narrow the type before they read fields. Inline checks drift: some forget `null` (and
`typeof null === 'object'`), some check only `!== 'string'`, and some repeat `x && typeof x === ...`.

---

## 1 — Create `src/utilities/cmsObjectNotNull.ts`

```ts
export const cmsObjectNotNull = <T extends object>(
  value: string | number | T | null | undefined,
): value is T => typeof value === 'object' && value !== null
```

- Include `number` in the param type even if your DB uses string IDs. Shared props (such as a media
  `resource` prop) are often typed `Doc | string | number | null`.
- It returns `true` only for a real object, so ID values and `null`/`undefined` all return `false`.

## 2 — Use it

**Filter a hasMany relationship down to populated docs** (the array becomes `T[]`):

```ts
const docs = (items ?? []).filter(cmsObjectNotNull)
```

**Narrow a single field:**

```ts
const image = cmsObjectNotNull(meta?.image) ? meta.image : null
if (cmsObjectNotNull(media)) caption = media.caption
```

**Skip unpopulated entries in a map:**

```ts
docs?.map((doc) => {
  if (!cmsObjectNotNull(doc)) return null
  // doc is the populated document here
})
```

**Chain with property access.** The guard narrows the value, so you no longer need `?.` on it:

```ts
cmsObjectNotNull(reference?.value) && reference.value.slug
cmsObjectNotNull(resource) && resource.mimeType?.includes('video')
```

## 3 — Replace existing checks

Search for the old patterns:

```bash
grep -rnE "typeof \w+(\?\.\w+)* (===|!==) '(object|string)'" src
```

Replace each match whose subject is a relationship or upload value. The table shows what each old
form becomes:

| Before | After |
| --- | --- |
| `x && typeof x === 'object'` | `cmsObjectNotNull(x)` |
| `typeof x === 'object' && x !== null` | `cmsObjectNotNull(x)` |
| `.filter((x) => typeof x === 'object' && x !== null)` | `.filter(cmsObjectNotNull)` |
| `if (typeof x === 'string') return null` | `if (!cmsObjectNotNull(x)) return null` |
| `x && typeof x === 'object' && 'url' in x` | `cmsObjectNotNull(x) && 'url' in x` (keep any extra checks) |

Rules:

- **Leave non-CMS checks alone.** Generic helpers such as a `deepMerge` `isObject` check, which
  also rules out arrays, are a different concern.
- **Leave commented-out code alone.**
- `typeof x === 'string'` becoming `!cmsObjectNotNull(x)` also starts skipping `null`. That's
  almost always what you want, but note it in your summary of the change.
- Import with the `@/utilities/cmsObjectNotNull` alias, or `./cmsObjectNotNull` from inside
  `src/utilities/`.

## 4 — Verify

Type-check (see `type-checking.md`). No schema changed, so you don't need to run
`payload generate:types`.
