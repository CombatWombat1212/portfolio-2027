import type { Field } from 'payload'

import { homeFields } from './Home/config'
import { secondaryFields } from './Secondary/config'

export const hero: Field = {
  name: 'hero',
  type: 'group',
  fields: [
    {
      name: 'type',
      type: 'select',
      defaultValue: 'secondary',
      label: 'Type',
      options: [
        {
          label: 'None',
          value: 'none',
        },
        {
          label: 'Home',
          value: 'home',
        },
        {
          label: 'Secondary',
          value: 'secondary',
        },
      ],
      required: true,
    },

    ...homeFields.map(
      (field) =>
        ({
          ...field,
          admin: {
            ...field.admin,
            condition: (_, { type }) => type === 'home',
          },
        }) as Field,
    ),

    ...secondaryFields.map(
      (field) =>
        ({
          ...field,
          admin: {
            ...field.admin,
            condition: (_, { type }) => type === 'secondary',
          },
        }) as Field,
    ),

    // Work hero isn't a block payload is internally aware of. It doesnt need to be because its data comes from the work collection schema, which doesn't use any specific "hero" tab because the necessary data is used in multiple places and isn't just quote unqote "hero" data. The component is still saved under heros/ for organization.
    // ...workFields.map((field: Field) => ({
    //   ...field,
    //   admin: {
    //     ...field.admin,
    //     condition: (_: any, { type }: { type: string }) => type === 'work',
    //   },
    // })),
  ],
}
