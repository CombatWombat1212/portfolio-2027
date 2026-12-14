import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'

export const ContactBlock: Block = {
  slug: 'contactBlock',
  interfaceName: 'ContactBlock',
  labels: {
    singular: 'Contact',
    plural: 'Contacts',
  },
  fields: [
    ...sectionTitleFields,
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      required: true,
    },
    {
      name: 'reachMe',
      label: false,
      type: 'group',
      fields: [
        {
          name: 'email',
          type: 'email',
        },
        {
          name: 'linkedin',
          label: 'LinkedIn',
          type: 'text',
        },
        {
          name: 'resume',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}
