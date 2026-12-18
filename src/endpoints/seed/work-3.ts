// Placeholder — previous seed data kept for reference in ./_work-3.ts
import { RequiredDataFromCollectionSlug } from 'payload'
import type { WorkArgs } from './work-1'

export const work3: (args: WorkArgs) => RequiredDataFromCollectionSlug<'work'> = ({ heroImage, industry }) => {
  return {
    slug: 'dollar-and-sense-the-financial-forecast',
    _status: 'published',
    thumbnail: heroImage.id,
    industry: industry.id,
    title: 'Dollar and Sense: The Financial Forecast',
    hero: {
      workHeading: 'Dollar and Sense: The Financial Forecast',
    },
    layout: [{ blockType: 'workContentBlock' }],
  }
}
