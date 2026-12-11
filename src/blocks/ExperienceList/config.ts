import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'

export const ExperienceListBlock: Block = {
  slug: 'experienceListBlock',
  interfaceName: 'ExperienceListBlock',
  labels: {
    singular: 'Experience List',
    plural: 'Experience Lists',
  },
  fields: [
        ...sectionTitleFields,
  ],
}
