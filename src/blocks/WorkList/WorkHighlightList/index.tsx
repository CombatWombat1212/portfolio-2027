//TODO: Revisit to add video support once you have media back from your laptop

import Link from 'next/link'
import React from 'react'

import type { Work } from '@/payload-types'

import { BrutalistShadow } from '@/components/BrutalistShadow'
import { cmsObjectNotNull } from 'src/utilities/cmsObjectNotNull'
import { Badge } from 'src/components/ui/badge'
import { CMSLink } from 'src/components/Link'
import { Media } from '@/components/Media'

export function WorkHighlightList({ items }: { items: Work[] }) {
  return (
    <div aria-label="Highlighted Work" className="flex flex-col gap-40">
      {items.map((item) => (
        <WorkHighlightRow key={item.id} item={item} />
      ))}
    </div>
  )
}

const WorkHighlightRow: React.FC<{ item: Work }> = ({ item }) => {
  const { title, description, slug, liveUrl, tags: tagsObjectsArrRaw, industry, thumbnail } = item

  const tagsObjectsArr = tagsObjectsArrRaw?.filter(cmsObjectNotNull) || []
  const tags = tagsObjectsArr?.map((tag) => tag.title)
  const hasTags = tags.length > 0
  const media = cmsObjectNotNull(thumbnail) ? thumbnail : null

  return (
    <section className="grid grid-cols-3 gap-12">
      <div className="flex flex-col col-span-1">
        <h3 className="type-h3">{title}</h3>

        {hasTags && (
          <div aria-label="Tags" className="flex flex-row gap-2.5 mt-3.75">
            {tags.map((tag, i) => (
              <Badge key={`${tag}-${i}`} className="" variant={'default'}>
                {tag}
              </Badge>
            ))}
          </div>
        )}

        {description && <p className="mt-9 max-w-[38ch]">{description}</p>}

        <div className="flex flex-wrap gap-7 mt-13">
          <CMSLink href={`/work/${slug}`}>Case Study</CMSLink>
          {liveUrl && <CMSLink {...liveUrl}>Live Site</CMSLink>}
        </div>
      </div>

      {media && (
        <BrutalistShadow offset="1.375rem" className="col-span-2">
          {/* TODO: This wasn't supposed to be a link, but it might benefit from being one? but it might also be confusing. If you are going to treat it as a link then you should add the nicer looking outline on keyboard focus that the brutalist button and WorkRestList have. */}
          <Link href={`/work/${slug}`} className="block">
            <Media
              resource={media}
              className="block w-full aspect-[2/1.2]"
              pictureClassName="block size-full"
              imgClassName="size-full border-3 border-foreground object-cover object-center"
              videoClassName="size-full border-3 border-foreground object-cover object-center"
            />
          </Link>
        </BrutalistShadow>
      )}
    </section>
  )
}
