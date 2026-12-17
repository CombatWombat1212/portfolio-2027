# A shared `type-*` typography scale (Tailwind v4)

**Goal:** define each text style **once** and apply it three ways from one source of truth — via
the bare semantic tag, a `.type-*` utility class, or inside a `.prose` container. (This is the
Cascadia-style approach.)

**Prerequisite:** Tailwind CSS v4 (uses `@theme` and `@layer components`). If your stock Payload
app has no Tailwind, add it first. This is a CSS guide — there is nothing to type-check.

---

## The idea

Attach each rule to three selectors at once: the **element**, a `.type-X` **class**, and
`.prose element`. The payoff:

- Bare `<h1>`/`<p>` are styled globally — ideal for rich text that emits plain semantic tags.
- `.type-h1` etc. let you give any element a heading's look without being that element.
- `.prose …` descendant styling still works if you use Tailwind Typography.

One definition, three ways to reach it — so they never drift apart.

---

## 1. Fonts (`@theme`)

```css
@theme {
  --font-primary: var(--font-your-display), serif;
  --font-secondary: var(--font-your-body), sans-serif;
}
```

## 2. The scale (`@layer components`)

Sample values — adjust to your design. The point is the grouped selectors, not the numbers.

```css
@layer components {
  h1, .type-h1, .prose h1 {
    font-family: var(--font-primary);
    font-size: 5.625rem;
    font-weight: 400;
    line-height: 130%;
    letter-spacing: -0.02em;
  }
  h2, .type-h2, .prose h2 {
    font-family: var(--font-primary);
    font-size: 3.75rem;
    font-weight: 400;
    line-height: 130%;
  }
  h3, .type-h3, .prose h3 {
    font-family: var(--font-secondary);
    font-size: 2.125rem;
    font-weight: 600;
    line-height: 130%;
    letter-spacing: -0.05em;
  }
  h4, .type-h4, .prose h4 {
    font-family: var(--font-secondary);
    font-size: 1.5rem;
    font-weight: 500;
    line-height: 140%;
    letter-spacing: -0.05em;
  }
  h5, .type-h5, .prose h5 {
    font-family: var(--font-secondary);
    font-size: 1rem;
    font-weight: 700;
    line-height: 150%;
  }
  h6, .type-h6, .prose h6 {
    font-family: var(--font-primary);
    font-size: 1.038rem;
    font-weight: 400;
    line-height: 100%;
  }
  p, .type-body, .prose p {
    font-family: var(--font-secondary);
    font-size: 1rem;
    font-weight: 400;
    line-height: 150%;
  }
  .type-caption {
    font-family: var(--font-secondary);
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 150%;
  }
}
```

## 3. Use it

- **Rich text / semantic HTML:** nothing to do — `<h2>`, `<p>` are already styled.
- **Any element as a heading:** `<div className="type-h3">…</div>`.
- **Captions:** `<span className="type-caption">…</span>`.
- **Tailwind Typography:** wrap content in `prose` and the same rules apply.

---

## What the base scale does NOT include

It sets **fonts only** (family / size / weight / line-height / letter-spacing). It does **not**
set vertical spacing/margins, list markers/indent, blockquote, link, or inline-code styling — in
a `prose` container, Tailwind Typography supplies those.

If you render rich text **without** `prose` (applying `type-*` per element instead — see
`serialization.md` and any prose→type-* guide), you must add those yourself: margins for rhythm,
`list-disc`/`list-decimal` + indent for lists, and rules for blockquote, links, and code. Add
them either as extra `@layer components` rules or as classes in your rich-text walker.
