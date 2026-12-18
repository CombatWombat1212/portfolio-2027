import { Button, type ButtonProps } from '@/components/ui/button'
import { cmsObjectNotNull } from '@/utilities/cmsObjectNotNull'
import { cn } from '@/utilities/ui'
import Link from 'next/link'
import React from 'react'

import type { Page, Work } from '@/payload-types'

type CMSLinkType = {
  appearance?: 'inline' | ButtonProps['variant']
  children?: React.ReactNode
  className?: string
  href?: string | null
  label?: string | null
  newTab?: boolean | null
  reference?: {
    relationTo: 'pages' | 'work'
    value: Page | Work | string | number
  } | null
  section?: string | null
  size?: ButtonProps['size'] | null
  type?: 'custom' | 'reference' | null
  url?: string | null
}

export const CMSLink: React.FC<CMSLinkType> = (props) => {
  const {
    type,
    appearance = 'default',
    children,
    className,
    href: hrefOverride,
    label,
    newTab,
    reference,
    section,
    size,
    url,
  } = props

  let href =
    type === 'reference' && cmsObjectNotNull(reference?.value) && reference.value.slug
      ? `${reference?.relationTo !== 'pages' ? `/${reference?.relationTo}` : ''}/${
          reference.value.slug === 'home' && reference.relationTo === 'pages'
            ? ''
            : reference.value.slug
        }`
      : url

  if (type === 'reference' && section && href) {
    href += `#${section}`
  }

  if (hrefOverride) href = hrefOverride

  if (!href) return null

  // const size = appearance === 'link' ? 'clear' : sizeFromProps
  const newTabProps = newTab ? { rel: 'noopener noreferrer', target: '_blank' } : {}

  /* Ensure we don't break any styles set by richText */
  if (appearance === 'inline') {
    return (
      <Link className={cn(className)} href={href || url || ''} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    )
  }

  return (
    <Button asChild className={className} size={size} variant={appearance}>
      <Link className={cn(className)} href={href || url || ''} {...newTabProps}>
        {label && label}
        {children && children}
      </Link>
    </Button>
  )
}
