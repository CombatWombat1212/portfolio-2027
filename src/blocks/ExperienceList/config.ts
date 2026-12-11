import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'

export const ExperienceListBlock: Block = {
  slug: 'experienceListBlock',
  interfaceName: 'ExperienceListBlock',
  fields: [
        ...sectionTitleFields,
  ],
}
