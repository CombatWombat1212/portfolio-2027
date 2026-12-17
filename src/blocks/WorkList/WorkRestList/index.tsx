import { cva, type VariantProps } from 'class-variance-authority'
import Link from 'next/link'
import type { Work } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { cmsObjectNotNull } from '@/utilities/cmsObjectNotNull'
export type WorkRestListProps = {
  items: Work[]
  className?: string
}

export function WorkRestList({ items, className }: WorkRestListProps) {
  return (
    <div aria-label="Additional Work" className={cn('flex flex-col', className)}>
      {items.map((item, key) => {
        const { title, industry: industryRaw, slug } = item

        const industry = cmsObjectNotNull(industryRaw) ? industryRaw.title : ''
        const ariaLabel = industry ? `${title}, ${industry}` : title

        return (
          // This will eventually be its own component, reuseable, and able to be used by WorkRestList or elsewhere.
          //   <WorkRestRow key={item.id} item={item} />

          <Link
            key={`work-rest-${key}`}
            href={`/work/${slug}`}
            aria-label={ariaLabel}
            className="group relative block overflow-hidden border-t-1 border-foreground last-of-type:border-b-1"
          >
            <HoverRowInner title={title} industry={industry} variant="light" />
            <HoverRowInner
              title={title}
              industry={industry}
              variant="dark"
              className="absolute inset-0 [clip-path:inset(0_0_100%_0)] transition-[clip-path] duration-0 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:[clip-path:inset(0_0_0_0)]"
            />
          </Link>
        )
      })}    </div>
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
