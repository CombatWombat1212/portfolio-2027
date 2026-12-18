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
  // TODO: Tune the spacing between sections and how its defined. Especially related to the hero, and work underneath. Just because that should look extra nice.
  return (
    <section id={id ?? undefined} className={sectionClassName}>
      <div className={cn('container my-24', innerClassName)}>{children}</div>
    </section>
  )
}
