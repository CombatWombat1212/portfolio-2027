import { cva, type VariantProps } from 'class-variance-authority'
import Link from 'next/link'
import type { Work } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { cmsObjectNotNull } from '@/utilities/cmsObjectNotNull'

export type WorkRestProps = {
  items: Work[]
  className?: string
}

export function WorkRest({ items, className }: WorkRestProps) {
  return (
    <div aria-label="Additional Work" className={cn('flex flex-col', className)}>
      {items.map((item, key) => {
        const { title, industry: industryRaw, slug } = item

        const industry = cmsObjectNotNull(industryRaw) ? industryRaw.title : ''
        const ariaLabel = industry ? `${title}, ${industry}` : title

        return (
          // This will eventually be its own component, reuseable, and able to be used by WorkRest or elsewhere.
          //   <WorkRestRow key={item.id} item={item} />

          <Link
            key={`work-rest-${key}`}
            href={`/work/${slug}`}
            aria-label={ariaLabel}
            className="relative block overflow-hidden border-t-1 border-foreground last-of-type:border-b-1"
          >
            <HoverRowInner title={title} industry={industry} variant="light" />
            {/* TEMP: diagonal clip so both layers are visible for review */}
            <HoverRowInner
              title={title}
              industry={industry}
              variant="dark"
              className="absolute inset-0 [clip-path:polygon(0_0,60%_0,40%_100%,0_100%)]"
            />
          </Link>
        )
      })}
    </div>
  )
}

const hoverRowInnerVariants = cva('py-4 px-4', {
  variants: {
    variant: {
      light: 'bg-background text-foreground',
      dark: 'bg-foreground text-background',
    },
  },
  defaultVariants: {
    variant: 'light',
  },
})

type HoverRowInnerProps = VariantProps<typeof hoverRowInnerVariants> & {
  title: Work['title']
  industry: string
  className?: string
}

function HoverRowInner({ title, industry, variant, className }: HoverRowInnerProps) {
  const isDark = variant === 'dark'

  return (
    <div
      aria-hidden={isDark}
      className={cn('flex flex-row justify-between', hoverRowInnerVariants({ variant }), className)}
    >
      <h3 className="type-h3 font-medium">{title}</h3>
      <span className="type-h3 font-normal">{industry}</span>
    </div>
  )
}
