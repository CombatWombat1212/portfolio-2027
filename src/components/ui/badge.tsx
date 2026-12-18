import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/utilities/ui'

const badgeVariants = cva(
  'inline-flex items-center border px-2 py-0.5 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 cursor-default h-fit',
  {
    variants: {
      variant: {
        default:
          'border-solid border-1 border-foreground bg-background text-foreground type-caption',
        secondary: 'bg-red-600 type-caption',
        focus:
          'whitespace-nowrap border-2 border-foreground bg-background px-7 py-5.5 type-focus [text-box:trim-both_cap_alphabetic] h-fit',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
