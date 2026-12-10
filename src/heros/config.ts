import type { Field } from 'payload'
import { InlineImageBlock } from 'src/blocks/InlineImage/config'

import {
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  lexicalEditor,
  BlocksFeature,
} from '@payloadcms/richtext-lexical'

const homeFields: Field[] = [
  {
    name: 'homeHeading',
    label: 'Heading',
    type: 'richText',
    editor: lexicalEditor({
      features: () => [
        BoldFeature(),
        HeadingFeature({ enabledHeadingSizes: ['h1'] }),
        FixedToolbarFeature(),
        BlocksFeature({
          inlineBlocks: [InlineImageBlock],
        }),
      ],
    }),
    required: true,
  },
]

const secondaryFields: Field[] = [
  {
    name: 'secondaryHeading',
    label: 'Heading',
    type: 'text',
    required: true,
  },
]

const workFields: Field[] = [
  {
    name: 'workHeading',
    label: 'Heading',
    type: 'text',
    required: true,
  },
]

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
