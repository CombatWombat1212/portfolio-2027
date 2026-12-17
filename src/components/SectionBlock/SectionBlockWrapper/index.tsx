import React from 'react'

import { cn } from '@/utilities/ui'

export type SectionBlockWrapperProps = {
  className?: string
  children?: React.ReactNode
}

export function SectionBlockWrapper({ className, children }: SectionBlockWrapperProps) {
  return <section className={cn('container', className)}>{children}</section>
}
