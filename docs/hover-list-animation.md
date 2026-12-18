# HoverList preview: re-adding row-change animation

`src/components/HoverList/index.tsx` currently has **no** row-change animation: when you move to another row, the preview jumps straight there and shows the new image instantly. This guide covers what we tried, what worked, and how to bring it back without reintroducing the bugs we hit.

## Current setup (the baseline to build on)

- **x (cursor follow)** is a Motion value (`useMotionValue`) set 1:1 from `pointermove`. It updates outside React, so moving the cursor never re-renders. There's no spring because the stock 1:1 feel suits the site.
- **The row position** is plain `style={{ top: active.centerY }}` from React state, *not* a Motion value. This is deliberate (see "The flash" below).
- **The images** are all mounted at once, stacked at the same spot, and the active one gets `z-10`. They're never `invisible` / `display: none`, because browsers stop updating hidden videos and show a stale frame when they're revealed.
- **The edge gap fix:** each image slot is `-inset-[2px]` so it bleeds under the frame stroke. Without it, a 1px row at the bottom edge showed the frame's white background. (`contentClassName="bg-foreground"` on the frame also fixes the gap, but makes the stroke look uneven.)

## Preferences

- **Easing: linear.** A fast, linear, "blocky" move fits the brutalist look better than ease-out curves or springs. Use `ease: 'linear'`.
- **Two constants at the top of the file**, in CAPITAL_CASE, one per motion so each can be tuned on its own:

  ```ts
  import type { Transition } from 'motion/react'

  const PREVIEW_Y_TRANSITION: Transition = { duration: 0.15, ease: 'linear' }
  const PREVIEW_SLIDE_TRANSITION: Transition = { duration: 0.15, ease: 'linear' }
  ```

  Durations tried: 0.15–0.3s (0.15 was the last one in use). A `duration` of `0` turns a motion off but keeps the wiring in place.
- **Values used in one place only** (e.g. the divider width) stay local to their component, not at the top of the file.

## 1. The image slide (filmstrip)

Moving down a row, the old image slides up and out while the new one comes in from below; moving up, the reverse. Jumping several rows scrolls past the images in between.

**Do this:** every image animates its own `y` relative to the *active* image. The active one sits at exactly 0.

```tsx
// in HoverListPreview
const dividerWidth = 0.125 // rem: black line between images, the clip box's background shows through

// n image-heights (plus dividers) away from the active image. Keep the same calc() shape everywhere so Motion can interpolate
const stripOffset = (n: number) => `calc(${n * 100}% + ${n * dividerWidth}rem)`

<div className="relative aspect-[5/3.5] overflow-hidden bg-foreground">
  {items.map((item, index) => (
    <motion.div
      key={item.id}
      initial={false} // already on the right image when the preview appears
      animate={{ y: stripOffset(index - activeIndex) }}
      transition={PREVIEW_SLIDE_TRANSITION}
      className="absolute inset-0"
    >
      {/* Media */}
    </motion.div>
  ))}
</div>
```

**Don't do these (both were tried and dropped):**

- **`AnimatePresence` enter/exit ("rolodex").** If you change rows mid-slide, the entering and exiting images overlap.
- **One shared strip `motion.div` that moves.** It works, but the active image never sits on a whole pixel, so it's soft even at rest (see "Sharpness").

## 2. The frame travelling between rows (y)

**The flash, and why `top` comes from React state:** the first version animated a `y` Motion value set straight from the hover event. Motion applies that on the very next frame, but the image swap goes through React state and lands about a frame later. A frame-by-frame capture showed exactly one bad frame on *every* row change, with the old image already in the new row's position. Putting the position in React state (`top`) put both in the same render and fixed it.

So whatever you add must **not** let the frame move before the content swaps. The recommended approach is **FLIP**:

1. Keep `top: active.centerY` from state, so the frame's final position still lands in the same render as the image swap.
2. In a `useLayoutEffect` on the active row, offset the frame back to where it was (`y.jump(previousCenterY - centerY)`), then animate that offset to 0:

```tsx
const y = useMotionValue(0)
const previousCenterY = useRef<number | null>(null)

useLayoutEffect(() => {
  if (!active) {
    previousCenterY.current = null
    return
  }
  if (previousCenterY.current !== null && previousCenterY.current !== active.centerY) {
    y.jump(previousCenterY.current - active.centerY)
    animate(y, 0, PREVIEW_Y_TRANSITION)
  }
  previousCenterY.current = active.centerY
}, [active, y])

// style={{ top: active.centerY, x, y }}
```

This should keep position and content in step, but it hasn't been tested. **Verify it with a frame-by-frame capture before keeping it** (see below).

## Known downside: sharpness (not fixed)

Anything that leaves an image at a fractional pixel position makes the browser blend neighbouring pixels, and the image looks soft:

- **calc offsets:** `calc(i × 100% + i × 0.125rem)` almost never lands on a whole pixel. The per-image approach above keeps the *active* image at exactly 0, which helps a lot, but it's still not perfect.
- **The preview's height is fractional.** `w-108` with `aspect-[5/3.5]` comes out at about 295.125px.
- **The frame itself sits on half pixels.** The cursor `x` plus `-translate-x-1/2` / `-translate-y-1/2` often lands on .5px. That softens the outer edges and the image.
- **Things that don't help:** `will-change: transform`, `translateZ(0)` and `backface-visibility` hacks don't fix this; `will-change` usually makes it worse.

The likely fix, not yet attempted, is to round `x` and `top` to whole pixels and give the preview whole-pixel dimensions.

## Verifying with a frame-by-frame capture

This is how the flash was confirmed and how its fix was checked. The scripts were deleted afterwards; rebuild them if needed:

1. **Drive the page:** Playwright with system Chrome (`chromium.launch({ channel: 'chrome', headless: false })`). Load `/`, hover each row for a full loop to build a reference library of what each row's image looks like, then jump between rows (16–200ms dwell) and sweep up and down.
2. **Capture frames:** record every painted frame with CDP `Page.startScreencast`. Use `maxWidth`/`maxHeight` and JPEG quality around 70 to keep disk use small (about 50MB per run). Log each hover's timestamp.
3. **Classify:** in Python with PIL, crop the preview area from each frame and match it against the reference library to work out which image is showing and at which row.
4. **What to flag:** any frame where the frame is at the new row but shows a different row's image. A frame still showing the old row's image at the old position is just normal latency, not a bug.
