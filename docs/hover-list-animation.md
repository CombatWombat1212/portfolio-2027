# HoverList preview: row-change animation

`src/components/HoverList/index.tsx` ships with **no** row-change animation: the preview jumps straight to the new row and swaps its image instantly. That's a deliberate choice (see the TODO at the top of the file).

The steps below add two motions, both quick and linear:

- **Frame travel:** the preview frame slides to the new row instead of jumping.
- **Image slide:** the images move like a filmstrip. Moving down, the old image slides up and out while the new one comes in from below. Jumping several rows scrolls past the images in between.

Both were tried and work well. These are the exact edits.

## 1. Imports

```diff
- import { useMotionValue, type MotionStyle } from 'motion/react'
- import React, { useRef, useState } from 'react'
+ import { animate, motion, useMotionValue, type MotionStyle, type Transition } from 'motion/react'
+ import React, { useLayoutEffect, useRef, useState } from 'react'
```

## 2. Transition constants (top of the file, under the imports)

Keep these linear. A `duration` of `0` turns a motion off without removing the wiring.

```ts
const PREVIEW_Y_TRANSITION: Transition = { duration: 0.15, ease: 'linear' }
const PREVIEW_SLIDE_TRANSITION: Transition = { duration: 0.15, ease: 'linear' }
```

## 3. Frame travel (in `HoverList`, under `const x = useMotionValue(0)`)

```tsx
const y = useMotionValue(0)

const previousCenterY = useRef<number | null>(null)

useLayoutEffect(() => {
  if (!active) {
    previousCenterY.current = null
    return
  }
  if (previousCenterY.current !== null && previousCenterY.current !== active.centerY) {
    y.jump(previousCenterY.current - active.centerY + y.get())
    animate(y, 0, PREVIEW_Y_TRANSITION)
  }
  previousCenterY.current = active.centerY
}, [active, y])
```

Then pass `y` to the preview:

```diff
- style={{ top: active.centerY, x }}
+ style={{ top: active.centerY, x, y }}
```

## 4. Image slide (in `HoverListPreview`)

Add these under the `cmsObjectNotNull` early return:

```tsx
const dividerWidth = 0.125
const stripOffset = (n: number) => `calc(${n * 100}% + ${n * dividerWidth}rem)`
```

Make the clip box black (that's the divider line between images while they slide), and make each image slot a `motion.div`:

```diff
- <div className="relative aspect-[5/3.5] overflow-hidden">
+ <div className="relative aspect-[5/3.5] overflow-hidden bg-foreground">
    {items.map((item, index) => (
-     <div
-       key={item.id}
-       className={cn('absolute -inset-[2px]', index === activeIndex && 'z-10')}
-     >
+     <motion.div
+       key={item.id}
+       initial={false}
+       animate={{ y: stripOffset(index - activeIndex) }}
+       transition={PREVIEW_SLIDE_TRANSITION}
+       className="absolute -inset-[2px]"
+     >
        {/* Media unchanged */}
-     </div>
+     </motion.div>
    ))}
  </div>
```

## Background (why it's built this way)

- **`top` stays in React state, and `y` is only an offset on top of it.** An earlier version moved the frame with a Motion value set straight from the hover event. The frame then moved one frame before the image swapped, so on every row change you'd briefly see the previous image in the new row's spot. Here, `top` jumps to the new row in the same render as the image swap. The layout effect then shifts the frame back to where it was and animates that shift to 0, so position and image never get out of step. The `+ y.get()` makes a row change mid-travel continue from wherever the frame currently is.
- **Each image moves itself, relative to the active one.** One shared strip that moves left the active image on a fractional pixel, so it looked soft even at rest. With per-image offsets, the active image sits at exactly 0.
- **No enter/exit animation.** An `AnimatePresence` "rolodex" version let the entering and exiting images overlap if you changed rows mid-slide.
- **`initial={false}`:** when the preview first appears, it's already on the right image, with no slide.
- **The `-inset-[2px]` bleed stays.** At rest it covers the black clip box, so the edge fix still holds. The divider only shows between images while they slide.
- **Known downside (not fixed):** while sliding, images pass through fractional pixel positions and can look slightly soft. The frame itself can also sit on half pixels (the cursor `x` plus the `-translate-1/2` centring). Rounding `x`/`top` and giving the preview whole-pixel dimensions is the likely fix; it hasn't been tried.

---

## Separate feature: demo videos

These are temporary hardcoded videos, for judging the preview (with or without the animation) before real videos are in the CMS.

Add under the constants:

```ts
// TEMP: hardcoded demo videos so the preview can be judged with motion in it. Rows cycle through
// these instead of their thumbnails. Delete once real videos are in the CMS.
const DEMO_VIDEOS = [
  'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4',
  'https://test-videos.co.uk/vids/sintel/mp4/h264/720/Sintel_720_10s_2MB.mp4',
  'https://test-videos.co.uk/vids/jellyfish/mp4/h264/720/Jellyfish_720_10s_2MB.mp4',
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
]
```

Inside each image slot, swap the `<Media>` for a video. Keep the original commented out so it's easy to restore:

```tsx
{/* TEMP: demo video in place of the thumbnail; the original is below */}
<video
  src={DEMO_VIDEOS[index % DEMO_VIDEOS.length]}
  autoPlay
  loop
  muted
  playsInline
  className="size-full object-cover"
/>
{/* {cmsObjectNotNull(item.image) && (
  <Media ... />
)} */}
```

Notes:

- **Why a plain `<video>`:** `<Media>`'s video component only plays files uploaded to `/media/`, so it can't play these external links.
- **Sintel's black bars:** the Sintel clip has letterbox bars baked into the file. That's the footage, not the layout.
- **Load size:** every video loads and plays while the preview is open, about 7MB for all four.
