import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'
import { sectionId } from '@/fields/sectionId/field'

export const WorkListBlock: Block = {
  slug: 'workListBlock',
  interfaceName: 'WorkListBlock',
  labels: {
    singular: 'Work List',
    plural: 'Work Lists',
  },
  fields: [
    sectionId(),
    ...sectionTitleFields,
    {
      name: 'work',
      type: 'relationship',
      relationTo: 'work',
      hasMany: true,
      admin: {
        isSortable: true,
      },
      //TODO: Test this.
      defaultValue: async ({ req }) => {
        const { docs } = await req.payload.find({
          collection: 'work',
          depth: 0,
          pagination: false,
          sort: 'createdAt',
          req,
        })
        return docs.map(({ id }) => id)
      },
    },
    {
      name: 'highlightCount',
      label: 'Highlighted',
      type: 'number',
      defaultValue: 3,
      min: 0,
      required: true,
    },
  ],
}
