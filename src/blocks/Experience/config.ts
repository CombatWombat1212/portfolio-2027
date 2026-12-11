import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'

export const ExperienceBlock: Block = {
  slug: 'experienceBlock',
  interfaceName: 'ExperienceBlock',
  fields: [
        ...sectionTitleFields,
  ],
}
