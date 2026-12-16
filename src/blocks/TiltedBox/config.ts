import type { Block } from 'payload'

export const TiltedBoxBlock: Block = {
  slug: 'tiltedBox',
  interfaceName: 'TiltedBoxBlock',
  fields: [
    {
      name: 'text',
      type: 'text',
      required: true,
    },
  ],
}
