import type { Field } from 'payload'

import { homeFields } from './Home/config'
import { secondaryFields } from './Secondary/config'
// import { workFields } from './Work/config'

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

    // @ts-expect-error the convience of this set up was worth it
    ...homeFields.map((field: Field) => ({
      ...field,
      admin: {
        ...field.admin,
        condition: (_: any, { type }: { type: string }) => type === 'home',
      },
    })),

    // @ts-expect-error the convience of this set up was worth it
    ...secondaryFields.map((field: Field) => ({
      ...field,
      admin: {
        ...field.admin,
        condition: (_: any, { type }: { type: string }) => type === 'secondary',
      },
    })),

    // Work hero isn't a block payload is internally aware of. It doesnt need to be because its data comes from the work collection schema, which doesn't use any specific "hero" tab because the necessary data is used in multiple places and isn't just quote unqote "hero" data. The component is still saved under heros/ for organization.
    // ...workFields.map((field: Field) => ({
    //   ...field,
    //   admin: {
    //     ...field.admin,
    //     condition: (_: any, { type }: { type: string }) => type === 'work',
    //   },
    // })),
  ],
  labels: {
    plural: 'Heros',
    singular: 'Hero',
  },
}
