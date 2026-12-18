import React from 'react'

import { cn } from '@/utilities/ui'

export type SectionBlockWrapperProps = {
  id?: string | null
  sectionClassName?: string
  innerClassName?: string
  children?: React.ReactNode
}

export function SectionBlockWrapper({
  id,
  sectionClassName,
  innerClassName,
  children,
}: SectionBlockWrapperProps) {
  return (
    <section id={id ?? undefined} className={cn('my-16', sectionClassName)}>
      <div className={cn('container', innerClassName)}>{children}</div>
    </section>
  )
}
