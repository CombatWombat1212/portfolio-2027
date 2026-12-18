// Placeholder — previous seed data kept for reference in ./_work-1.ts
import type { Media, Tag, User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type WorkArgs = {
  heroImage: Media
  blockImage: Media
  author: User
  industry: Tag
}

export const work1: (args: WorkArgs) => RequiredDataFromCollectionSlug<'work'> = ({ heroImage, industry }) => {
  return {
    slug: 'digital-horizons',
    _status: 'published',
    thumbnail: heroImage.id,
    industry: industry.id,
    title: 'Digital Horizons: A Glimpse into Tomorrow',
    hero: {
      workHeading: 'Digital Horizons: A Glimpse into Tomorrow',
    },
    layout: [{ blockType: 'workContentBlock' }],
  }
}
