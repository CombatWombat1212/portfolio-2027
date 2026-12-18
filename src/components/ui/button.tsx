'use client'

import { cn } from '@/utilities/ui'
import { Slot } from '@radix-ui/react-slot'
import * as React from 'react'
import { BrutalistShadow } from '../BrutalistShadow'

type ButtonParts = {
  root?: string
  content?: string
  shadow?: string
}

const buttonStyles = {
  base: {
    root: cn(
      'inline-block group/button',
      // 'hover:[--shadow-offset:0rem]!',
      'outline-none', //Focus outline is drawn on the content instead
      'disabled:pointer-events-none disabled:opacity-50', //Disabled
    ),
    content: cn(
      'inline-flex items-center justify-center gap-2 whitespace-nowrap',
      "[&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0", //With icon
      'group-hover/button:bg-foreground group-hover/button:text-background', //Hover
      'group-focus-visible/button:bg-foreground group-focus-visible/button:text-background', //Focus
      'outline-foreground outline-offset-[0.125rem] group-focus-visible/button:outline-[0.125rem]', //Focus outline
    ),
    shadow: 'group-hover/button:opacity-0 group-focus-visible/button:opacity-0', //Hover + Focus
  },
  variant: {
    default: {
      content: 'font-medium',
    },
    rounded: {
      // content: 'bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90',
    },
    link: {},
  },
  size: {
    default: { content: 'p-[0.4rem_1.25rem_0.4rem_1.25rem] min-w-28 has-[>svg]:px-3' },
    md: { content: 'rounded-md px-3 has-[>svg]:px-2.5' },
    lg: { content: 'rounded-md px-8 has-[>svg]:px-4' },
    icon: { content: 'w-14 h-14' },
  },
} satisfies {
  base: ButtonParts
  variant: Record<string, ButtonParts>
  size: Record<string, ButtonParts>
}

type ButtonVariant = keyof typeof buttonStyles.variant
type ButtonSize = keyof typeof buttonStyles.size

function getButtonStyles(variant: ButtonVariant, size: ButtonSize) {
  // Links render bare, so size padding/height doesn't apply
  const parts: ButtonParts[] = [
    buttonStyles.base,
    buttonStyles.variant[variant],
    variant === 'link' ? {} : buttonStyles.size[size],
  ]

  return {
    root: cn(parts.map((part) => part.root)),
    content: cn(parts.map((part) => part.content)),
    shadow: cn(parts.map((part) => part.shadow)),
  }
}

export interface ButtonProps extends React.ComponentProps<'button'> {
  asChild?: boolean
  variant?: ButtonVariant | null
  size?: ButtonSize | null
}

const Button: React.FC<ButtonProps> = ({
  asChild = false,
  className,
  size,
  variant,
  children,
  ...props
}) => {
  const resolvedVariant = variant ?? 'default'
  const styles = getButtonStyles(resolvedVariant, size ?? 'default')
  const element = asChild ? children : <button>{children}</button>

  if (resolvedVariant === 'link') {
    return (
      <Slot data-slot="button" className={cn(styles.root, styles.content, className)} {...props}>
        {element}
      </Slot>
    )
  }

  return (
    <BrutalistShadow
      asChild
      data-slot="button"
      className={cn(styles.root, className)}
      contentClassName={styles.content}
      shadowClassName={styles.shadow}
      stroke="0.125rem"
      {...props}
    >
      {element}
    </BrutalistShadow>
  )
}

export { Button }
