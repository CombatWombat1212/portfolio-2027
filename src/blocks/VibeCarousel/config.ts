import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'
import { sectionId } from '@/fields/sectionId/field'
import { link } from '@/fields/link'

export const VibeCarouselBlock: Block = {
  slug: 'vibeCarouselBlock',
  interfaceName: 'VibeCarouselBlock',
  labels: {
    singular: 'Vibe Carousel',
    plural: 'Vibe Carousels',
  },
  admin: {
    components: {
      Label: '@/blocks/VibeCarousel/BlockLabel#BlockLabel',
    },
  },
  fields: [
    sectionId(),
    ...sectionTitleFields,

    {
      name: 'items',
      type: 'array',
      admin: {
        components: {
          RowLabel: '@/blocks/VibeCarousel/RowLabel#RowLabel',
        },
      },
      fields: [
        {
          name: 'graphic',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'heading',
          type: 'text',
        },
        {
          name: 'subheading',
          type: 'text',
        },
      ],
    },

    {
      name: 'showNumbers',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
