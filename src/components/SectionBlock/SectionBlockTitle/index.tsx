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
        'self-end rotate-[3.75deg] p-[1.4rem_1.8rem_2rem_1.8rem] bg-foreground text-background',
        className,
      )}
    >
      {children}
    </h2>
  )
}
