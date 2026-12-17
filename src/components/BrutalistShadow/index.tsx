import { Slot, Slottable } from '@radix-ui/react-slot'
import React from 'react'

import { cn } from '@/utilities/ui'

export type BrutalistShadowProps = React.HTMLAttributes<HTMLElement> & {
  offset?: string
  stroke?: string
  contentClassName?: string
  shadowClassName?: string
  asChild?: boolean
}

export function BrutalistShadow({
  offset = "0.45rem",
  stroke = "0.125rem",
  className,
  contentClassName,
  shadowClassName,
  asChild = false,
  style: styleFromProps,
  children,
  ...props
}: BrutalistShadowProps) {
  const Root = asChild ? Slot : 'div'

  const style = {
    ...styleFromProps,
    '--shadow-offset': offset,
    '--shadow-stroke': stroke,
  } as React.CSSProperties

  return (
    <Root
      {...props}
      className={cn(
        'relative isolate [--shadow-offset:0.5rem] [--shadow-stroke:0rem] pr-(--shadow-offset) pb-(--shadow-offset)',
        className,
      )}
      style={style}
    >
      <Slottable child={children}>
        {(child) => (
          <span
            className={cn(
              'relative block border-(length:--shadow-stroke) border-foreground text-foreground bg-background',
              contentClassName,
            )}
          >
            {child}
          </span>
        )}
      </Slottable>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-1 pt-(--shadow-offset) pl-(--shadow-offset)"
      >
        <span className={cn('block size-full bg-foreground', shadowClassName)} />
      </span>
    </Root>
  )
}
