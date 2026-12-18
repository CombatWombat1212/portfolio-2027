import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/utilities/ui'

const badgeVariants = cva(
  'inline-flex items-center border px-2 py-0.5 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 type-caption cursor-default',
  {
    variants: {
      variant: {
        default: 'border-solid border-1 border-foreground bg-background text-foreground',
        secondary: 'bg-red-600',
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
