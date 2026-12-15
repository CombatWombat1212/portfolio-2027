import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'
import { sectionId } from '@/fields/sectionId/field'
import { VibeCarouselBlock } from '@/blocks/VibeCarousel/config'
import { link } from '@/fields/link'

export const VibeListBlock: Block = {
  slug: 'vibeListBlock',
  interfaceName: 'VibeListBlock',
  labels: {
    singular: 'Vibe List',
    plural: 'Vibe Lists',
  },
  fields: [
    sectionId(),
    ...sectionTitleFields,

    {
      name: 'tabs',
      type: 'array',
      admin: {
        components: {
          RowLabel: '@/blocks/VibeList/RowLabel#RowLabel',
        },
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'text',
          required: true,
        },
        {
          name: 'blocks',
          type: 'blocks',
          blocks: [VibeCarouselBlock],
        },
        {
          name: 'showButton',
          type: 'checkbox',
          defaultValue: false,
        },
        link({
          appearances: false,
          overrides: {
            name: 'button',
            admin: {
              condition: (_, siblingData) => Boolean(siblingData?.showButton),
            },
          },
        }),
      ],
    },
  ],
}
