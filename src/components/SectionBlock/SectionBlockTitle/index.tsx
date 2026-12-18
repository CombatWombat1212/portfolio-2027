import React from 'react'

import { cn } from '@/utilities/ui'

export type SectionBlockTitleProps = {
  border?: boolean
  className?: string
  children?: React.ReactNode
}

export function SectionBlockTitle({ border = true, className, children }: SectionBlockTitleProps) {
  return (
    <div
      className={cn(
        'flex flex-col',
        border && 'border-b border-foreground [clip-path:inset(-100vmax_-100vmax_0_-100vmax)]',
      )}
    >
      <h2
        className={cn(
          'self-end rotate-[3.5deg] p-[1.2rem_2.2rem_2.0rem_2.0rem] mr-18 -mb-7.25 bg-foreground text-background',
          className,
        )}
      >
        {children}
      </h2>
    </div>
  )
}
