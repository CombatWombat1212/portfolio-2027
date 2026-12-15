import type { Block } from 'payload'
import { sectionId } from '@/fields/sectionId/field'

export const InlineImageBlock: Block = {
  slug: 'inlineImage',
  interfaceName: 'InlineImageBlock',
  fields: [
    sectionId(),
    {
      name: 'caption',
      type: 'text',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      hasMany: true,
    },
  ],
}
