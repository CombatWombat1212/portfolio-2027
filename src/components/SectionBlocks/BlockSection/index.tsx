import React from 'react'

import { cn } from '@/utilities/ui'

export type BlockSectionProps = {
  className?: string
  children?: React.ReactNode
}

export function BlockSection({ className, children }: BlockSectionProps) {
  return <section className={cn('container', className)}>{children}</section>
}
