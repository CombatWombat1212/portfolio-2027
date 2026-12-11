import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'

export const OtherListBlock: Block = {
  slug: 'otherListBlock',
  interfaceName: 'OtherListBlock',
  fields: [
        ...sectionTitleFields,
    
  ],
}
