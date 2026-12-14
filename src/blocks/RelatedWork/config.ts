import type { Block } from 'payload'
import { relatedWork } from 'src/fields/relatedWork'

export const RelatedWorkBlock: Block = {
  slug: 'relatedWorkBlock',
  interfaceName: 'RelatedWorkBlock',
  fields: [relatedWork()],
}
