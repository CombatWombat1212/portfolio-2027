import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'
import { sectionId } from '@/fields/sectionId/field'
import { link } from '@/fields/link'

export const ContactBlock: Block = {
  slug: 'contactBlock',
  interfaceName: 'ContactBlock',
  labels: {
    singular: 'Contact',
    plural: 'Contacts',
  },
  fields: [
    sectionId(),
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
        link({
          disableLabel: true,
          appearances: false,
          overrides: {
            name: 'email',
          },
        }),
        link({
          disableLabel: true,
          appearances: false,
          overrides: {
            name: 'linkedin',
            label: 'LinkedIn',
          },
        }),
        {
          name: 'resume',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}
