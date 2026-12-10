import type { Block } from 'payload'

export const InlineImageBlock: Block = {
  slug: 'inlineImage',
  interfaceName: 'InlineImageBlock',
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      hasMany: true,
    },
  ],
}
