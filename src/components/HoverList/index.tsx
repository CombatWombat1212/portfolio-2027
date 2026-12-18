import { cva, type VariantProps } from 'class-variance-authority'
import Link from 'next/link'
import React from 'react'
import type { Media as MediaType } from '@/payload-types'
import { cn } from '@/utilities/ui'

export type HoverListItem = {
  id: string
  href: string
  title: string
  subtitle?: string | null
  image: MediaType | string
  ariaLabel?: string
}

export type HoverListProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & {
  items: HoverListItem[]
}

export function HoverList({ items, className, ...props }: HoverListProps) {
  return (
    <div {...props} className={cn('relative flex flex-col', className)}>
      {items.map((item) => (
        <HoverListRow key={item.id} item={item} />
      ))}
    </div>
  )
}

function HoverListRow({ item }: { item: HoverListItem }) {
  const { href, title, subtitle, ariaLabel: ariaLabelOverride } = item

  const ariaLabel = ariaLabelOverride ?? (subtitle ? `${title}, ${subtitle}` : title)

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className="group relative block overflow-hidden border-t-1 border-foreground last-of-type:border-b-1"
    >
      <HoverListRowInner title={title} subtitle={subtitle} variant="light" />
      <div
        aria-hidden
        className="absolute inset-0 grid [clip-path:inset(0_0_100%_0)] transition-[clip-path] duration-0 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:[clip-path:inset(0_0_0_0)]"
      >
        <HoverListRowInner title={title} subtitle={subtitle} variant="dark" />
      </div>
    </Link>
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
