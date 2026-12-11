import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'

export const FunListBlock: Block = {
  slug: 'funListBlock',
  interfaceName: 'FunListBlock',
  fields: [...sectionTitleFields],
}
