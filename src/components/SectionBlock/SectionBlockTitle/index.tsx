import React from 'react'

import { cn } from '@/utilities/ui'

export type SectionBlockTitleProps = {
  className?: string
  children?: React.ReactNode
}

export function SectionBlockTitle({ className, children }: SectionBlockTitleProps) {
  return (
    <h2
      className={cn(
        'self-end rotate-[3.5deg] p-[1.2rem_2.2rem_2.0rem_2.0rem] mr-18 -mb-7.25 bg-foreground text-background',
        className,
      )}
    >
      {children}
    </h2>
  )
}
