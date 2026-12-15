import type { Block } from 'payload'
import { sectionId } from '@/fields/sectionId/field'

export const FunGalleryBlock: Block = {
  slug: 'funGalleryBlock',
  interfaceName: 'FunGalleryBlock',
  labels: {
    singular: 'Fun Gallery',
    plural: 'Fun Galleries',
  },
  fields: [sectionId()],
}
