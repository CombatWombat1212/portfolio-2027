import type { Field } from 'payload'

import { homeFields } from './Home/config'
import { secondaryFields } from './Secondary/config'
import { workFields } from './Work/config'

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

    // @ts-expect-error the convience of this set up was worth it
    ...workFields.map((field: Field) => ({
      ...field,
      admin: {
        ...field.admin,
        condition: (_: any, { type }: { type: string }) => type === 'work',
      },
    })),
  ],
  labels: {
    plural: 'Heros',
    singular: 'Hero',
  },
}
