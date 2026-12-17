// Placeholder — previous seed data kept for reference in ./_work-2.ts
import { RequiredDataFromCollectionSlug } from 'payload'
import type { WorkArgs } from './work-1'

export const work2: (args: WorkArgs) => RequiredDataFromCollectionSlug<'work'> = ({ heroImage }) => {
  return {
    slug: 'global-gaze',
    _status: 'published',
    thumbnail: heroImage.id,
    title: 'Global Gaze: Beyond the Headlines',
    hero: {
      workHeading: 'Global Gaze: Beyond the Headlines',
    },
    layout: [{ blockType: 'workContentBlock' }],
  }
}
