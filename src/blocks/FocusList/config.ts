import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'
import { sectionId } from '@/fields/sectionId/field'

export const FocusListBlock: Block = {
  slug: 'focusListBlock',
  interfaceName: 'FocusListBlock',
  labels: {
    singular: 'Focus List',
    plural: 'Focus Lists',
  },
  fields: [
    sectionId(),
    ...sectionTitleFields,
    {
      name: 'items',
      type: 'array',
      admin: {
        components: {
          RowLabel: '@/blocks/FocusList/RowLabel#RowLabel',
        },
      },
      fields: [
        {
          name: 'item',
          type: 'text',
        },
      ],
    },
  ],
}
