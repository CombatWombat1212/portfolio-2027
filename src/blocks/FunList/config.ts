import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'
import { sectionId } from '@/fields/sectionId/field'

export const FunListBlock: Block = {
  slug: 'funListBlock',
  interfaceName: 'FunListBlock',
  labels: {
    singular: 'Fun List',
    plural: 'Fun Lists',
  },
  fields: [
    sectionId(),
    ...sectionTitleFields,

    // Just query for all of them, and use the order in the collection.
    // {
    //   name: 'funCategories',
    //   type: 'relationship',
    //   relationTo: 'fun-categories',
    //   hasMany: true,
    // },
    {
      name: 'showViewAll',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
