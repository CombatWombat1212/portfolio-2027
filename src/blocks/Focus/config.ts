import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'

export const FocusBlock: Block = {
  slug: 'focusBlock',
  interfaceName: 'FocusBlock',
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
