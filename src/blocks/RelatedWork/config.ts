import type { Block } from 'payload'
import { relatedWork } from 'src/fields/relatedWork'
import { sectionId } from '@/fields/sectionId/field'

export const RelatedWorkBlock: Block = {
  slug: 'relatedWorkBlock',
  interfaceName: 'RelatedWorkBlock',
  fields: [sectionId(), relatedWork()],
}
