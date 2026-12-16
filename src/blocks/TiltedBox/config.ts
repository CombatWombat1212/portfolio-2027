import type { Block } from 'payload'

export const TiltedBoxBlock: Block = {
  slug: 'tiltedBox',
  interfaceName: 'TiltedBoxBlock',
  labels: {
    singular: 'Tilted Box',
    plural: 'Tilted Boxes',
  },
  admin: {
    components: {
      Label: '@/blocks/TiltedBox/BlockLabel#BlockLabel',
    },
  },
  fields: [
    {
      name: 'text',
      type: 'text',
      required: true,
    },
  ],
}
