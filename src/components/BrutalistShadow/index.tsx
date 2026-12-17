import React from 'react'

import { cn } from '@/utilities/ui'

export type BrutalistShadowProps = {
  offset?: string
  stroke?: string
  className?: string
  contentClassName?: string
  children?: React.ReactNode
}

export function BrutalistShadow({
  offset,
  stroke,
  className,
  contentClassName,
  children,
}: BrutalistShadowProps) {
  
  const style = {
    '--shadow-offset': offset,
    '--shadow-stroke': stroke,
  } as React.CSSProperties

  return (
    <div
      className={cn(
        'relative isolate [--shadow-offset:0.5rem] [--shadow-stroke:0rem] pr-(--shadow-offset) pb-(--shadow-offset)',
        className,
      )}
      style={style}
    >
      <span
        className={cn(
          'relative block border-(length:--shadow-stroke) border-foreground',
          contentClassName,
        )}
      >
        {children}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-1 pt-(--shadow-offset) pl-(--shadow-offset)"
      >
        <span className="block size-full bg-foreground" />
      </span>
    </div>
  )
}
