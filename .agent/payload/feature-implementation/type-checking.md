# Type-checking a Payload project reliably

A short workflow reference — how to type-check, and when to regenerate types. (Nothing to build
here; this is guidance.)

---

## Type-check

Run TypeScript directly:

```bash
npx tsc --noEmit
```

If the project uses TypeScript **project references** (its `tsconfig.json` has `"composite": true`
and/or a `"references"` array), use the build mode instead:

```bash
npx tsc --build
```

Use it **plain** — just `tsc --build`.

## Avoid `tsc --build --force`

`--force` discards incremental build info and rebuilds every project from scratch. On a large
Payload app this is slow and, on some setups, unstable (it can crash mid-run). Prefer plain
`tsc --build` (or `tsc --noEmit`) and let incremental caching do its job. Only reach for `--force`
if the build info is genuinely corrupt (e.g. after a toolchain change), and expect it to be slow.

## Regenerate types only when the schema changes

`payload generate:types` rewrites `src/payload-types.ts` by loading the whole Payload config. It
is slow and is needed **only** when you change collections, globals, or fields — not on every
type-check. Note that `tsc` does not run it, and `next dev` does not type-check your code. So:

- **Changed a field / collection / global?** → `payload generate:types`, then `tsc`.
- **Changed only component / TS code?** → just `tsc` (types are already current).

Running `generate:types` on every check wastes minutes for no benefit; skipping it after a schema
change means `tsc` validates against stale types.
