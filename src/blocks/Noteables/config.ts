import type { Block } from 'payload'
import { sectionId } from '@/fields/sectionId/field'

export const NoteablesBlock: Block = {
  slug: 'noteables',
  interfaceName: 'NoteablesBlock',
  labels: {
    singular: 'Noteables',
    plural: 'Noteables',
  },
  fields: [
    sectionId(),
    {
      name: 'point',
      type: 'array',
      admin: {
        components: {
          RowLabel: '@/blocks/Noteables/RowLabel#RowLabel',
        },
      },
      fields: [
        {
          name: 'heading',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'text',
          required: true,
        },
        {
          name: 'tag',
          type: 'relationship',
          relationTo: 'tags',
          required: true,
        },
      ],
    },
  ],
}
