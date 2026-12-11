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

    {
      name: 'experience',
      type: 'array',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'role',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
        },
        {
          name: 'date',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
}
