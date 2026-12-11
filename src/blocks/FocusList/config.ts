import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'

export const FocusListBlock: Block = {
  slug: 'focusListBlock',
  interfaceName: 'FocusListBlock',
  fields: [
    ...sectionTitleFields,
    {
      name: 'items',
      type: 'array',
      fields: [
        {
          name: 'item',
          type: 'text',
        },
      ],
    },
  ],
}
