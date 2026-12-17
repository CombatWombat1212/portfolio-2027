// Placeholder — previous seed data kept for reference in ./_work-1.ts
import type { Media, User } from '@/payload-types'
import { RequiredDataFromCollectionSlug } from 'payload'

export type WorkArgs = {
  heroImage: Media
  blockImage: Media
  author: User
}

export const work1: (args: WorkArgs) => RequiredDataFromCollectionSlug<'work'> = ({ heroImage }) => {
  return {
    slug: 'digital-horizons',
    _status: 'published',
    thumbnail: heroImage.id,
    title: 'Digital Horizons: A Glimpse into Tomorrow',
    hero: {
      workHeading: 'Digital Horizons: A Glimpse into Tomorrow',
    },
    layout: [{ blockType: 'workContentBlock' }],
  }
}
