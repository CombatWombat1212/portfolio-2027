import type { Block } from 'payload'
import { sectionTitleFields } from '@/fields/sectionTitle'
import { sectionId } from '@/fields/sectionId/field'

export const ExperienceListBlock: Block = {
  slug: 'experienceListBlock',
  interfaceName: 'ExperienceListBlock',
  labels: {
    singular: 'Experience List',
    plural: 'Experience Lists',
  },
  fields: [sectionId(), ...sectionTitleFields],
}
