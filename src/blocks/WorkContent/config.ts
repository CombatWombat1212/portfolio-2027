import { BlocksFeature, lexicalEditor, ParagraphFeature } from '@payloadcms/richtext-lexical'
import { NoteablesBlock } from '../Noteables/config'
import type { Block } from 'payload'
import { sectionId } from '@/fields/sectionId/field'

export const WorkContentBlock: Block = {
  slug: 'workContentBlock',
  interfaceName: 'WorkContentBlock',
  labels: {
    singular: 'Work Content',
    plural: 'Work Content',
  },
  fields: [
    sectionId(),
    {
      name: 'heading',
      type: 'text',
    },

    {
      name: 'description',
      type: 'richText',
      editor: lexicalEditor({
        features: ({}) => [
          ParagraphFeature(),
          BlocksFeature({
            blocks: [NoteablesBlock],
          }),
        ],
      }),
    },

    {
      name: 'graphics',
      labels: {
        singular: 'Graphics Row',
        plural: 'Graphics Rows',
      },
      type: 'array',
      fields: [
        {
          name: 'media',
          type: 'upload',
          relationTo: 'media',
          hasMany: true,
          required: true,
        },
      ],
    },
  ],
}
