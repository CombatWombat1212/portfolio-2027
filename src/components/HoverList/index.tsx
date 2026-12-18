'use client'

// TODO: Revisit and test once videos are in.
// TODO: You can always return to adding spring tuning to the motion of the preview following the cursor. You can create a popover utility to tune it live, but honestly right now I kinda like that its as stock as possible, kinda fits the vibe of the site, I like how static it feels.
// TODO: You could also go back to the version before you added the motion to follow the cursor, there's a lot of directions this could go but I like what you've got.

import { cva } from 'class-variance-authority'
import Link from 'next/link'
import { useMotionValue, type MotionStyle } from 'motion/react'
import React, { useRef, useState } from 'react'
import type { Media as MediaType } from '@/payload-types'
import { MotionBrutalistShadow } from '@/components/BrutalistShadow/index.client'
import { Media } from '@/components/Media'
import { cmsObjectNotNull } from '@/utilities/cmsObjectNotNull'
import { cn } from '@/utilities/ui'

export type HoverListItem = {
  id: string
  href: string
  title: string
  subtitle?: string | null
  image: MediaType | string
  ariaLabel?: string
}

export type HoverListProps = {
  items: HoverListItem[]
  ariaLabel?: string
  className?: string
}

type ActiveRow = {
  item: HoverListItem
  centerY: number
}

export function HoverList({ items, ariaLabel, className }: HoverListProps) {
  const listRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<ActiveRow | null>(null)

  const x = useMotionValue(0)

  function activateRow(item: HoverListItem, row: HTMLElement, targetX: number) {
    const centerY = row.offsetTop + row.offsetHeight / 2
    x.set(targetX)

    setActive({ item, centerY })
  }

  function pointerX(clientX: number) {
    const list = listRef.current
    return list ? clientX - list.getBoundingClientRect().left : 0
  }

  function handleRowPointerEnter(item: HoverListItem, e: React.PointerEvent<HTMLAnchorElement>) {
    if (e.pointerType === 'touch') return
    activateRow(item, e.currentTarget, pointerX(e.clientX))
  }

  // Keyboard: treat it as a cursor in the middle of the row
  function handleRowFocus(item: HoverListItem, e: React.FocusEvent<HTMLAnchorElement>) {
    const row = e.currentTarget
    activateRow(item, row, row.offsetLeft + row.offsetWidth / 2)
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'touch') return
    x.set(pointerX(e.clientX))
  }

  function handlePointerLeave(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'touch') return
    setActive(null)
  }

  function handleBlur(e: React.FocusEvent<HTMLDivElement>) {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return
    setActive(null)
  }

  return (
    <div
      ref={listRef}
      aria-label={ariaLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onBlur={handleBlur}
      className={cn('relative flex flex-col', className)}
    >
      {items.map((item) => (
        <HoverListRow
          key={item.id}
          item={item}
          isActive={active?.item.id === item.id}
          onPointerEnter={(e) => handleRowPointerEnter(item, e)}
          onFocus={(e) => handleRowFocus(item, e)}
        />
      ))}

      {active && <HoverListPreview image={active.item.image} style={{ top: active.centerY, x }} />}
    </div>
  )
}

type HoverListRowProps = {
  item: HoverListItem
  isActive: boolean
  onPointerEnter: (e: React.PointerEvent<HTMLAnchorElement>) => void
  onFocus: (e: React.FocusEvent<HTMLAnchorElement>) => void
}

const hoverListRowInnerVariants = cva('flex flex-row justify-between py-4 px-4', {
  variants: {
    active: {
      false: 'bg-background text-foreground',
      true: 'bg-foreground text-background',
    },
  },
  defaultVariants: {
    active: false,
  },
})

function HoverListRow({ item, isActive, onPointerEnter, onFocus }: HoverListRowProps) {
  const { href, title, subtitle, ariaLabel: ariaLabelOverride } = item

  const ariaLabel = ariaLabelOverride ?? (subtitle ? `${title}, ${subtitle}` : title)

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      onPointerEnter={onPointerEnter}
      onFocus={onFocus}
      data-active={isActive || undefined}
      className={cn(
        'block border-t-1 border-foreground last-of-type:border-b-1',
        'outline-none outline-foreground outline-offset-[0.125rem] focus-visible:outline-solid focus-visible:outline-[0.125rem]',
        'relative focus-visible:z-10',
      )}
    >
      <div className={hoverListRowInnerVariants({ active: isActive })}>
        <h3 className="type-h3 font-medium">{title}</h3>
        {subtitle && <span className="type-h3 font-normal">{subtitle}</span>}
      </div>
    </Link>
  )
}

type HoverListPreviewProps = {
  image: HoverListItem['image']
  style?: MotionStyle
}

function HoverListPreview({ image, style }: HoverListPreviewProps) {
  if (!cmsObjectNotNull(image)) return null

  return (
    <MotionBrutalistShadow
      aria-hidden
      offset="0.4rem"
      stroke="0.125rem"
      className="pointer-events-none absolute left-0 z-20 w-108 -translate-x-1/2 -translate-y-1/2"
      style={style}
    >
      <Media
        resource={image}
        loading="eager"
        className="size-full relative aspect-[5/3.5] overflow-hidden"
        pictureClassName="block size-full"
        imgClassName="size-full object-cover"
        videoClassName="size-full object-cover"
      />
    </MotionBrutalistShadow>
  )
}
