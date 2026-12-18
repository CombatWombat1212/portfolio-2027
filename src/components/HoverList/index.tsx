'use client'

import { cva, type VariantProps } from 'class-variance-authority'
import Link from 'next/link'
import React, { useState } from 'react'
import type { Media as MediaType } from '@/payload-types'
import { BrutalistShadow } from '@/components/BrutalistShadow'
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
  const [active, setActive] = useState<ActiveRow | null>(null)

  function activateRow(item: HoverListItem, row: HTMLElement) {
    const centerY = row.offsetTop + row.offsetHeight / 2
    setActive({ item, centerY })
  }

  function handleRowPointerEnter(item: HoverListItem, e: React.PointerEvent<HTMLAnchorElement>) {
    if (e.pointerType === 'touch') return
    activateRow(item, e.currentTarget)
  }

  function handleRowFocus(item: HoverListItem, e: React.FocusEvent<HTMLAnchorElement>) {
    activateRow(item, e.currentTarget)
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
      aria-label={ariaLabel}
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

      {active && <HoverListPreview image={active.item.image} style={{ top: active.centerY }} />}
    </div>
  )
}

type HoverListRowProps = {
  item: HoverListItem
  isActive: boolean
  onPointerEnter: (e: React.PointerEvent<HTMLAnchorElement>) => void
  onFocus: (e: React.FocusEvent<HTMLAnchorElement>) => void
}

function HoverListRow({ item, isActive, onPointerEnter, onFocus }: HoverListRowProps) {
  const { href, title, subtitle, ariaLabel: ariaLabelOverride } = item

  const ariaLabel = ariaLabelOverride ?? (subtitle ? `${title}, ${subtitle}` : title)

  return (
    <>
      {/* We don't technically need to have 2 copies of the same component anymore, we could just do one that changes style, but this makes it easier to animate with clip path which was originally the plan, even though it doesn't look as good as I thought so its mostly scrapped, but might come back. Its a bit too verbose this way. */}
      <Link
        href={href}
        aria-label={ariaLabel}
        onPointerEnter={onPointerEnter}
        onFocus={onFocus}
        data-active={isActive || undefined}
        className="group relative block overflow-hidden border-t-1 border-foreground last-of-type:border-b-1"
      >
        <HoverListRowInner title={title} subtitle={subtitle} variant="light" />
        <div
          aria-hidden
          className="absolute inset-0 grid [clip-path:inset(0_0_100%_0)] transition-[clip-path] duration-0 ease-[cubic-bezier(0.33,1,0.68,1)] group-data-[active]:[clip-path:inset(0_0_0_0)]"
        >
          <HoverListRowInner title={title} subtitle={subtitle} variant="dark" />
        </div>
      </Link>
    </>
  )
}

const hoverListRowInnerVariants = cva('py-4 px-4', {
  variants: {
    variant: {
      light: 'bg-background text-foreground',
      dark: 'bg-foreground text-background',
    },
  },
  defaultVariants: {
    variant: 'light',
  },
})

type HoverListRowInnerProps = VariantProps<typeof hoverListRowInnerVariants> & {
  title: string
  subtitle?: string | null
  className?: string
}

function HoverListRowInner({ title, subtitle, variant, className }: HoverListRowInnerProps) {
  const isDark = variant === 'dark'

  return (
    <div
      aria-hidden={isDark}
      className={cn(
        'flex flex-row justify-between',
        hoverListRowInnerVariants({ variant }),
        className,
      )}
    >
      <h3 className="type-h3 font-medium">{title}</h3>
      {subtitle && <span className="type-h3 font-normal">{subtitle}</span>}
    </div>
  )
}

type HoverListPreviewProps = {
  image: HoverListItem['image']
  style?: React.CSSProperties
}

function HoverListPreview({ image, style }: HoverListPreviewProps) {
  if (!cmsObjectNotNull(image)) return null

  return (
    <BrutalistShadow
      aria-hidden
      offset="0.4rem"
      stroke="0.125rem"
      className="pointer-events-none absolute left-1/2 z-20 w-108 -translate-x-1/2 -translate-y-1/2"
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
    </BrutalistShadow>
  )
}
