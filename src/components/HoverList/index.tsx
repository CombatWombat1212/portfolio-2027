import { cva, type VariantProps } from 'class-variance-authority'
import Link from 'next/link'
import React from 'react'
import { cn } from '@/utilities/ui'

export type HoverListProps = React.HTMLAttributes<HTMLDivElement>

export function HoverList({ className, ...props }: HoverListProps) {
  return <div {...props} className={cn('relative flex flex-col', className)} />
}

export type HoverListRowProps = Omit<React.ComponentProps<typeof Link>, 'children'> & {
  inactive: React.ReactNode
  active: React.ReactNode
}

export function HoverListRow({ inactive, active, className, ...props }: HoverListRowProps) {
  return (
    <Link {...props} className={cn('group relative block overflow-hidden', className)}>
      {inactive}
      <div
        aria-hidden
        className="absolute inset-0 grid [clip-path:inset(0_0_100%_0)] transition-[clip-path] duration-0 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:[clip-path:inset(0_0_0_0)]"
      >
        {active}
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

export type HoverListRowInnerProps = VariantProps<typeof hoverListRowInnerVariants> & {
  title: string
  subtitle?: string | null
  className?: string
}

export function HoverListRowInner({ title, subtitle, variant, className }: HoverListRowInnerProps) {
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
