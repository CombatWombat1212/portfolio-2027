import type { Block } from 'payload'
import { sectionTitleFields } from 'src/components/SectionTitle/config'

export const FunListBlock: Block = {
  slug: 'funListBlock',
  interfaceName: 'FunListBlock',
  labels: {
    singular: 'Fun List',
    plural: 'Fun Lists',
  },
  fields: [
    ...sectionTitleFields,
    {
      name: 'funCategories',
      type: 'relationship',
      relationTo: 'fun-categories',
      hasMany: true,
    },
    {
      name: 'showViewAll',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
