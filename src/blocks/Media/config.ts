import type { Block } from 'payload'
import { sectionId } from '@/fields/sectionId/field'

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  interfaceName: 'MediaBlock',
  labels: {
    singular: 'Media',
    plural: 'Media',
  },
  fields: [
    sectionId(),
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
  ],
}
