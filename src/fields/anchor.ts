import type { Field, GroupField } from 'payload'

import deepMerge from '@/utilities/deepMerge'
import { link } from '@/fields/link'

type AnchorType = (options?: { overrides?: Partial<GroupField> }) => Field

export const anchor: AnchorType = ({ overrides = {} } = {}) => {
  const anchorResult: GroupField = {
    name: 'anchors',
    label: false,
    type: 'group',
    fields: [
      {
        name: 'showAnchors',
        type: 'checkbox',
        defaultValue: false,
      },
      {
        name: 'anchors',
        type: 'array',
        fields: [link()],
        admin: {
          condition: (_, siblingData) => Boolean(siblingData?.showAnchors),
          components: {
            RowLabel: '@/fields/LinkRowLabel#LinkRowLabel',
          },
        },
      },
    ],
  }

  return deepMerge(anchorResult, overrides)
}
